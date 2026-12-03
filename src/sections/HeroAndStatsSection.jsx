import React from 'react';
import { ArrowRight, Sparkles, Users } from 'lucide-react';
import { Button } from '../components/common/Button';
import { FuturisticHeroVisual } from '../components/visual/FuturisticHeroVisual';
import { statsData } from '../data/statsData';
import { InstagramIcon } from '../components/common/SocialIcons';

export function HeroSection() {
  return (
    <section className="section-dark" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
      <div className="glow-ambient-cyan" style={{ top: '-100px', right: '-100px' }} />
      <div className="glow-ambient-blue" style={{ bottom: '-150px', left: '-150px' }} />

      <div className="container">
        <div className="hero-wrapper">
          {/* Left Column: Headline & Action */}
          <div>
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Next-Generation Engineering Ecosystem</span>
            </div>

            <h1 className="hero-headline">
              Master Engineering. <br />
              <span className="text-gradient-cyan">Build Real Skills.</span> <br />
              Shape Your Future.
            </h1>

            <p className="hero-description">
              NextGen Academy is the comprehensive engineering platform for technical scholars.
              Master university subjects, solve coding problems with real-time test cases, conquer GATE exams, and bridge the gap to top-tier careers.
            </p>

            <div className="hero-actions">
              <Button to="/get-started" variant="primary" size="lg" icon={ArrowRight}>
                Get Started
              </Button>
              <Button to="/practice" variant="outline-dark" size="lg">
                Explore Practice Hub
              </Button>
            </div>

            <div className="hero-trust-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
                <span>Branch Curriculums</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
                <span>In-Browser IDE</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span>
                <span>GATE 2026 Portal</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Component */}
          <div>
            <FuturisticHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  const getIcon = (type) => {
    switch (type) {
      case 'instagram':
        return <InstagramIcon size={24} color="#22D3EE" />;
      case 'users':
        return <Users size={24} color="#60A5FA" />;
      default:
        return <Sparkles size={24} color="#22D3EE" />;
    }
  };

  return (
    <section className="section-dark-elevated" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <div className="container">
        <div className="stats-grid">
          {statsData.heroStats.map((stat, idx) => (
            <div key={idx} className="stat-card-premium">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
                <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  {getIcon(stat.icon)}
                </div>
              </div>
              <div className={`stat-number ${stat.glow === 'cyan' ? 'text-gradient-cyan' : 'text-gradient-blue'}`}>
                {stat.value}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
