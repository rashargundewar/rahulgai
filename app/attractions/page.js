'use client';

import { useState } from 'react';
import AttractionCard from '@/components/AttractionCard';

export default function AttractionsPage() {
    const [search, setSearch] = useState({ city: '', country: '', zipcode: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [results, setResults] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setResults(null);
        setErrorMsg('');

        try {
            const params = new URLSearchParams();
            if (search.city) params.append('city', search.city);
            if (search.country) params.append('country', search.country);
            if (search.zipcode) params.append('zipcode', search.zipcode);

            const res = await fetch(`/api/attractions?${params.toString()}`);
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to fetch attractions');

            setResults(data);
            setStatus('success');
        } catch (err) {
            console.error(err);
            setErrorMsg(err.message);
            setStatus('error');
        }
    };

    return (
        <main style={{ minHeight: '100vh', padding: '2rem', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Home
                </a>

                <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h1 className="hero-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        Explore the World
                    </h1>
                    <p className="hero-subtitle">
                        Find the top tourist attractions in any city.
                    </p>
                </header>

                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>City <span style={{ color: 'red' }}>*</span></label>
                            <input
                                required
                                placeholder="Paris"
                                className="input-field"
                                value={search.city}
                                onChange={e => setSearch({ ...search, city: e.target.value })}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Country <span style={{ color: 'red' }}>*</span></label>
                            <input
                                required
                                placeholder="France"
                                className="input-field"
                                value={search.country}
                                onChange={e => setSearch({ ...search, country: e.target.value })}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Zipcode (Optional)</label>
                            <input
                                placeholder="75001"
                                className="input-field"
                                value={search.zipcode}
                                onChange={e => setSearch({ ...search, zipcode: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={status === 'loading'}
                            style={{ height: '46px' }} // Match input height roughly
                        >
                            {status === 'loading' ? 'Searching...' : 'Find Attractions'}
                        </button>
                    </form>
                    {status === 'error' && (
                        <p style={{ color: '#ff6b6b', marginTop: '1rem', textAlign: 'center' }}>{errorMsg}</p>
                    )}
                </div>

                {status === 'success' && results && (
                    <div className="fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem' }}>
                                Top Attractions in <span className="gradient-text">{results.location.formatted}</span>
                            </h2>
                        </div>

                        {results.attractions.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>No popular attractions found in this area.</p>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                {results.attractions.map(place => (
                                    <AttractionCard key={place.id} attraction={place} />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}
