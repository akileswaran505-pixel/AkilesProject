import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const LeadFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id && id !== 'new';

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        status: 'New',
        assignedTo: '',
        company: ''   // 🔥 IMPORTANT (not companyId)
    });

    const [loading, setLoading] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const companiesRes = await api.get('/companies');
                setCompanies(companiesRes.data || []);

                // If you don’t have users API yet, comment this
                try {
                    const usersRes = await api.get('/users');
                    setUsers(usersRes.data || []);
                } catch {
                    setUsers([]);
                }

            } catch (err) {
                console.error(err);
            }
        };

        fetchOptions();

        if (isEditMode) {
            const fetchLead = async () => {
                try {
                    const response = await api.get(`/leads/${id}`);
                    setFormData({
                        ...response.data,
                        company: response.data.company?._id || ''
                    });
                } catch (err) {
                    console.error('Error fetching lead:', err);
                }
            };
            fetchLead();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEditMode) {
                await api.put(`/leads/${id}`, formData);
            } else {
                await api.post('/leads', formData);
            }
            navigate('/leads');
        } catch (err) {
            console.error('Error saving lead:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '24px' }}>
                {isEditMode ? 'Edit Lead' : 'Add New Lead'}
            </h2>

            <Card>
                <form onSubmit={handleSubmit}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px'
                    }}>
                        <Input
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            label="Phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                        />

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Assigned User</label>
                            <select
                                className="form-select"
                                name="assignedTo"
                                value={formData.assignedTo}
                                onChange={handleChange}
                            >
                                <option value="">Select User</option>
                                {users.map(u => (
                                    <option key={u._id} value={u._id}>
                                        {u.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Company</label>
                            <select
                                className="form-select"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                            >
                                <option value="">Select Company</option>
                                {companies.map(c => (
                                    <option key={c._id} value={c._id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{
                        marginTop: '24px',
                        display: 'flex',
                        gap: '16px',
                        justifyContent: 'flex-end'
                    }}>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate('/leads')}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Lead'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default LeadFormPage;
