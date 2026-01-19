import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [creds, setCreds] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const db = JSON.parse(localStorage.getItem('user_db'));
    if (db && db.email === creds.email && db.password === creds.password) {
      localStorage.setItem('isAuth', 'true');
      navigate('/dashboard');
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="auth-wrapper"> {/* Centering background */}
      <div className="auth-card">  {/* The white box */}
        <h2>Welcome Back</h2>
        <form onSubmit={handleLogin} className="auth-form">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="name@company.com" 
            required 
            onChange={e => setCreds({...creds, email: e.target.value})} 
          />
          
          <label>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            required 
            onChange={e => setCreds({...creds, password: e.target.value})} 
          />
          
          <button className="btn-primary">Sign In</button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}