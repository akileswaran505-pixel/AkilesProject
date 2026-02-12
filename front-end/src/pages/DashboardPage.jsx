import React, { useEffect, useState } from 'react';
import api from '../services/api';
import '../styles/components.css';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalLeads: 0,
        qualifiedLeads: 0,
        tasksDue: 0,
        completedTasks: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Mock Data for UI Preview (since API doesn't return these yet)
    const recentLeads = [
        { id: 1, name: "Alice Johnson", company: "TechCorp", status: "New", value: "$5,000" },
        { id: 2, name: "Michael Smith", company: "Innovate Inc", status: "Qualified", value: "$12,000" },
        { id: 3, name: "Sarah Williams", company: "Wellness Co", status: "Consultation", value: "$8,500" },
    ];

    const leadStatusData = [
        { label: "New Leads", value: 35, color: "#1976d2" },
        { label: "Contacted", value: 45, color: "#ed6c02" },
        { label: "Qualified", value: 15, color: "#2e7d32" },
        { label: "Lost", value: 5, color: "#d32f2f" },
    ];

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const response = await api.get('/dashboard');
                setStats(response.data);
                setError("");
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

        // 🔄 Auto refresh every 30 seconds
        const interval = setInterval(() => {
            fetchDashboardData();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    const getCurrentDate = () => {
        return new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "40px" }}>
                <h3>Loading Dashboard...</h3>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: "center", padding: "40px", color: "red" }}>
                <h3>{error}</h3>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-text">
                    <h1>Welcome back, Admin 👋</h1>
                    <p>Here's what's happening with your projects today.</p>
                </div>
                <div className="current-date">
                    📅 {getCurrentDate()}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon-wrapper bg-blue-light">
                            👥
                        </div>
                        {/* Mock Growth */}
                        <div className="stat-growth growth-positive">
                            ↗ +12%
                        </div>
                    </div>
                    <div className="stat-value">{stats.totalLeads}</div>
                    <div className="stat-label">Total Leads</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon-wrapper bg-green-light">
                            ✅
                        </div>
                        <div className="stat-growth growth-positive">
                            ↗ +5%
                        </div>
                    </div>
                    <div className="stat-value">{stats.qualifiedLeads}</div>
                    <div className="stat-label">Qualified Leads</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon-wrapper bg-orange-light">
                            ⚠️
                        </div>
                        <div className="stat-growth growth-neutral">
                            = 0%
                        </div>
                    </div>
                    <div className="stat-value">{stats.tasksDue}</div>
                    <div className="stat-label">Tasks Due Today</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon-wrapper bg-purple-light">
                            🏆
                        </div>
                        <div className="stat-growth growth-positive">
                            ↗ +8%
                        </div>
                    </div>
                    <div className="stat-value">{stats.completedTasks}</div>
                    <div className="stat-label">Completed Tasks</div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-content-grid">
                {/* Recent Leads Section */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h3>Recent Leads</h3>
                        <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '4px 8px' }}>View All</button>
                    </div>
                    <div className="table-container" style={{ boxShadow: 'none' }}>
                        <table className="recent-leads-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Company</th>
                                    <th>Status</th>
                                    <th>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentLeads.map((lead) => (
                                    <tr key={lead.id}>
                                        <td><strong>{lead.name}</strong></td>
                                        <td className="text-muted">{lead.company}</td>
                                        <td>
                                            <span className={`status-badge status-${lead.status.toLowerCase()}`}>
                                                {lead.status}
                                            </span>
                                        </td>
                                        <td>{lead.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Lead Status Overview */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h3>Lead Status</h3>
                    </div>
                    <div className="status-overview">
                        {leadStatusData.map((item, index) => (
                            <div key={index} className="status-progress-item">
                                <div className="progress-header">
                                    <span>{item.label}</span>
                                    <span>{item.value}%</span>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${item.value}%`,
                                            backgroundColor: item.color
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
