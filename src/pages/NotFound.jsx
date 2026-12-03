import React from 'react';
import { Home, Layers, Code2 } from 'lucide-react';
import { Button } from '../components/common/Button';

export function NotFound() {
  return (
    <div
      className="page-container"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '3rem 1.5rem'
      }}
    >
      <div style={{ maxWidth: 540 }}>
        <div
          style={{
            fontSize: 'clamp(5rem, 12vw, 8rem)',
            fontWeight: 900,
            lineHeight: 1,
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          404
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
          Page Out of Orbit
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          The engineering module or resource you are looking for does not exist or has been shifted to a new domain track.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Button to="/" variant="primary" size="lg" icon={Home} iconPosition="left">
            Back to Home
          </Button>
          <Button to="/branches" variant="outline-dark" size="lg" icon={Layers} iconPosition="left">
            Branch Roadmaps
          </Button>
          <Button to="/practice" variant="ghost-dark" size="lg" icon={Code2} iconPosition="left">
            Practice Hub
          </Button>
        </div>
      </div>
    </div>
  );
}
