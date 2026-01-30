'use client';

import { useState } from 'react';

export default function RegisterPlayerPage() {
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        city: '',
        sport: 'Tennis',
        availableTime: ''
    });

    const [status, setStatus] = useState('idle');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const res = await fetch('/api/sports', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to register');
            }

            setStatus('success');
            setFormData({ name: '', contactNumber: '', city: '', sport: 'Tennis', availableTime: '' });
        } catch (error) {
            console.error(error);
            setStatus(error.message);
        }
    };

    if (status === 'success') {
        return (
            <main style={{ minHeight: '100vh', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>You're listed! 🎾</h3>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                        Other players in your city can now find you.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <a href="/sports" className="primary-button" style={{ textDecoration: 'none' }}>
                            Find Candidates
                        </a>
                        <button
                            onClick={() => setStatus('idle')}
                            style={{ background: 'transparent', border: '1px solid var(--color-border)', padding: '0.75rem 1.5rem', borderRadius: '8px', color: 'var(--color-text)', cursor: 'pointer' }}
                        >
                            List Another
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <a href="/sports" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Sports Hub
                </a>

                <h1 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: '800' }}>Register Availability</h1>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                    Let others know when and where you want to play.
                </p>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Your Name</label>
                            <input required name="name" value={formData.name} onChange={handleChange} className="input-field" placeholder="John Doe" />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Contact Number</label>
                            <input required name="contactNumber" value={formData.contactNumber} onChange={handleChange} className="input-field" placeholder="+1 (555) 123-4567" />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>City</label>
                                <input required name="city" value={formData.city} onChange={handleChange} className="input-field" placeholder="San Francisco" />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Sport</label>
                                <select required name="sport" value={formData.sport} onChange={handleChange} className="input-field" style={{ appearance: 'auto' }}>
                                    <option value="Tennis">Tennis</option>
                                    <option value="Basketball">Basketball</option>
                                    <option value="Soccer">Soccer</option>
                                    <option value="Badminton">Badminton</option>
                                    <option value="Pickleball">Pickleball</option>
                                    <option value="Golf">Golf</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>Available Time</label>
                            <input required name="availableTime" value={formData.availableTime} onChange={handleChange} className="input-field" placeholder="e.g. Weekends, Mon-Wed after 6PM" />
                        </div>

                        <button type="submit" disabled={status === 'submitting'} className="primary-button" style={{ marginTop: '1rem' }}>
                            {status === 'submitting' ? 'Registering...' : 'Register as Player'}
                        </button>

                        {status !== 'idle' && status !== 'submitting' && status !== 'success' && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.875rem', textAlign: 'center' }}>{status}</p>
                        )}
                    </form>
                </div>
            </div>
        </main>
    );
}
