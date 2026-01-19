import React from 'react';

export default function SummaryCards({ transactions = [] }) {
  const inc = transactions.filter(t => t.type === 'income').reduce((a, b) => a + Number(b.amount), 0);
  const exp = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div className="grid">
      <div className="card" style={{ borderTop: '4px solid var(--success)' }}>
        <p style={{ color: '#64748b', margin: 0 }}>Income</p>
        <h2 style={{ color: 'var(--success)' }}>${inc.toFixed(2)}</h2>
      </div>
      <div className="card" style={{ borderTop: '4px solid var(--danger)' }}>
        <p style={{ color: '#64748b', margin: 0 }}>Expenses</p>
        <h2 style={{ color: 'var(--danger)' }}>${exp.toFixed(2)}</h2>
      </div>
      <div className="card" style={{ borderTop: '4px solid var(--primary)' }}>
        <p style={{ color: '#64748b', margin: 0 }}>Balance</p>
        <h2>${(inc - exp).toFixed(2)}</h2>
      </div>
    </div>
  );
}