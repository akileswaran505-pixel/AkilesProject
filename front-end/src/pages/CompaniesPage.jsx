import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Table from '../components/common/Table';

const CompaniesPage = () => {
    const [companies, setCompanies] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        industry: '',
        location: ''
    });

    const navigate = useNavigate();

    const fetchCompanies = async () => {
        const res = await api.get('/companies');
        setCompanies(res.data);
    };

    useEffect(() => {
        fetchCompanies();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/companies', formData);
        setFormData({ name: '', industry: '', location: '' });
        setShowForm(false);
        fetchCompanies();
    };

    const columns = [
        { label: 'Company Name', key: 'name' },
        { label: 'Industry', key: 'industry' },
        { label: 'Location', key: 'location' },
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h2>Companies</h2>
                <Button onClick={() => setShowForm(!showForm)}>+ Add Company</Button>
            </div>

            {showForm && (
                <Card style={{ padding: '20px', marginBottom: '20px' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <input name="name" placeholder="Company Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required />
                        <input name="industry" placeholder="Industry"
                            value={formData.industry}
                            onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                            required />
                        <input name="location" placeholder="Location"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            required />
                        <Button type="submit">Save</Button>
                    </form>
                </Card>
            )}

            <Card>
                <Table
                    columns={columns}
                    data={companies}
                    onRowClick={(row) => navigate(`/companies/${row._id}`)}
                />
            </Card>
        </div>
    );
};

export default CompaniesPage;
