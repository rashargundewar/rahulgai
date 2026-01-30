'use client';

import { useState } from 'react';

export default function FitnessPlanner() {
    const [formData, setFormData] = useState({
        weight: '',
        height: '',
        goal: 'muscle', // muscle, weight_loss, strength
        level: 'beginner' // beginner, intermediate, expert
    });
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [bmi, setBmi] = useState(null);

    const calculateBMI = (w, h) => {
        // w in kg, h in cm
        const h_m = h / 100;
        return (w / (h_m * h_m)).toFixed(1);
    };

    const generatePlan = async (e) => {
        e.preventDefault();
        setLoading(true);
        setPlan(null);

        // Calculate BMI
        const calculatedBMI = calculateBMI(formData.weight, formData.height);
        setBmi(calculatedBMI);

        // Define weekly structure based on goal
        const schedule = {};

        // Helper to fetch exercises for a muscle group
        const fetchExercises = async (muscle) => {
            const res = await fetch(`/api/fitness?muscle=${muscle}&difficulty=${formData.level}`);
            if (res.ok) {
                const data = await res.json();
                // Pick 3 random
                return data.sort(() => 0.5 - Math.random()).slice(0, 3);
            }
            return [];
        };

        try {
            if (formData.goal === 'muscle') {
                schedule['Monday (Chest & Triceps)'] = [
                    ...await fetchExercises('chest'),
                    ...await fetchExercises('triceps')
                ];
                schedule['Tuesday (Back & Biceps)'] = [
                    ...await fetchExercises('lats'),
                    ...await fetchExercises('biceps')
                ];
                schedule['Wednesday'] = [{ name: 'Rest Day', instructions: 'Light stretching or walking.' }];
                schedule['Thursday (Legs)'] = [
                    ...await fetchExercises('quadriceps'),
                    ...await fetchExercises('hamstrings'),
                    ...await fetchExercises('calves')
                ];
                schedule['Friday (Shoulders & Abs)'] = [
                    ...await fetchExercises('shoulders'),
                    ...await fetchExercises('abdominals')
                ];
                schedule['Weekend'] = [{ name: 'Active Recovery', instructions: 'Hiking, Yoga, or Sports.' }];
            } else if (formData.goal === 'weight_loss') {
                const cardio = [{ name: 'Cardio Session', instructions: '30-45 mins of running, cycling, or swimming.' }];
                const fullBody = [
                    ...await fetchExercises('quadriceps'),
                    ...await fetchExercises('chest'),
                    ...await fetchExercises('lats'),
                    ...await fetchExercises('abdominals')
                ].slice(0, 5); // Mixed circuit

                schedule['Monday'] = cardio;
                schedule['Tuesday'] = fullBody;
                schedule['Wednesday'] = cardio;
                schedule['Thursday'] = fullBody;
                schedule['Friday'] = cardio;
                schedule['Weekend'] = [{ name: 'Long Walk', instructions: '60 min brisk walk.' }];
            } else {
                // Strength / General
                schedule['Monday (Push)'] = [
                    ...await fetchExercises('chest'),
                    ...await fetchExercises('shoulders'),
                    ...await fetchExercises('triceps')
                ];
                schedule['Tuesday'] = [{ name: 'Rest', instructions: 'Sleep & potentially light stretching.' }];
                schedule['Wednesday (Pull)'] = [
                    ...await fetchExercises('lats'),
                    ...await fetchExercises('middle_back'),
                    ...await fetchExercises('biceps')
                ];
                schedule['Thursday'] = [{ name: 'Rest', instructions: 'Focus on sleep.' }];
                schedule['Friday (Legs & Core)'] = [
                    ...await fetchExercises('quadriceps'),
                    ...await fetchExercises('hamstrings'),
                    ...await fetchExercises('abdominals')
                ];
                schedule['Weekend'] = [{ name: 'Recovery', instructions: '10,000 steps minimum.' }];
            }

            setPlan(schedule);

        } catch (err) {
            console.error(err);
            alert('Failed to generate plan. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Lab
                </a>

                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', textAlign: 'center' }}>AI Fitness Planner 🏋️‍♂️</h1>
                <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '3rem' }}>
                    Generate a personalized weekly workout routine based on your body metrics and fitness goals.
                </p>

                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                    <form onSubmit={generatePlan} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Weight (kg)</label>
                            <input
                                type="number"
                                required
                                className="input-field"
                                value={formData.weight}
                                onChange={e => setFormData({ ...formData, weight: e.target.value })}
                                placeholder="e.g. 75"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Height (cm)</label>
                            <input
                                type="number"
                                required
                                className="input-field"
                                value={formData.height}
                                onChange={e => setFormData({ ...formData, height: e.target.value })}
                                placeholder="e.g. 180"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Goal</label>
                            <select
                                className="input-field"
                                value={formData.goal}
                                onChange={e => setFormData({ ...formData, goal: e.target.value })}
                                style={{ appearance: 'auto' }}
                            >
                                <option value="muscle">Build Muscle</option>
                                <option value="weight_loss">Lose Weight</option>
                                <option value="strength">Body Strength</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Level</label>
                            <select
                                className="input-field"
                                value={formData.level}
                                onChange={e => setFormData({ ...formData, level: e.target.value })}
                                style={{ appearance: 'auto' }}
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="expert">Expert</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="primary-button"
                            style={{ gridColumn: '1 / -1', marginTop: '1rem', backgroundImage: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#000' }}
                        >
                            {loading ? 'Generating Plan...' : 'Generate Workout Plan'}
                        </button>
                    </form>
                </div>

                {bmi && (
                    <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Your BMI: {bmi}</span>
                        <span style={{ marginLeft: '1rem', color: bmi < 18.5 ? '#f1c40f' : bmi < 25 ? '#2ecc71' : '#e74c3c' }}>
                            {bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal Weight' : 'Overweight'}
                        </span>
                    </div>
                )}

                {plan && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {Object.entries(plan).map(([day, exercises]) => (
                            <div key={day} className="glass-panel" style={{ padding: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--color-primary)' }}>{day}</h3>
                                {exercises.length > 0 ? (
                                    <div style={{ display: 'grid', gap: '1rem' }}>
                                        {exercises.map((ex, idx) => (
                                            <div key={idx} style={{ paddingBottom: '1rem', borderBottom: idx !== exercises.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                                                <div style={{ fontWeight: '600', fontSize: '1rem' }}>{ex.name}</div>
                                                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                                                    {ex.difficulty ? `Difficulty: ${ex.difficulty} | ` : ''}
                                                    {ex.instructions ? `${ex.instructions.substring(0, 150)}...` : 'Follow standard form.'}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p>No exercises needed.</p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
