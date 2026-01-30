'use client';

import { useState, useEffect } from 'react';

export default function ECRMPage() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState(null);
    const [accounts, setAccounts] = useState([]);
    const [opportunities, setOpportunities] = useState([]);
    const [cases, setCases] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);

    // Form states
    const [newAccount, setNewAccount] = useState({ name: '', email: '', phone: '', type: 'Individual' });
    const [newOpp, setNewOpp] = useState({ accountId: '', name: '', policyType: 'Auto', premiumAmount: '' });
    const [newCase, setNewCase] = useState({ accountId: '', subject: '', priority: 'Medium' });
    const [newTask, setNewTask] = useState({ subject: '', dueDate: '' });

    useEffect(() => {
        fetchStats();
    }, []);

    useEffect(() => {
        if (activeTab === 'accounts') fetchAccounts();
        if (activeTab === 'opportunities') fetchOpportunities();
        if (activeTab === 'cases') fetchCases();
        if (activeTab === 'tasks') fetchTasks();
    }, [activeTab]);

    const fetchStats = async () => {
        const res = await fetch('/api/crm?type=stats');
        if (res.ok) setStats(await res.json());
    };

    const fetchAccounts = async () => {
        const res = await fetch('/api/crm?type=account');
        if (res.ok) setAccounts(await res.json());
    };

    const fetchOpportunities = async () => {
        const res = await fetch('/api/crm?type=opportunity');
        if (res.ok) setOpportunities(await res.json());
    };

    const fetchCases = async () => {
        const res = await fetch('/api/crm?type=case');
        if (res.ok) setCases(await res.json());
    };

    const fetchTasks = async () => {
        const res = await fetch('/api/crm?type=task');
        if (res.ok) setTasks(await res.json());
    };

    const handleCreate = async (type, data) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/crm?type=${type}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                alert('Created successfully!');
                if (type === 'account') { fetchAccounts(); setNewAccount({ name: '', email: '', phone: '', type: 'Individual' }); }
                if (type === 'opportunity') { fetchOpportunities(); setNewOpp({ accountId: '', name: '', policyType: 'Auto', premiumAmount: '' }); fetchStats(); }
                if (type === 'case') { fetchCases(); setNewCase({ accountId: '', subject: '', priority: 'Medium' }); fetchStats(); }
                if (type === 'task') { fetchTasks(); setNewTask({ subject: '', dueDate: '' }); fetchStats(); }
            } else {
                alert('Failed to create');
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const updateStage = async (id, stage) => {
        await fetch(`/api/crm?type=opportunity`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, stage })
        });
        fetchOpportunities();
        fetchStats();
    };

    const updateCaseStatus = async (id, status) => {
        await fetch(`/api/crm?type=case`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status })
        });
        fetchCases();
        fetchStats();
    };


    return (
        <main style={{ minHeight: '100vh', padding: '2rem', background: '#f5f7fa', color: '#333' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <a href="/" style={{ color: '#666', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>← Back to Lab</a>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#2c3e50' }}>Agent View 💼</h1>
                    </div>
                </div>

                {/* Stats Row */}
                {stats && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>Open Opportunities</div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#27ae60' }}>{stats.opportunityCount}</div>
                        </div>
                        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>Active Cases</div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#e67e22' }}>{stats.caseCount}</div>
                        </div>
                        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>Pending Tasks</div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#3498db' }}>{stats.taskCount}</div>
                        </div>
                        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>Recent Activity</div>
                            <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                                {stats.recentActivity.map(a => <div key={a._id}>New Account: {a.name}</div>)}
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Navigation */}
                <div style={{ borderBottom: '1px solid #ddd', marginBottom: '2rem' }}>
                    {['dashboard', 'accounts', 'opportunities', 'cases', 'tasks'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '1rem 2rem',
                                border: 'none',
                                background: 'transparent',
                                borderBottom: activeTab === tab ? '3px solid #3498db' : 'none',
                                fontWeight: activeTab === tab ? '700' : '400',
                                color: activeTab === tab ? '#3498db' : '#666',
                                cursor: 'pointer',
                                textTransform: 'capitalize'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* CONTENT AREA */}

                {activeTab === 'accounts' && (
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Create Account</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                            <input placeholder="Name" className="crm-input" value={newAccount.name} onChange={e => setNewAccount({ ...newAccount, name: e.target.value })} />
                            <input placeholder="Email" className="crm-input" value={newAccount.email} onChange={e => setNewAccount({ ...newAccount, email: e.target.value })} />
                            <input placeholder="Phone" className="crm-input" value={newAccount.phone} onChange={e => setNewAccount({ ...newAccount, phone: e.target.value })} />
                            <button onClick={() => handleCreate('account', newAccount)} className="crm-btn">Add Account</button>
                        </div>
                        <h3>All Accounts</h3>
                        <div style={{ marginTop: '1rem' }}>
                            {accounts.map(acc => (
                                <div key={acc._id} style={{ padding: '1rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontWeight: '600' }}>{acc.name}</span>
                                    <span style={{ color: '#666' }}>{acc.type} | {acc.email}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'opportunities' && (
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>New Opportunity</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '1rem', marginBottom: '2rem' }}>
                            <select className="crm-input" value={newOpp.accountId} onChange={e => setNewOpp({ ...newOpp, accountId: e.target.value })}>
                                <option value="">Select Account</option>
                                {accounts.length === 0 && <option disabled>No accounts found - create one first tab</option>}
                                {accounts.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
                            </select>
                            <input placeholder="Opp Name" className="crm-input" value={newOpp.name} onChange={e => setNewOpp({ ...newOpp, name: e.target.value })} />
                            <select className="crm-input" value={newOpp.policyType} onChange={e => setNewOpp({ ...newOpp, policyType: e.target.value })}>
                                <option>Auto</option><option>Home</option><option>Life</option><option>Business</option>
                            </select>
                            <input placeholder="Premium $" type="number" className="crm-input" value={newOpp.premiumAmount} onChange={e => setNewOpp({ ...newOpp, premiumAmount: e.target.value })} />
                            <button onClick={() => handleCreate('opportunity', newOpp)} className="crm-btn">Create</button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                            {['Prospecting', 'Quoting', 'Bound', 'Closed'].map(stage => (
                                <div key={stage} style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px' }}>
                                    <h4 style={{ borderBottom: '2px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem' }}>{stage}</h4>
                                    {opportunities.filter(o => o.stage === stage).map(opp => (
                                        <div key={opp._id} style={{ background: 'white', padding: '1rem', borderRadius: '4px', marginBottom: '0.5rem', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                                            <div style={{ fontWeight: '600' }}>{opp.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#666' }}>{opp.accountId?.name}</div>
                                            <div style={{ fontSize: '0.9rem', margin: '0.5rem 0', color: '#27ae60' }}>${opp.premiumAmount}</div>
                                            <div style={{ display: 'flex', gap: '5px' }}>
                                                {stage !== 'Prospecting' && <button style={{ fontSize: '0.7rem' }} onClick={() => updateStage(opp._id, 'Prospecting')}>←</button>}
                                                {stage !== 'Closed' && <button style={{ fontSize: '0.7rem', flex: 1 }} onClick={() => updateStage(opp._id, stage === 'Prospecting' ? 'Quoting' : stage === 'Quoting' ? 'Bound' : 'Closed')}>Next Stage →</button>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'cases' && (
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Create Case</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr auto', gap: '1rem', marginBottom: '2rem' }}>
                            <select className="crm-input" value={newCase.accountId} onChange={e => setNewCase({ ...newCase, accountId: e.target.value })}>
                                <option value="">Select Account</option>
                                {accounts.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
                            </select>
                            <input placeholder="Subject" className="crm-input" value={newCase.subject} onChange={e => setNewCase({ ...newCase, subject: e.target.value })} />
                            <select className="crm-input" value={newCase.priority} onChange={e => setNewCase({ ...newCase, priority: e.target.value })}>
                                <option>High</option><option>Medium</option><option>Low</option>
                            </select>
                            <button onClick={() => handleCreate('case', newCase)} className="crm-btn">Open Case</button>
                        </div>
                        <h3 style={{ marginTop: '2rem' }}>Service Queue</h3>
                        <div>
                            {cases.map(c => (
                                <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #eee', background: c.status === 'Closed' ? '#f9f9f9' : 'white' }}>
                                    <div>
                                        <span style={{ fontWeight: '600', marginRight: '1rem' }}>{c.subject}</span>
                                        <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', background: c.priority === 'High' ? '#fee' : '#eef', color: c.priority === 'High' ? 'red' : 'blue' }}>{c.priority}</span>
                                        <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>Account: {c.accountId?.name}</div>
                                    </div>
                                    <div>
                                        <select value={c.status} onChange={(e) => updateCaseStatus(c._id, e.target.value)} style={{ padding: '5px' }}>
                                            <option>New</option><option>Working</option><option>Closed</option>
                                        </select>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'tasks' && (
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '8px' }}>
                        <h3>My Tasks</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', margin: '1rem 0' }}>
                            <input placeholder="New Task Subject" className="crm-input" value={newTask.subject} onChange={e => setNewTask({ ...newTask, subject: e.target.value })} />
                            <button onClick={() => handleCreate('task', newTask)} className="crm-btn">Add Task</button>
                        </div>
                        <div>
                            {tasks.map(t => (
                                <div key={t._id} style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                                    <div style={{ fontWeight: '600' }}>{t.subject}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : 'No Date'}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
            <style jsx>{`
                .crm-input { padding: 0.8rem; border: 1px solid #ddd; border-radius: 4px; }
                .crm-btn { padding: 0.8rem 1.5rem; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer; }
                .crm-btn:hover { background: #2980b9; }
            `}</style>
        </main>
    );
}
