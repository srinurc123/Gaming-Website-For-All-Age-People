
import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import eyeIcon from './icons/eye.svg';
import eyeOffIcon from './icons/eye-off.svg';

function Signup({ setShowLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [age, setAge] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [number, setNumber] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpVerified, setEmailOtpVerified] = useState(false);
const host = window.location.hostname;
const BASE_URL = `http://${host}:8080`;
  const handleSignup = async (e) => {
    e.preventDefault();


    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }
    if (!emailOtpVerified) {
      setMessage("Please verify your email using OTP before signing up.");
      return;
    }

const res = await fetch(`${BASE_URL}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstname,
        lastname,
        age,
        number, 
        email,
        password,
      }),
    });

    if (res.ok) {
      setMessage('Signup successful! Please login.');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setFirstname('');
      setLastname('');
      setAge('');
      setNumber('');
      setEmailOtp('');
      setEmailOtpSent(false);
      setEmailOtpVerified(false);
    } else {
      const errorText = await res.text();
      setMessage('Signup failed: ' + errorText);
    }
  };

  const handleSendEmailOtp = async () => {
    if (!email) {
      alert('Please enter your email address first.');
      return;
    }

const res = await fetch(`${BASE_URL}/api/send_email_otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      setEmailOtpSent(true);
      setMessage('OTP sent to your email.');
    } else {
      const errorText = await res.text();
      setMessage('Failed to send Email OTP: ' + errorText);
    }
  };

  const handleVerifyEmailOtp = async () => {
const res = await fetch(`${BASE_URL}/api/verify_email_otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: emailOtp }),
    });

    if (res.ok) {
      setEmailOtpVerified(true);
      setMessage('Email OTP Verified Successfully.');
    } else {
      const errorText = await res.text();
      setMessage('Email OTP Verification Failed: ' + errorText);
    }
  };

  return (
    <>
      <h2 className='signup-button'>Signup Form</h2>
      <form onSubmit={handleSignup}>
        <div>
          <input
            className="form-input"
            type="text"
            placeholder="First Name"
            value={firstname}
            onChange={e => setFirstname(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            className="form-input"
            type="text"
            placeholder="Last Name"
            value={lastname}
            onChange={e => setLastname(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            className="form-input"
            type="number"
            placeholder="Age"
            value={age}
            onChange={e => setAge(e.target.value)}
            required
          />
        </div>

        <div style={{ width: '100%', margin: '10px 0' }}>
          <PhoneInput
            country={'in'}
            value={number}
            onChange={phone => setNumber(phone)}
            inputStyle={{
              width: '100%',
              borderRadius: '8px',
              fontSize: '1rem',
            }}
            containerStyle={{ width: '100%' }}
            inputProps={{
              name: 'phone',
              required: true,
              autoFocus: false,
            }}
          />
        </div>

        <div style={{ width: '100%' }}>
          <input
            className="form-input"
            type="email"
            autoComplete='email'
            name='email'
            placeholder="Email Address"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setEmailOtp('');
              setEmailOtpSent(false);
              setEmailOtpVerified(false);
              setMessage('');
            }}
            required
            style={{ width: '100%' }}
          />
        </div>

        <button type="button" className="form-btn" onClick={handleSendEmailOtp}>
          Send Email OTP
        </button>

        {emailOtpSent && !emailOtpVerified && (
          <>
            <div style={{ marginTop: '10px' }}>
              <input
                className="form-input"
                type="text"
                placeholder="Enter Email OTP"
                value={emailOtp}
                onChange={e => setEmailOtp(e.target.value)}
                required
              />
            </div>
            <button type="button" className="form-btn" onClick={handleVerifyEmailOtp}>
              Verify Email OTP
            </button>
          </>
        )}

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
            onClick={() => setShowPassword(prev => !prev)}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              width: '24px',
              height: '24px',
              opacity: 0.7,
            }}
            title={showPassword ? 'Hide Password' : 'Show Password'}
          />
        </div>
        <div style={{ width: '100%', position: 'relative' }}>
          <input
            className="form-input"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Re-enter Password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
            style={{ width: '100%' }}
          />
          <img
            src={showConfirmPassword ? eyeOffIcon : eyeIcon}
            alt={showConfirmPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowConfirmPassword(prev => !prev)}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              width: '24px',
              height: '24px',
              opacity: 0.7,
            }}
            title={showConfirmPassword ? 'Hide Password' : 'Show Password'}
          />
        </div>

        <button className="form-btn" type="submit">
          Create account 
        </button>
        <div className="message" style={{ color: "#3c07faff" }}>{message}</div>
      </form>
      <div style={{ marginTop: '16px', fontSize: '0.95rem' }}>
        Already a member? go to{' '}
        <button
          type="button"
          className="link"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            color: '#fa0707ff',
            cursor: 'pointer',
            fontSize: '0.95rem',
          }}
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>
      </div>
    </>
  );
}

export default Signup;
