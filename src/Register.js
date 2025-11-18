import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMsg('Passwords do not match.');
      return;
    }
    try {
      await axios.post('http://localhost:3001/register', { username, password });
      setMsg('Registered successfully! Please login.');
    } catch {
      setMsg('Registration failed. Try again.');
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required/>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required/>
        <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm Password" required/>
        <button type="submit">Register</button>
      </form>
      {msg && <div className={msg.includes('success') ? 'success' : 'error'}>{msg}</div>}
      <button onClick={() => navigate('/')}>Go to Login</button>
    </div>
  );
}

export default Register;
