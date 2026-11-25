import React from 'react';
import ManageEntity from '../components/ManageEntity';

const fields = [
    { name: 'title', label: 'Qualification Title', required: true },
    { name: 'firstname', label: 'First Name', required: true },
    { name: 'lastname', label: 'Last Name', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'completion', label: 'Completion Date', type: 'date', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true }
];

export default function ManageEducation() {
    return (
        <ManageEntity
            title="Education"
            endpoint="/qualifications"
            fields={fields}
            emptyText="No education records found."
            renderItem={(p) => (
                <>
                    <h3>{p.title}</h3>
                    <p><strong>Created by:</strong> {p.firstname} {p.lastname} ({p.email})</p>
                    <p><strong>Completion:</strong> {new Date(p.completion).toLocaleDateString()}</p>
                    <p>{p.description}</p>
                </>
            )}
        />
    );
}
