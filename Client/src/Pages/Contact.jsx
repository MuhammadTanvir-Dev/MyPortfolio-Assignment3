
import React, { useState } from 'react';
import api, { errMsg } from '../api/api';

function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        contactNumber: '',
        email: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleFormSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await api.post(
                '/contacts',
                {
                    firstname: formData.firstName,
                    lastname: formData.lastName,
                    contactNumber: formData.contactNumber,
                    email: formData.email,
                    message: formData.message
                }
            );

            setSuccess(response.data.message);

            setFormData({
                firstName: '',
                lastName: '',
                contactNumber: '',
                email: '',
                message: ''
            });

        } catch (err) {
            setError(errMsg(err, 'Unable to submit your message. Please try again.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            padding: '40px 20px',
            maxWidth: '550px',
            margin: '0 auto',
            fontFamily: 'Arial, sans-serif',
            boxSizing: 'border-box'
        }}>
            <h1>Contact Me</h1>

            <div style={{
                background: '#f8f9fa',
                padding: '25px',
                borderRadius: '8px',
                marginBottom: '30px',
                borderLeft: '5px solid #2c3e50'
            }}>
                <p><strong>Email Address:</strong> muhammad@example.com</p>
                <p><strong>Contact Phone:</strong> +1 (555) 019-2834</p>
            </div>

            {success && (
                <p style={{ color: 'green' }}>{success}</p>
            )}

            {error && (
                <p style={{ color: 'red' }}>{error}</p>
            )}

            <form
                onSubmit={handleFormSubmit}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                }}
            >
                <input
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={formData.contactNumber}
                    onChange={handleChange}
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

                <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    style={{
                        ...inputStyle,
                        height: '120px',
                        resize: 'vertical'
                    }}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: '14px',
                        background: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    {loading ? 'Sending...' : 'Send Message'}
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    padding: '12px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    width: '100%',
    boxSizing: 'border-box'
};

export default Contact;
