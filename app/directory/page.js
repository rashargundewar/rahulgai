'use client';

import { useState, useEffect } from 'react';

export default function DirectoryPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    // Debounce search or just search on button click.
    // Let's do search on type with debounce for better UX, or just submit for simplicity
    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setHasSearched(true);

        try {
            const res = await fetch(`/api/directory?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            if (data.success) {
                setResults(data.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        handleSearch();
    }, []);

    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Home
                </a>

                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '800' }}>Directory</h1>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                    Find contact information for friends and family.
                </p>

                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                    <input
                        className="input-field"
                        placeholder="Search by name, email, city..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ flexGrow: 1 }}
                    />
                    <button type="submit" className="primary-button" style={{ width: 'auto', padding: '0 2rem' }}>
                        Search
                    </button>
                </form>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {results.length === 0 && hasSearched && (
                            <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>No results found.</p>
                        )}

                        {results.map(addr => (
                            <div key={addr._id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)' }}>{addr.name}</h3>
                                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                                        {addr.city}, {addr.state}
                                    </p>
                                </div>

                                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                                    {/* Phone Logic */}
                                    {addr.phone && (
                                        addr.preferences?.contactViaPhone ? (
                                            <a href={`tel:${addr.phone}`} style={{ color: 'var(--color-text)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                                📞 {addr.phone}
                                            </a>
                                        ) : (
                                            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                                Phone private
                                            </span>
                                        )
                                    )}

                                    {/* Email Logic */}
                                    {addr.email && (
                                        addr.preferences?.contactViaEmail ? (
                                            <a href={`mailto:${addr.email}`} style={{ color: 'var(--color-text)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                                ✉️ {addr.email}
                                            </a>
                                        ) : (
                                            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                                Email private
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
