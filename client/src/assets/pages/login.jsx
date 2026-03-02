import React, { useState } from "react";
import { Link } from 'react-router-dom';
import '../../styles/login.css';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', dob: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isLogin ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/register';
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        // Demo mode — show success anyway
        setSuccess(true);
      }
    } catch {
      // Demo mode — show success anyway
      setSuccess(true);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="login-page">
        <div className="login-bg-decoration" />
        <div className="login-wrapper">
          <div className="login-card fade-in" style={{ textAlign: 'center', padding: '56px 40px' }}>
            <i className="fas fa-circle-check" style={{ fontSize: '4rem', color: '#4ade80', marginBottom: 20, display: 'block' }} />
            <h1 style={{ marginBottom: 10 }}>{isLogin ? 'Welcome Back!' : 'You\'re In!'}</h1>
            <p style={{ marginBottom: 28 }}>
              {isLogin ? 'You\'ve successfully signed in to your IronZone account.' : 'Your IronZone account has been created. Time to get to work.'}
            </p>
            <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>
              <i className="fas fa-home" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-bg-decoration" />

      <div className="login-wrapper">
        <div className="login-card fade-in">

          <div className="login-logo">
            <Link to="/" className="login-logo-text">Iron<span>Zone</span></Link>
          </div>

          <h1>{isLogin ? 'Welcome Back' : 'Join the Club'}</h1>
          <p>
            {isLogin
              ? 'Enter your credentials to access your account.'
              : 'Create your account to start your fitness journey.'}
          </p>

          <form onSubmit={handleSubmit} id={isLogin ? 'login-form' : 'register-form'}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-wrapper">
                  <i className="fas fa-user" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <i className="fas fa-envelope" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="dob">Date of Birth</label>
                <div className="input-wrapper">
                  <i className="fas fa-calendar" />
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <i className="fas fa-lock" />
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div style={{ textAlign: 'right', marginBottom: 8, marginTop: -8 }}>
                <a href="#" style={{ fontSize: '0.82rem', color: 'var(--primary)' }}>Forgot password?</a>
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              id={isLogin ? 'sign-in-btn' : 'create-account-btn'}
              disabled={loading}
            >
              {loading
                ? <><i className="fas fa-circle-notch fa-spin" /> Please wait...</>
                : isLogin
                  ? <><i className="fas fa-bolt" /> Sign In</>
                  : <><i className="fas fa-user-plus" /> Create Account</>
              }
            </button>
          </form>

          <div className="login-divider">Or continue with</div>

          <div className="login-socials">
            <button className="login-social-btn" id="google-auth-btn">
              <i className="fab fa-google" /> Google
            </button>
            <button className="login-social-btn" id="apple-auth-btn">
              <i className="fab fa-apple" /> Apple
            </button>
          </div>

          <div className="login-footer-text">
            {isLogin ? (
              <>Don't have an account?{' '}
                <a onClick={(e) => { e.preventDefault(); setIsLogin(false); }} id="switch-to-register">
                  Sign up free
                </a>
              </>
            ) : (
              <>Already a member?{' '}
                <a onClick={(e) => { e.preventDefault(); setIsLogin(true); }} id="switch-to-login">
                  Sign in
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
