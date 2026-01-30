'use client';

import { useState, useEffect } from 'react';

export default function SportsPage() {
    const [city, setCity] = useState('');
    const [sport, setSport] = useState('Tennis');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setHasSearched(true);

        try {
            const query = new URLSearchParams({ city, sport }).toString();
            const res = await fetch(`/api/sports?${query}`);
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

    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Home
                </a>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1.1 }}>Find Players 🏅</h1>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                            Connect with sports enthusiasts in your city.
                        </p>
                    </div>

                    <a href="/sports/register" className="primary-button" style={{ width: 'auto', padding: '0.75rem 1.5rem', fontSize: '0.9rem', backgroundColor: 'var(--color-secondary)' }}>
                        + I'm Available to Play
                    </a>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                            <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem', display: 'block' }}>City</label>
                            <input
                                className="input-field"
                                placeholder="e.g. San Francisco"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />
                        </div>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                            <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem', display: 'block' }}>Sport</label>
                            <select
                                className="input-field"
                                value={sport}
                                onChange={(e) => setSport(e.target.value)}
                                style={{ appearance: 'auto' }}
                            >
                                <option value="Tennis">Tennis</option>
                                <option value="Basketball">Basketball</option>
                                <option value="Soccer">Soccer</option>
                                <option value="Badminton">Badminton</option>
                                <option value="Pickleball">Pickleball</option>
                                <option value="Golf">Golf</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', flex: '0 0 auto' }}>
                            <button type="submit" className="primary-button" style={{ width: 'auto', padding: '0 2rem', height: '42px' }}>
                                Search
                            </button>
                        </div>
                    </form>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Loading players...</div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {results.length === 0 && hasSearched && (
                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                                No players found for {sport} in {city || 'this area'}.<br />
                                <a href="/sports/register" style={{ color: 'var(--color-primary)' }}>Be the first to join!</a>
                            </div>
                        )}

                        {results.map(player => (
                            <div key={player._id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)' }}>{player.name}</h3>
                                        <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                                            {player.sport}
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                                        📍 {player.city}
                                    </p>
                                </div>

                                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Available:</p>
                                    <p style={{ fontSize: '0.9rem' }}>{player.availableTime}</p>
                                </div>

                                <a href={`tel:${player.contactNumber}`} className="primary-button" style={{ textAlign: 'center', textDecoration: 'none', background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                                    Call {player.contactNumber}
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
