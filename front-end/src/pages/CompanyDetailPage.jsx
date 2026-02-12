import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';

const CompanyDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [company, setCompany] = useState(null);

    useEffect(() => {
        const fetchCompany = async () => {
            const res = await api.get(`/companies/${id}`);
            setCompany(res.data);
        };
        fetchCompany();
    }, [id]);

    if (!company) return <div>Loading...</div>;

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <Button onClick={() => navigate('/companies')} style={{ marginBottom: '20px' }}>
                ← Back
            </Button>

            <Card style={{ padding: '20px', marginBottom: '20px' }}>
                <h2>{company.name}</h2>
                <p><strong>Industry:</strong> {company.industry}</p>
                <p><strong>Location:</strong> {company.location}</p>
            </Card>

            <h3>Associated Leads</h3>
            <Card>
                <Table
                    columns={[
                        { label: 'Name', key: 'name' },
                        { label: 'Email', key: 'email' },
                        { label: 'Status', key: 'status' }
                    ]}
                    data={company.leads || []}
                />
            </Card>
        </div>
    );
};

export default CompanyDetailPage;
