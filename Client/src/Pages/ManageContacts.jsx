import React from 'react';
import ManageEntity from '../components/ManageEntity';

const fields = [
    { name: 'firstname', label: 'First Name', required: true },
    { name: 'lastname', label: 'Last Name', required: true },
    { name: 'contactNumber', label: 'Contact Number' },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'message', label: 'Message', type: 'textarea' }
];

export default function ManageContacts() {
    return (
        <ManageEntity
            title="Contacts"
            endpoint="/contacts"
            fields={fields}
            allowCreate={false}
            emptyText="No contact messages yet."
            renderItem={(c) => (
                <>
                    <h3>{c.firstname} {c.lastname}</h3>
                    <p><strong>Email:</strong> {c.email}</p>
                    <p><strong>Phone:</strong> {c.contactNumber || 'N/A'}</p>
                    <p><strong>Received:</strong> {new Date(c.createdAt).toLocaleString()}</p>
                    <p>{c.message}</p>
                </>
            )}
        />
    );
}
