import React, { useState } from "react";
import { Link } from 'react-router-dom';
import '../../styles/login.css';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', dob: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert(`${isLogin ? 'Login' : 'Registration'} successful for: ${formData.email}`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-bg-decoration" />

      <div className="login-wrapper">
        <div className="login-card fade-in">

          <div className="login-logo">
            <Link to="/" className="login-logo-text">Iron<span>Zone</span></Link>
          </div>

          <h1>{isLogin ? 'Welcome Back' : 'Join the Club'}</h1>
          <p>{isLogin ? 'Enter your credentials to access your account.' : 'Create your account to start your fitness journey.'}</p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-wrapper">
                  <i className="fas fa-user" />
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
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
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <button type="submit" className="login-submit-btn" disabled={loading}>
              {loading ? <i className="fas fa-circle-notch fa-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="login-divider">Or continue with</div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
              <i className="fab fa-google" /> Google
            </button>
            <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
              <i className="fab fa-apple" /> Apple
            </button>
          </div>

          <div className="login-footer-text">
            {isLogin ? (
              <>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); }}>Sign up now</a></>
            ) : (
              <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(true); }}>Sign in</a></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
