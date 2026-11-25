
import React from 'react';

import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link
} from 'react-router-dom';

import Home from './Pages/Home';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Education from './Pages/Education';
import Services from './Pages/Services';
import Contact from './Pages/Contact';

import Login from './Pages/Login';
import Signup from './Pages/Signup';
import AdminDashboard from './Pages/AdminDashboard';
import ManageProjects from './Pages/ManageProjects';
import ManageEducation from './Pages/ManageEducation';
import ManageContacts from './Pages/ManageContacts';
import ManageUsers from './Pages/ManageUsers';

import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function App() {
    const { user, logout, loading } = useAuth();

    const handleLogout = async () => {
        await logout();
    };

    if (loading) {
        return <p style={{ textAlign: 'center' }}>
            Loading application...
        </p>;
    }

    return (
        <Router>
            <style>{`
                h1 {
                    font-size: 2.6rem !important;
                    margin-bottom: 20px !important;
                    color: #2c3e50 !important;
                }

                h2 {
                    font-size: 2rem !important;
                    margin-bottom: 15px !important;
                    color: #34495e !important;
                }

                p, li, label, input, textarea {
                    font-size: 1.15rem !important;
                    line-height: 1.6 !important;
                }

                nav {
                    flex-direction: row;
                    padding: 30px 60px;
                }

                .nav-links {
                    flex-direction: row;
                    gap: 25px;
                    margin-top: 0;
                    width: auto;
                    justify-content: flex-end;
                }

                .nav-links a, .nav-links button {
                    color: white;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 1.1rem;
                }

                @media (max-width: 768px) {
                    nav {
                        flex-direction: column !important;
                        padding: 20px !important;
                        gap: 15px;
                    }

                    .nav-links {
                        flex-direction: column !important;
                        gap: 15px !important;
                        width: 100% !important;
                        align-items: center;
                    }

                    .nav-links li {
                        text-align: center;
                    }

                    main {
                        padding: 20px !important;
                    }
                }
            `}</style>

            <nav style={{
                display: 'flex',
                justifyContent: 'space-between',
                background: '#2c3e50',
                alignItems: 'center',
                color: 'white',
                width: '100%',
                boxSizing: 'border-box'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                }}>
                    <div style={{
                        width: '55px',
                        height: '55px',
                        background: '#3498db',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '1.4rem'
                    }}>
                        M
                    </div>

                    <span style={{
                        fontWeight: 'bold',
                        fontSize: '1.8rem'
                    }}>
                        Muhammad Portfolio
                    </span>
                </div>

                <ul className="nav-links" style={{
                    display: 'flex',
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    flexWrap: 'wrap'
                }}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Me</Link></li>
                    <li><Link to="/projects">Projects</Link></li>
                    <li><Link to="/education">Education</Link></li>
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/contact">Contact Me</Link></li>

                    {!user ? (
                        <>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup">Signup</Link></li>
                        </>
                    ) : (
                        <>
                            {user.role === 'admin' && (
                                <li>
                                    <Link to="/admin">Admin</Link>
                                </li>
                            )}

                            <li>
                                <span style={{ color: '#f1c40f' }}>
                                    {user.name}
                                </span>
                            </li>

                            <li>
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>

            <main style={{
                width: '100%',
                minHeight: 'calc(100vh - 115px)',
                margin: 0,
                padding: 0,
                boxSizing: 'border-box'
            }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/projects"
                        element={
                            <ProtectedRoute adminOnly>
                                <ManageProjects />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/education"
                        element={
                            <ProtectedRoute adminOnly>
                                <ManageEducation />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/contacts"
                        element={
                            <ProtectedRoute adminOnly>
                                <ManageContacts />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/users"
                        element={
                            <ProtectedRoute adminOnly>
                                <ManageUsers />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </Router>
    );
}

export default App;
