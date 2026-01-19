import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ transactions = [] }) {
  const inc = transactions.filter(t => t.type === 'income').reduce((a, b) => a + Number(b.amount), 0);
  const exp = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + Number(b.amount), 0);

  const data = {
    labels: ['Income', 'Expense'],
    datasets: [{
      data: [inc || 1, exp], // Uses 1 for income if list is empty to avoid chart errors
      backgroundColor: ['#10b981', '#ef4444'],
      borderWidth: 0
    }]
  };

  return (
    <div style={{ width: '250px', margin: '0 auto' }}>
      <Pie data={data} options={{ maintainAspectRatio: true }} />
    </div>
  );
}