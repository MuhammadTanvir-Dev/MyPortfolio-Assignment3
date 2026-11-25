import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api/api';

/**
 * Generic admin CRUD screen.
 * props: title, endpoint, fields[{name,label,type,required,options}], allowCreate,
 *        renderItem(item), emptyText
 */
function ManageEntity({ title, endpoint, fields, allowCreate = true, renderItem, emptyText }) {
    const initialForm = Object.fromEntries(fields.map((f) => [f.name, '']));

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(initialForm);

    const fetchItems = useCallback(async () => {
        try {
            setLoading(true);
            const res = await api.get(endpoint);
            setItems(res.data);
            setError('');
        } catch (err) {
            setError(errMsg(err, `Unable to load ${title.toLowerCase()}.`));
        } finally {
            setLoading(false);
        }
    }, [endpoint, title]);

    useEffect(() => { fetchItems(); }, [fetchItems]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const reset = () => { setEditingId(null); setFormData(initialForm); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setMessage('');
        try {
            const payload = { ...formData };
            // never send an empty password when editing
            fields.forEach((f) => { if (f.type === 'password' && !payload[f.name]) delete payload[f.name]; });

            if (editingId) {
                await api.put(`${endpoint}/${editingId}`, payload);
                setMessage('Updated successfully!');
            } else {
                await api.post(endpoint, payload);
                setMessage('Added successfully!');
            }
            reset();
            await fetchItems();
        } catch (err) {
            setError(errMsg(err, 'Unable to save.'));
        }
    };

    const handleEdit = (item) => {
        setEditingId(item._id);
        setFormData(Object.fromEntries(fields.map((f) => {
            let v = item[f.name] ?? '';
            if (f.type === 'date' && v) v = String(v).slice(0, 10);
            if (f.type === 'password') v = '';
            return [f.name, v];
        })));
        setError(''); setMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;
        try {
            await api.delete(`${endpoint}/${id}`);
            setMessage('Deleted successfully!');
            if (editingId === id) reset();
            await fetchItems();
        } catch (err) {
            setError(errMsg(err, 'Unable to delete.'));
        }
    };

    const showForm = allowCreate || editingId;

    return (
        <div style={containerStyle}>
            <Link to="/admin">&larr; Back to Dashboard</Link>
            <h1>Manage {title}</h1>

            {error && <p style={{ color: 'red' }}>{error}</p>}
            {message && <p style={{ color: 'green' }}>{message}</p>}

            {showForm && (
                <>
                    <h2>{editingId ? `Edit ${title}` : `Add New ${title}`}</h2>
                    <form onSubmit={handleSubmit} style={formStyle}>
                        {fields.map((f) => (
                            <div key={f.name} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <label htmlFor={f.name}>{f.label}</label>
                                {f.type === 'textarea' ? (
                                    <textarea id={f.name} name={f.name} value={formData[f.name]} onChange={handleChange}
                                        required={f.required} style={{ ...inputStyle, minHeight: '110px' }} />
                                ) : f.type === 'select' ? (
                                    <select id={f.name} name={f.name} value={formData[f.name]} onChange={handleChange}
                                        required={f.required} style={inputStyle}>
                                        <option value="">-- select --</option>
                                        {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                                    </select>
                                ) : (
                                    <input id={f.name} name={f.name} type={f.type || 'text'} value={formData[f.name]}
                                        onChange={handleChange}
                                        required={f.type === 'password' ? (!editingId && f.required) : f.required}
                                        placeholder={f.type === 'password' && editingId ? 'Leave blank to keep current password' : ''}
                                        minLength={f.type === 'password' ? 8 : undefined}
                                        style={inputStyle} />
                                )}
                            </div>
                        ))}
                        <button type="submit" style={buttonStyle}>{editingId ? 'Update' : 'Add'}</button>
                        {editingId && (
                            <button type="button" onClick={reset} style={{ ...buttonStyle, background: '#7f8c8d' }}>Cancel</button>
                        )}
                    </form>
                    <hr />
                </>
            )}

            <h2>Existing {title}</h2>
            {loading ? <p>Loading...</p> : items.length === 0 ? <p>{emptyText || 'Nothing found.'}</p> : (
                items.map((item) => (
                    <div key={item._id} style={cardStyle}>
                        {renderItem(item)}
                        <button onClick={() => handleEdit(item)} style={buttonStyle}>Edit</button>
                        <button onClick={() => handleDelete(item._id)} style={{ ...buttonStyle, background: '#e74c3c', marginLeft: '10px' }}>Delete</button>
                    </div>
                ))
            )}
        </div>
    );
}

const containerStyle = { maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' };
const inputStyle = { padding: '12px', border: '1px solid #ccc', borderRadius: '5px', width: '100%', boxSizing: 'border-box' };
const buttonStyle = { padding: '12px 20px', background: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' };
const cardStyle = { border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginBottom: '20px', overflowWrap: 'anywhere' };

export default ManageEntity;
