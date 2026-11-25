
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
    const { user } = useAuth();

    return (
        <div style={{
            maxWidth: '1000px',
            margin: '40px auto',
            padding: '25px',
            fontFamily: 'Arial'
        }}>
            <h1>Admin Dashboard</h1>

            <h3>Welcome, {user?.name}</h3>

            <p>You are logged in as an Administrator.</p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginTop: '30px'
            }}>
                <DashboardCard
                    title="Manage Projects"
                    link="/admin/projects"
                />

                <DashboardCard
                    title="Manage Education"
                    link="/admin/education"
                />

                <DashboardCard
                    title="Manage Contacts"
                    link="/admin/contacts"
                />

                <DashboardCard
                    title="Manage Users"
                    link="/admin/users"
                />
            </div>
        </div>
    );
}

function DashboardCard({ title, link }) {
    return (
        <Link to={link} style={{
            padding: '30px',
            background: '#2c3e50',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            textAlign: 'center',
            fontWeight: 'bold'
        }}>
            {title}
        </Link>
    );
}

export default AdminDashboard;
