import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { authService } from '../services/authService';
import { Button } from '../components/common/Button';
import { Breadcrumbs } from '../components/common/CommonUI';
import { useAuth } from '../hooks/useAuth';

export function Waitlist() {
  const { showToast } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentType: 'Engineering Student (B.Tech / BE)',
    institution: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [waitlistEntry, setWaitlistEntry] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      showToast('Please fill in your name and email address.', 'error');
      return;
    }

    setSubmitting(true);
    const entry = await authService.joinWaitlist(
      formData.name,
      formData.email,
      formData.studentType,
      formData.institution
    );
    setWaitlistEntry(entry);
    setSubmitting(false);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
    showToast('You are on the VIP priority list!', 'success');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://nextgenacademy.edu/waitlist?ref=${waitlistEntry.referralCode}`);
    setCopied(true);
    showToast('Referral link copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: 840 }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'VIP Waitlist' }]} />

        {!waitlistEntry ? (
          <div
            className="card-theme"
            style={{
              padding: '3.5rem 3rem',
              textAlign: 'center'
            }}
          >
            <div className="section-badge section-badge-light" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={14} />
              <span>Cohort 2026 Early Access</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2, color: 'var(--text-primary)' }}>
              Get Early VIP Access to <br />
              <span className="text-gradient-cyan">NextGen Academy Pro</span>
            </h1>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: 600, margin: '0 auto 2.5rem auto' }}>
              Be the first to experience live mentor code reviews, AI-assisted debugging agents, and full-length simulated GATE national rank test series.
            </p>

            <form onSubmit={handleSubmit} style={{ maxWidth: 480, margin: '0 auto', textAlign: 'left' }}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Student Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@university.edu"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Current Track</label>
                <select
                  value={formData.studentType}
                  onChange={(e) => setFormData({ ...formData, studentType: e.target.value })}
                  style={{
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1rem',
                    fontSize: '0.95rem',
                    width: '100%',
                    cursor: 'pointer'
                  }}
                >
                  <option value="CSE Student">Computer Science & Engineering (CSE)</option>
                  <option value="ECE Student">Electronics & Communication (ECE)</option>
                  <option value="Mechanical Student">Mechanical Engineering</option>
                  <option value="Civil Student">Civil Engineering</option>
                  <option value="GATE Aspirant">GATE 2026 / PSU Aspirant</option>
                  <option value="Class 11-12 Student">Class 11 / 12 Foundation</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">College / University (Optional)</label>
                <input
                  type="text"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g. NIT Trichy, IIT Bombay, Anna University..."
                  className="input-field"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                loading={submitting}
                style={{ width: '100%', marginTop: '1rem' }}
              >
                Claim Priority Spot Free
              </Button>
            </form>
          </div>
        ) : (
          <div
            className="card-theme"
            style={{
              padding: '3.5rem 2.5rem',
              textAlign: 'center',
              border: '1.5px solid #10B981'
            }}
          >
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
              <CheckCircle2 size={36} />
            </div>

            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              You're on the Priority List!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2rem' }}>
              Thanks, <strong>{waitlistEntry.name}</strong>. We've reserved your spot in the exclusive early cohort.
            </p>

            {/* Rank Card */}
            <div style={{ background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)', borderRadius: 16, padding: '2rem', maxWidth: 460, margin: '0 auto 2rem auto' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Your Waitlist Position
              </div>
              <div style={{ fontSize: '3.5rem', fontWeight: 900, color: 'var(--primary-blue)', lineHeight: 1.1, margin: '0.5rem 0' }}>
                #{waitlistEntry.rank}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Invite fellow classmates to skip 50 spots for every friend who joins!
              </p>
            </div>

            {/* Referral Link Box */}
            <div style={{ maxWidth: 460, margin: '0 auto', display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                readOnly
                value={`https://nextgenacademy.edu/waitlist?ref=${waitlistEntry.referralCode}`}
                className="input-field"
                style={{ fontSize: '0.85rem' }}
              />
              <button onClick={handleCopyLink} className="btn btn-primary btn-sm" style={{ padding: '0 1rem' }}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div style={{ marginTop: '2.5rem' }}>
              <Button to="/branches" variant="outline-dark" size="md">
                Browse Branch Roadmaps While You Wait
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
