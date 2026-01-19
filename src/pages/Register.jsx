import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [user, setUser] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleReg = (e) => {
    e.preventDefault();
    localStorage.setItem('user_db', JSON.stringify(user));
    alert("Account created! Please Login.");
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <div className="card" style={{ width: '350px' }}>
        <h2>Register</h2>
        <form onSubmit={handleReg}>
          <input type="email" placeholder="Email" required onChange={e => setUser({...user, email: e.target.value})} />
          <input type="password" placeholder="Password" required onChange={e => setUser({...user, password: e.target.value})} />
          <button className="btn-primary">Sign Up</button>
        </form>
        <p>Joined already? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}