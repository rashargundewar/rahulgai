'use client';

import { useState, useEffect } from 'react';

export default function NFLPredictor() {
    const [teams, setTeams] = useState([]);
    const [team1, setTeam1] = useState('');
    const [team2, setTeam2] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTeams() {
            try {
                // Fetching NFL Standings from ESPN Public API
                const res = await fetch('https://site.api.espn.com/apis/v2/sports/football/nfl/standings');
                const data = await res.json();

                // Parse the nested API structure
                // ESPN structure: children (Conf) -> children (Div) -> standings -> entries
                const allTeams = [];

                if (data.children) {
                    data.children.forEach(conf => {
                        if (conf.standings && conf.standings.entries) {
                            conf.standings.entries.forEach(entry => {
                                const stats = entry.stats;
                                const wins = stats.find(s => s.name === 'wins')?.value || 0;
                                const losses = stats.find(s => s.name === 'losses')?.value || 0;
                                const pointsFor = stats.find(s => s.name === 'pointsFor')?.value || 0;
                                const pointsAgainst = stats.find(s => s.name === 'pointsAgainst')?.value || 0;

                                allTeams.push({
                                    id: entry.team.id,
                                    name: entry.team.displayName,
                                    logo: entry.team.logos?.[0]?.href,
                                    wins,
                                    losses,
                                    pointsFor,
                                    pointsAgainst,
                                    winPct: entry.stats.find(s => s.name === 'winPercent')?.value || 0
                                });
                            });
                        }
                    });
                }

                // Sort roughly by name
                allTeams.sort((a, b) => a.name.localeCompare(b.name));
                setTeams(allTeams);

                // Set defaults
                if (allTeams.length > 0) {
                    setTeam1(allTeams[0].id);
                    setTeam2(allTeams[1].id);
                }
            } catch (error) {
                console.error('Failed to fetch NFL data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchTeams();
    }, []);

    const calculatePrediction = () => {
        if (!team1 || !team2) return;

        const t1 = teams.find(t => t.id === team1);
        const t2 = teams.find(t => t.id === team2);

        // Simple Heuristic Algorithm
        // 1. Win Percentage Weight (60%)
        // 2. Point Differential Weight (40%)

        const getScore = (t) => {
            const winVal = t.winPct * 100; // 0-100
            const pointDiff = (t.pointsFor - t.pointsAgainst) / t.wins || 1; // Approx diff per game
            // Normalize point diff roughly to 0-20 scale
            const score = (winVal * 0.8) + (pointDiff * 2);
            return Math.max(score, 1); // Avoid 0
        };

        const score1 = getScore(t1);
        const score2 = getScore(t2);
        const total = score1 + score2;

        const winProb1 = Math.round((score1 / total) * 100);

        setPrediction({
            team1: t1,
            team2: t2,
            prob1: winProb1,
            prob2: 100 - winProb1
        });
    };

    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Lab
                </a>

                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', textAlign: 'center' }}>NFL Win Predictor 🏈</h1>
                <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '3rem' }}>
                    Compare team stats to estimate match outcomes using live ESPN data.
                </p>

                {loading ? (
                    <div style={{ textAlign: 'center' }}>Loading NFL Stats...</div>
                ) : (
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem', alignItems: 'end' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Home Team</label>
                                <select
                                    className="input-field"
                                    value={team1}
                                    onChange={(e) => setTeam1(e.target.value)}
                                    style={{ appearance: 'auto' }}
                                >
                                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Away Team</label>
                                <select
                                    className="input-field"
                                    value={team2}
                                    onChange={(e) => setTeam2(e.target.value)}
                                    style={{ appearance: 'auto' }}
                                >
                                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={calculatePrediction}
                            className="primary-button"
                            style={{ width: '100%', marginBottom: '2rem', backgroundImage: 'linear-gradient(135deg, #FF512F 0%, #DD2476 100%)' }}
                        >
                            Predict Winner
                        </button>

                        {prediction && (
                            <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <div style={{ width: '30%' }}>
                                        <img src={prediction.team1.logo} alt={prediction.team1.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                                        <h3 style={{ fontSize: '1rem', marginTop: '0.5rem' }}>{prediction.team1.name}</h3>
                                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
                                            {prediction.team1.wins}-{prediction.team1.losses}
                                        </p>
                                    </div>

                                    <div style={{ width: '40%' }}>
                                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: prediction.prob1 > prediction.prob2 ? 'var(--color-primary)' : 'var(--color-text)' }}>
                                            {prediction.prob1}%
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>WIN PROBABILITY</div>
                                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: prediction.prob2 > prediction.prob1 ? 'var(--color-primary)' : 'var(--color-text)', marginTop: '0.5rem' }}>
                                            {prediction.prob2}%
                                        </div>
                                    </div>

                                    <div style={{ width: '30%' }}>
                                        <img src={prediction.team2.logo} alt={prediction.team2.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                                        <h3 style={{ fontSize: '1rem', marginTop: '0.5rem' }}>{prediction.team2.name}</h3>
                                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
                                            {prediction.team2.wins}-{prediction.team2.losses}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </main>
    );
}
