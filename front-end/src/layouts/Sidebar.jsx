import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/layout.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                Mini CRM
            </div>
            <nav className="sidebar-menu">
                <ul>
                    <li>
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/leads"
                            className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}
                        >
                            Leads
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/companies"
                            className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}
                        >
                            Companies
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/tasks"
                            className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}
                        >
                            Tasks
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
