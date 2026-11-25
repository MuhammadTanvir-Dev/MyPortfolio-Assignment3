import React from 'react';
import ManageEntity from '../components/ManageEntity';

const fields = [
    { name: 'name', label: 'Name', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'role', label: 'Role', type: 'select', options: ['user', 'admin'], required: true },
    { name: 'password', label: 'New Password (optional)', type: 'password' }
];

export default function ManageUsers() {
    return (
        <ManageEntity
            title="Users"
            endpoint="/users"
            fields={fields}
            allowCreate={false}
            renderItem={(u) => (
                <>
                    <h3>{u.name}</h3>
                    <p><strong>Email:</strong> {u.email}</p>
                    <p><strong>Role:</strong> {u.role}</p>
                </>
            )}
        />
    );
}
