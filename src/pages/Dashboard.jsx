import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SummaryCards from '../components/SummaryCards';
import ExpenseChart from '../components/ExpenseChart';

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [item, setItem] = useState({ id: null, title: '', amount: '', type: 'expense' });
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('expense_data')) || [];
    setList(data);
  }, []);

  const save = (data) => {
    setList(data);
    localStorage.setItem('expense_data', JSON.stringify(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (item.id) {
      save(list.map(t => t.id === item.id ? item : t));
    } else {
      save([...list, { ...item, id: Date.now() }]);
    }
    setItem({ id: null, title: '', amount: '', type: 'expense' });
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Dashboard--Smart💸Tracker </h2>
        <button className="btn-danger" onClick={() => { localStorage.removeItem('isAuth'); navigate('/login'); }}>Logout</button>
      </div>

      <SummaryCards transactions={list} />

      <div className="grid">
        <div className="card">
          <h3>Add Record</h3>
          <form onSubmit={handleSubmit}>
            <input placeholder="Title" value={item.title} required onChange={e => setItem({...item, title: e.target.value})} />
            <input type="number" placeholder="Amount" value={item.amount} required onChange={e => setItem({...item, amount: e.target.value})} />
            <select value={item.type} onChange={e => setItem({...item, type: e.target.value})}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <button className="btn-primary">Save</button>
          </form>
        </div>
        <div className="card">
          <ExpenseChart transactions={list} />
        </div>
      </div>

      <div className="card">
        <table>
          <thead><tr><th>Title</th><th>Type</th><th>Amount</th><th>Action</th></tr></thead>
          <tbody>
            {list.map(t => (
              <tr key={t.id}>
                <td>{t.title}</td>
                <td style={{ color: t.type === 'income' ? 'green' : 'red' }}>{t.type}</td>
                <td>${t.amount}</td>
                <td>
                  <button onClick={() => setItem(t)}>Edit</button>
                  <button onClick={() => save(list.filter(x => x.id !== t.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}