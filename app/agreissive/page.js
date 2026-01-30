'use client';

import { useState, useEffect } from 'react';

export default function AgreissivePage() {
    const [weather, setWeather] = useState(null);
    const [loadingWeather, setLoadingWeather] = useState(true);
    const [inputs, setInputs] = useState({ ph: '', soil: 'loam', region: 'temperate' });
    const [recommendation, setRecommendation] = useState(null);

    // Default location (e.g., Iowa, USA for farming context)
    const LAT = 41.8780;
    const LON = -93.0977;

    useEffect(() => {
        fetchWeather();
    }, []);

    const fetchWeather = async () => {
        try {
            // Fetching Temperature, Rain, and Soil Moisture (0-7cm)
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=temperature_2m_max,precipitation_sum,uv_index_max&current=soil_moisture_0_to_1cm&timezone=auto`);
            const data = await res.json();
            setWeather(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingWeather(false);
        }
    };

    const recommendCrop = (e) => {
        e.preventDefault();
        const ph = parseFloat(inputs.ph);
        const { soil, region } = inputs;
        let crop = '';
        let reason = '';

        if (ph < 5.5) {
            crop = 'Blueberries or Potatoes';
            reason = 'These crops thrive in acidic soil.';
        } else if (ph > 7.5) {
            crop = 'Asparagus or Spinach';
            reason = 'Alkaline soil is best for these greens.';
        } else {
            // Neutral pH
            if (soil === 'clay') {
                crop = 'Rice or Leafy Greens';
                reason = 'Clay absorbs water well, great for rice.';
            } else if (soil === 'sandy') {
                crop = 'Carrots or Strawberries';
                reason = 'Sandy soil rains well, preventing root rot.';
            } else {
                crop = 'Corn, Wheat, or Soybeans';
                reason = 'Loam is the gold standard for major cash crops.';
            }
        }

        setRecommendation({ crop, reason });
    };

    return (
        <main style={{ minHeight: '100vh', padding: '2rem', background: 'linear-gradient(to bottom, #d4fc79 0%, #96e6a1 100%)', color: '#1a472a' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <a href="/" style={{ color: '#1a472a', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block', fontWeight: '600' }}>← Back to Lab</a>
                <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', color: '#0d2b16', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Agreissive 🚜</h1>
                    <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>AI-Powered Smart Farming Intelligence</p>
                </header>

                {/* Dashboard Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Weather Intel Card */}
                    <div className="agri-card">
                        <h2>🌱 Field Intelligence</h2>
                        {loadingWeather ? (
                            <p>Scanning satellites...</p>
                        ) : weather ? (
                            <div>
                                <div style={{ fontSize: '3rem', fontWeight: '800', margin: '1rem 0' }}>
                                    {weather.daily.temperature_2m_max[0]}°C
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                    <div>
                                        <strong>Rain (24h)</strong>
                                        <div style={{ fontSize: '1.2rem' }}>{weather.daily.precipitation_sum[0]}mm</div>
                                    </div>
                                    <div>
                                        <strong>Soil (Top)</strong>
                                        <div style={{ fontSize: '1.2rem' }}>{weather.current.soil_moisture_0_to_1cm} m³/m³</div>
                                    </div>
                                    <div>
                                        <strong>UV Index</strong>
                                        <div style={{ fontSize: '1.2rem' }}>{weather.daily.uv_index_max[0]}</div>
                                    </div>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#444' }}>
                                    Forecast: {weather.daily.temperature_2m_max.slice(1, 4).map(t => `${t}°C `)}
                                </div>
                            </div>
                        ) : (
                            <p>Data unavailable.</p>
                        )}
                    </div>

                    {/* Crop Advisor Card */}
                    <div className="agri-card">
                        <h2>🤖 AI Crop Advisor</h2>
                        <form onSubmit={recommendCrop} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Soil pH Level</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    required
                                    className="agri-input"
                                    placeholder="e.g. 6.5"
                                    value={inputs.ph}
                                    onChange={e => setInputs({ ...inputs, ph: e.target.value })}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Soil Type</label>
                                <select
                                    className="agri-input"
                                    value={inputs.soil}
                                    onChange={e => setInputs({ ...inputs, soil: e.target.value })}
                                >
                                    <option value="loam">Loam (Balanced)</option>
                                    <option value="clay">Clay (Heavy)</option>
                                    <option value="sandy">Sandy (Light)</option>
                                </select>
                            </div>
                            <button type="submit" className="agri-btn">Analyze Soil</button>
                        </form>

                        {recommendation && (
                            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#e8f5e9', borderRadius: '8px', borderLeft: '4px solid #2ecc71' }}>
                                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#2ecc71', fontWeight: '700' }}>Recommendation</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: '800', margin: '0.5rem 0' }}>{recommendation.crop}</div>
                                <div style={{ fontSize: '0.9rem', color: '#555' }}>"{recommendation.reason}"</div>
                            </div>
                        )}
                    </div>

                    {/* Market Watch */}
                    <div className="agri-card" style={{ gridColumn: '1 / -1' }}>
                        <h2>📈 Market Pilot (Live)</h2>
                        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
                            <MarketTicker symbol="CORN" name="Corn" price="452.25" change="+1.2%" />
                            <MarketTicker symbol="WHEAT" name="Wheat" price="598.00" change="-0.5%" />
                            <MarketTicker symbol="SOY" name="Soybeans" price="1240.50" change="+0.8%" />
                            <MarketTicker symbol="RICE" name="Rough Rice" price="17.35" change="+0.1%" />
                        </div>
                    </div>

                </div>
            </div>

            <style jsx>{`
                .agri-card {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    padding: 2rem;
                    border-radius: 16px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
                }
                .agri-input {
                    width: 100%;
                    padding: 0.8rem;
                    border: 2px solid #ddd;
                    border-radius: 8px;
                    font-size: 1rem;
                }
                .agri-btn {
                    width: 100%;
                    padding: 1rem;
                    background: #1a472a;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: transform 0.1s;
                }
                .agri-btn:hover {
                    transform: scale(1.02);
                }
            `}</style>
        </main>
    );
}

function MarketTicker({ symbol, name, price, change }) {
    const isUp = change.includes('+');
    return (
        <div style={{ padding: '1rem', background: '#fff', borderRadius: '8px', border: '1px solid #eee', minWidth: '150px' }}>
            <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.25rem' }}>{symbol}</div>
            <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{name}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontWeight: '600' }}>${price}</span>
                <span style={{ color: isUp ? '#27ae60' : '#e74c3c', fontSize: '0.9rem', fontWeight: '600' }}>{change}</span>
            </div>
        </div>
    );
}
