import React from 'react';
import { Link } from 'react-router-dom';
import useFetchList from '../components/useFetchList';
import { useAuth } from '../context/AuthContext';

function Education() {
    const { items, loading, error } = useFetchList('/qualifications');
    const { isAdmin } = useAuth();

    return (
        <div style={{ padding: '60px 20px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h1>Education &amp; Academic Qualifications</h1>
            <p style={{ color: '#555', marginBottom: '30px' }}>An overview of my academic background:</p>

            {isAdmin && <Link to="/admin/education">Manage Education (Admin)</Link>}
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && !error && items.length === 0 && <p>No education records yet.</p>}

            {items.map((q) => (
                <div key={q._id} style={{ background: '#f9f9f9', borderLeft: '6px solid #3498db', padding: '30px', borderRadius: '0 12px 12px 0', textAlign: 'left', boxShadow: '0 4px 10px rgba(0,0,0,0.04)', width: '100%', boxSizing: 'border-box', marginTop: '25px' }}>
                    <h2 style={{ color: '#2c3e50', marginTop: 0 }}>{q.title}</h2>
                    <h3 style={{ color: '#7f8c8d', fontWeight: 500 }}>Completion: {new Date(q.completion).toLocaleDateString()}</h3>
                    <p style={{ color: '#555' }}>{q.description}</p>
                </div>
            ))}
        </div>
    );
}

export default Education;
