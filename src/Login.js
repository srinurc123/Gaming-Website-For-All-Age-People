
import React, { useState, useEffect } from 'react';
import eyeIcon from './icons/eye.svg';
import eyeOffIcon from './icons/eye-off.svg';

function Login({ setShowLogin, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [welcome, setWelcome] = useState('');
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

      const backendURL = `http://${window.location.hostname}:8080/api/login`;
     const res = await fetch(backendURL, { 

// const res = await fetch('http://127.0.0.1:8080/api/login', { // for mobile url
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('jwt', data.token);
      setError('');
      setLoggedIn(true);
      setWelcome('Login successful!');
      if (typeof onLoginSuccess === 'function') {
        onLoginSuccess();
      }
    } else {
      setError('Login failed. Incorrect Credentials');
      setWelcome('');
      setLoggedIn(false);
    }
  };
; 

  useEffect(() => { 
  }, [loggedIn]);

  return (
    <>
      <h2 className='login-name' >Login Form</h2>
      <form onSubmit={handleLogin} autoComplete= 'on'>
        <input
          className="form-input"
          name='email'
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          autoComplete='email'
        />
        <div style={{ width: '100%', position: 'relative' }}>
          <input
            className="form-input"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: '100%' }}
          />
          <img
            src={showPassword ? eyeOffIcon : eyeIcon}
            alt={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((prev) => !prev)}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              width: '24px',
              height: '24px',
              opacity: 0.7
            }}
            title={showPassword ? 'Hide Password' : 'Show Password'}
          />
        </div>
        <div style={{ margin: '10px 0', fontSize: '1rem', color: '#222', textAlign: 'center' }}>
          Don't have account? go to{' '}
          
          <button
            type="button"
            className="link"
            style={{ background: 'none', border: 'none', padding: 0, color: '#fb0a0aff', cursor: 'pointer', fontSize: '0.95rem' }}
            onClick={() => setShowLogin(false)}
          >
            Signup
          </button>
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
          <button
            className="form-btn"
            style={{ flex: 1, fontSize: '1.1rem' }}
            type="submit"
          >
            Login
          </button>
        </div>
        <div className="message">{welcome || error}</div>
      </form>
    </>
  );
}

export default Login;
