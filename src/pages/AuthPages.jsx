import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, Lock, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/common/Button';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password, remember);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card-theme"
      style={{
        width: '100%',
        maxWidth: 440,
        padding: '2.5rem 2rem',
        boxShadow: 'var(--shadow-xl)'
      }}
    >
      {/* Brand Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <div className="brand-symbol">
            <Terminal size={22} />
          </div>
          <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            NextGen<span style={{ color: 'var(--primary-blue)', marginLeft: 3 }}>Academy</span>
          </span>
        </Link>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Sign In to Your Account</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>
          Access your problem submissions, roadmaps & dashboard
        </p>
      </div>

      {error && (
        <div style={{ padding: '0.75rem', borderRadius: 8, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#DC2626', fontSize: '0.85rem', marginBottom: '1.25rem', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className="input-field"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
        </div>

        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <label className="form-label" style={{ margin: 0 }}>Password</label>
            <Link to="/forgot-password" style={{ fontSize: '0.75rem', color: 'var(--primary-blue)' }}>
              Forgot password?
            </Link>
          </div>
          <div style={{ position: 'relative' }}>
            <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field"
              style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              style={{ accentColor: 'var(--primary-blue)' }}
            />
            <span>Remember this browser</span>
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          icon={ArrowRight}
          loading={loading}
          style={{ width: '100%' }}
        >
          Sign In
        </Button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        Don't have an account yet?{' '}
        <Link to="/signup" style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>
          Create free account
        </Link>
      </div>
    </div>
  );
}

export function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentType, setStudentType] = useState('CSE Student');
  const [college, setCollege] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(name, email, password, studentType, college);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card-theme"
      style={{
        width: '100%',
        maxWidth: 480,
        padding: '2.5rem 2rem',
        boxShadow: 'var(--shadow-xl)'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div className="brand-symbol">
            <Terminal size={22} />
          </div>
          <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            NextGen<span style={{ color: 'var(--primary-blue)', marginLeft: 3 }}>Academy</span>
          </span>
        </Link>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>Create Your Student Account</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 3 }}>
          100% Free Lifetime Access to Engineering Roadmaps & Code IDE
        </p>
      </div>

      {error && (
        <div style={{ padding: '0.75rem', borderRadius: 8, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#DC2626', fontSize: '0.85rem', marginBottom: '1.25rem', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Morgan"
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
            className="input-field"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0.75rem' }}>
          <div className="form-group">
            <label className="form-label">Student Track</label>
            <select
              value={studentType}
              onChange={(e) => setStudentType(e.target.value)}
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem',
                fontSize: '0.85rem',
                width: '100%',
                cursor: 'pointer'
              }}
            >
              <option value="CSE Student">CSE Engineering</option>
              <option value="ECE Student">ECE Engineering</option>
              <option value="Mechanical Student">Mechanical</option>
              <option value="Civil Student">Civil</option>
              <option value="GATE Aspirant">GATE Aspirant</option>
              <option value="Class 11-12">Class 11 & 12</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">College / City</label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g. NIT / IIT"
              className="input-field"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password * (Min. 8 chars)</label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="input-field"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          icon={ArrowRight}
          loading={loading}
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          Create Free Account
        </Button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        Already registered?{' '}
        <Link to="/login" style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>
          Log in
        </Link>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div
      className="card-theme"
      style={{
        width: '100%',
        maxWidth: 440,
        padding: '2.5rem 2rem',
        textAlign: 'center',
        boxShadow: 'var(--shadow-xl)'
      }}
    >
      <div className="brand-symbol" style={{ margin: '0 auto 1.25rem auto' }}>
        <Lock size={20} />
      </div>

      <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
        Reset Password
      </h2>

      {!submitted ? (
        <>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.75rem' }}>
            Enter your email address and we'll send a password recovery reset link.
          </p>
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <div className="form-group">
              <label className="form-label">Registered Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="input-field"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" loading={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
              Send Recovery Email
            </Button>
          </form>
        </>
      ) : (
        <div style={{ padding: '1.5rem 0' }}>
          <div style={{ color: '#10B981', fontSize: '2.5rem', marginBottom: '0.5rem' }}>✓</div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Password Reset Not Configured</h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Password recovery is not connected yet. This prototype cannot send a reset email.
          </p>
          <Button to="/login" variant="primary" size="md" style={{ width: '100%' }}>
            Return to Log In
          </Button>
        </div>
      )}

      <div style={{ marginTop: '1.75rem' }}>
        <Link to="/login" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          ← Back to Sign In
        </Link>
      </div>
    </div>
  );
}
