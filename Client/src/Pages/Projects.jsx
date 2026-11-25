import React from 'react';
import { Link } from 'react-router-dom';
import useFetchList from '../components/useFetchList';
import { useAuth } from '../context/AuthContext';

const images = ['/project1.jpg', '/project2.jpg', '/project3.jpg'];

function Projects() {
    const { items, loading, error } = useFetchList('/projects');
    const { isAdmin } = useAuth();

    return (
        <div style={{ padding: '40px 20px', fontFamily: 'Arial, sans-serif', maxWidth: '1400px', margin: '0 auto', textAlign: 'center' }}>
            <h1>Highlighted Initiatives</h1>
            <p style={{ color: '#555', marginBottom: '30px' }}>A compilation of my core software projects:</p>

            {isAdmin && <Link to="/admin/projects">Manage Projects (Admin)</Link>}
            {loading && <p>Loading projects...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && !error && items.length === 0 && <p>No projects yet.</p>}

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginTop: '20px' }}>
                {items.map((p, i) => (
                    <div key={p._id} style={{ border: '1px solid #ddd', padding: '25px', borderRadius: '12px', width: '100%', maxWidth: '320px', boxSizing: 'border-box', background: '#f9f9f9', textAlign: 'left', boxShadow: '0 4px 10px rgba(0,0,0,0.04)' }}>
                        <img src={images[i % images.length]} alt={p.title} style={{ width: '100%', height: '170px', borderRadius: '6px', objectFit: 'cover', marginBottom: '15px' }} />
                        <h3>{p.title}</h3>
                        <p><strong>By:</strong> {p.firstname} {p.lastname}</p>
                        <p><strong>Completed:</strong> {new Date(p.completion).toLocaleDateString()}</p>
                        <p style={{ color: '#555' }}>{p.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projects;
