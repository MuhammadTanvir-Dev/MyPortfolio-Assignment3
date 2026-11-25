
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Signup() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await signup(
                formData.name,
                formData.email,
                formData.password
            );

            setSuccess(
                'Registration successful! Please login.'
            );

            navigate('/login', { state: { message: 'Registration successful! Please log in.' } });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={containerStyle}>
            <h1>Create Account</h1>

            {error && (
                <p style={{ color: 'red' }}>{error}</p>
            )}

            {success && (
                <p style={{ color: 'green' }}>{success}</p>
            )}

            <form onSubmit={handleSubmit} style={formStyle}>
                <input
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password (minimum 8 characters)"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                    style={inputStyle}
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Sign Up'}
                </button>
            </form>

            <p>
                Already registered?{' '}
                <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

const containerStyle = {
    maxWidth: '450px',
    margin: '60px auto',
    padding: '30px',
    fontFamily: 'Arial'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const inputStyle = {
    padding: '14px',
    border: '1px solid #ccc',
    borderRadius: '5px'
};

export default Signup;
