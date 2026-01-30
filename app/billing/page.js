'use client';

import { useState, useEffect } from 'react';

export default function BillingPage() {
    const [accounts, setAccounts] = useState([]);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [details, setDetails] = useState({ invoices: [], transactions: [] });
    const [loading, setLoading] = useState(true);
    const [paymentAmount, setPaymentAmount] = useState('');

    useEffect(() => {
        initBilling();
    }, []);

    const initBilling = async () => {
        // Initialize billing accounts for any new CRM accounts
        await fetch('/api/billing?type=init');
        fetchAccounts();
    };

    const fetchAccounts = async () => {
        const res = await fetch('/api/billing?type=account');
        if (res.ok) {
            const data = await res.json();
            setAccounts(data);
            setLoading(false);
        }
    };

    const selectAccount = async (acc) => {
        setSelectedAccount(acc);
        const res = await fetch(`/api/billing?type=details&id=${acc._id}`);
        if (res.ok) {
            setDetails(await res.json());
        }
    };

    const generateInvoice = async () => {
        if (!selectedAccount) return;
        const amount = prompt("Enter Invoice Amount:", "100");
        if (!amount) return;

        const res = await fetch('/api/billing?type=invoice', {
            method: 'POST',
            body: JSON.stringify({
                billingAccountId: selectedAccount._id,
                amount: parseFloat(amount),
                dueDate: new Date(new Date().setDate(new Date().getDate() + 30))
            })
        });

        if (res.ok) {
            alert("Invoice Generated!");
            // Refresh
            selectAccount(selectedAccount);
            fetchAccounts(); // Update main list balance
        }
    };

    const makePayment = async () => {
        if (!selectedAccount || !paymentAmount) return;

        const res = await fetch('/api/billing?type=payment', {
            method: 'POST',
            body: JSON.stringify({
                billingAccountId: selectedAccount._id,
                amount: parseFloat(paymentAmount)
            })
        });

        if (res.ok) {
            alert("Payment Successful!");
            setPaymentAmount('');
            selectAccount(selectedAccount);
            fetchAccounts();
        }
    };

    return (
        <main style={{ minHeight: '100vh', padding: '2rem', background: '#f0f2f5', color: '#1c1e21' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <a href="/" style={{ color: '#1877f2', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block', fontWeight: '600' }}>← Back to Lab</a>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1c1e21' }}>BillTech Enterprise 💳</h1>
                    <div style={{ fontSize: '0.9rem', color: '#65676b' }}>Guidewire-style Billing Center</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

                    {/* Account List */}
                    <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', height: 'fit-content' }}>
                        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>Billing Accounts</h2>
                        {loading && <p>Loading accounts...</p>}
                        {!loading && accounts.length === 0 && <p>No accounts found. Create some in ECRM first.</p>}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {accounts.map(acc => (
                                <div
                                    key={acc._id}
                                    onClick={() => selectAccount(acc)}
                                    style={{
                                        padding: '1rem',
                                        cursor: 'pointer',
                                        borderRadius: '6px',
                                        background: selectedAccount?._id === acc._id ? '#e7f3ff' : '#f0f2f5',
                                        borderLeft: selectedAccount?._id === acc._id ? '4px solid #1877f2' : '4px solid transparent'
                                    }}
                                >
                                    <div style={{ fontWeight: '600' }}>{acc.accountId?.name || 'Unknown Account'}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        <span style={{ color: '#65676b' }}>{acc.accountId?.type}</span>
                                        <span style={{
                                            fontWeight: '700',
                                            color: acc.delinquencyStatus === 'Good' ? '#2ecc71' : '#e74c3c'
                                        }}>
                                            {acc.delinquencyStatus}
                                        </span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                        Due: <strong>${acc.currentBalance.toFixed(2)}</strong>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Detail View */}
                    <div style={{ background: 'white', borderRadius: '8px', padding: '2rem', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                        {!selectedAccount ? (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#65676b' }}>
                                Select an account to view billing details.
                            </div>
                        ) : (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <div>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{selectedAccount.accountId?.name}</h2>
                                        <p style={{ color: '#65676b' }}>Plan: {selectedAccount.paymentPlan}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.9rem', color: '#65676b' }}>Current Balance</div>
                                        <div style={{ fontSize: '2rem', fontWeight: '800', color: selectedAccount.currentBalance > 0 ? '#e74c3c' : '#2ecc71' }}>
                                            ${selectedAccount.currentBalance.toFixed(2)}
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: '#f7f8fa', borderRadius: '8px' }}>
                                    <button onClick={generateInvoice} className="action-btn">Generate Invoice</button>
                                    <div style={{ display: 'flex', gap: '0.5rem', flex: 1, justifyContent: 'flex-end' }}>
                                        <input
                                            type="number"
                                            placeholder="Amount $"
                                            value={paymentAmount}
                                            onChange={e => setPaymentAmount(e.target.value)}
                                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd', width: '120px' }}
                                        />
                                        <button onClick={makePayment} className="action-btn primary">Post Payment</button>
                                    </div>
                                </div>

                                {/* Invoices */}
                                <h3 style={{ borderBottom: '2px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Open Invoices</h3>
                                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                                    <thead>
                                        <tr style={{ background: '#f0f2f5', textAlign: 'left' }}>
                                            <th style={{ padding: '0.8rem' }}>Invoice #</th>
                                            <th style={{ padding: '0.8rem' }}>Due Date</th>
                                            <th style={{ padding: '0.8rem' }}>Amount</th>
                                            <th style={{ padding: '0.8rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {details.invoices.length === 0 && <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center', color: '#888' }}>No invoices found.</td></tr>}
                                        {details.invoices.map(inv => (
                                            <tr key={inv._id} style={{ borderBottom: '1px solid #eee' }}>
                                                <td style={{ padding: '0.8rem' }}>{inv.invoiceNumber}</td>
                                                <td style={{ padding: '0.8rem' }}>{new Date(inv.dueDate).toLocaleDateString()}</td>
                                                <td style={{ padding: '0.8rem' }}>${inv.amount.toFixed(2)}</td>
                                                <td style={{ padding: '0.8rem' }}>
                                                    <span style={{
                                                        padding: '2px 8px', borderRadius: '12px', fontSize: '0.85rem',
                                                        background: inv.status === 'Paid' ? '#dcfce7' : '#fee2e2',
                                                        color: inv.status === 'Paid' ? '#166534' : '#991b1b'
                                                    }}>
                                                        {inv.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {/* Transaction History */}
                                <h3 style={{ borderBottom: '2px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Ledger History</h3>
                                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                    {details.transactions.map(tx => (
                                        <div key={tx._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', borderBottom: '1px solid #eee' }}>
                                            <div>
                                                <div style={{ fontWeight: '600' }}>{tx.type}</div>
                                                <div style={{ fontSize: '0.85rem', color: '#65676b' }}>{new Date(tx.date).toLocaleDateString()} - {tx.description}</div>
                                            </div>
                                            <div style={{ fontWeight: '600', color: tx.amount < 0 ? '#2ecc71' : '#1c1e21' }}>
                                                {tx.amount < 0 ? '-' : ''}${Math.abs(tx.amount).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style jsx>{`
                .action-btn {
                    padding: 0.6rem 1.2rem;
                    border: 1px solid #ddd;
                    background: white;
                    border-radius: 4px;
                    cursor: pointer;
                    font-weight: 600;
                    color: #555;
                }
                .action-btn:hover { background: #f0f2f5; }
                .action-btn.primary {
                    background: #1877f2;
                    color: white;
                    border: none;
                }
                .action-btn.primary:hover { background: #166fe5; }
            `}</style>
        </main>
    );
}
