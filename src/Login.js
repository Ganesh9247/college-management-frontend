import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3001/login', { username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/courses');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required/>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required/>
        <button type="submit">Login</button>
      </form>
      {error && <div className="error">{error}</div>}
      {/* Added: CREATE ACCOUNT button at the bottom, styled like a link */}
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <span>Don't have an account? </span>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'blue',
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: 0,
            font: 'inherit'
          }}
          onClick={() => navigate('/register')}
          type="button"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Login;
