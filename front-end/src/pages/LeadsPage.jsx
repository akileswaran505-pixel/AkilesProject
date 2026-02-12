import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

const LeadsPage = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const navigate = useNavigate();

    const fetchLeads = async () => {
        setLoading(true);
        try {
            const response = await api.get('/leads');
            console.log("API RESPONSE:", response.data);
            setLeads(response.data || []);
        } catch (err) {
            console.error('Error fetching leads:', err);
            setLeads([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeads();
    }, []);

    const handleDelete = async (_id) => {
        if (window.confirm('Are you sure you want to delete this lead?')) {
            try {
                await api.delete(`/leads/${_id}`);
                fetchLeads();
            } catch (err) {
                console.error('Error deleting lead:', err);
            }
        }
    };

    // Local filtering
    const filteredLeads = leads.filter(lead =>
        lead.name?.toLowerCase().includes(search.toLowerCase()) &&
        (statusFilter ? lead.status === statusFilter : true)
    );

    const columns = [
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email' },
        {
            label: 'Status',
            key: 'status',
            render: (row) => (
                <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    backgroundColor:
                        row.status === 'New'
                            ? '#e3f2fd'
                            : row.status === 'Contacted'
                            ? '#fff3e0'
                            : '#ffebee',
                    color:
                        row.status === 'New'
                            ? '#1976d2'
                            : row.status === 'Contacted'
                            ? '#ff9800'
                            : '#f44336'
                }}>
                    {row.status}
                </span>
            )
        },
        { label: 'Assigned To', key: 'assignedTo' },
        {
            label: 'Company',
            key: 'company',
            render: (row) => row.company?.name || "-"
        }
    ];

    const actions = (row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
            <Button
                variant="secondary"
                onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/leads/${row._id}`);
                }}
            >
                Edit
            </Button>

            <Button
                variant="danger"
                onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(row._id);
                }}
            >
                Delete
            </Button>
        </div>
    );

    return (
        <div>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
            }}>
                <h2>Leads</h2>
                <Button onClick={() => navigate('/leads/new')}>
                    + Add Lead
                </Button>
            </div>

            <Card style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <Input
                        placeholder="Search leads..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ width: '200px' }}
                    >
                        <option value="">All Statuses</option>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Qualified">Qualified</option>
                        <option value="Lost">Lost</option>
                    </select>
                </div>
            </Card>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                    Loading...
                </div>
            ) : (
                <Table
                    columns={columns}
                    data={filteredLeads}
                    actions={actions}
                    onRowClick={(row) => navigate(`/leads/${row._id}`)}
                />
            )}
        </div>
    );
};

export default LeadsPage;
