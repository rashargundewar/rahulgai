'use client';

import { useState } from 'react';

export default function AddressForm() {
    const [formData, setFormData] = useState({
        name: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'USA',
        email: '',
        phone: '',
        contactViaEmail: false,
        contactViaPhone: false
    });

    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const res = await fetch('/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error('Failed to submit');

            setStatus('success');
            setFormData({
                name: '', street: '', city: '', state: '', zip: '', country: 'USA',
                email: '', phone: '', contactViaEmail: false, contactViaPhone: false
            });
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Thank you!</h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>Your address has been saved safely.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="primary-button"
                    style={{ marginTop: '2rem', background: 'transparent', border: '1px solid var(--color-border)' }}
                >
                    Add another
                </button>
            </div>
        );
    }

    return (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Full Name</label>
                    <input
                        required
                        name="name"
                        placeholder="Jane Doe"
                        className="input-field"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Street Address</label>
                    <input
                        required
                        name="street"
                        placeholder="123 Maple Ave, Apt 4B"
                        className="input-field"
                        value={formData.street}
                        onChange={handleChange}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>City</label>
                        <input
                            required
                            name="city"
                            placeholder="San Francisco"
                            className="input-field"
                            value={formData.city}
                            onChange={handleChange}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>State / Province</label>
                        <input
                            required
                            name="state"
                            placeholder="CA"
                            className="input-field"
                            value={formData.state}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Zip / Postal Code</label>
                        <input
                            required
                            name="zip"
                            placeholder="94105"
                            className="input-field"
                            value={formData.zip}
                            onChange={handleChange}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Country</label>
                        <input
                            required
                            name="country"
                            placeholder="USA"
                            className="input-field"
                            value={formData.country}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Email Address</label>
                        <input
                            name="email"
                            placeholder="jane@example.com"
                            className="input-field"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Phone Number</label>
                        <input
                            name="phone"
                            placeholder="+1 (555) 000-0000"
                            className="input-field"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
                    <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem', fontWeight: '600' }}>Contact Preferences</p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                name="contactViaEmail"
                                checked={formData.contactViaEmail}
                                onChange={handleChange}
                                style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }}
                            />
                            Allow email contact
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                name="contactViaPhone"
                                checked={formData.contactViaPhone}
                                onChange={handleChange}
                                style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }}
                            />
                            Allow phone contact
                        </label>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="primary-button"
                    style={{ marginTop: '0.5rem', opacity: status === 'submitting' ? 0.7 : 1 }}
                >
                    {status === 'submitting' ? 'Saving...' : 'Save Address'}
                </button>

                {status === 'error' && (
                    <p style={{ color: '#ff6b6b', fontSize: '0.875rem', textAlign: 'center' }}>Something went wrong. Please try again.</p>
                )}
            </form>
        </div>
    );
}
