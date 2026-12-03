import React from 'react';
import { Users, Sparkles, ArrowRight, Star } from 'lucide-react';
import { Button } from '../components/common/Button';
import { InstagramIcon } from '../components/common/SocialIcons';
import { statsData } from '../data/statsData';

export function CommunitySection() {
  return (
    <section className="section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-light">
            <Users size={14} />
            <span>Community</span>
          </div>
          <h2 className="section-title">
            Join the NextGen Community
          </h2>
          <p className="section-subtitle">
            Thousands of engineering scholars are building their future with better learning.
          </p>
        </div>

        {/* Stats highlight cards in light theme */}
        <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
          <div className="card-white" style={{ textAlign: 'center', padding: '2rem 1.5rem', borderBottom: '3px solid var(--primary-blue)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-blue)', marginBottom: '0.25rem' }}>
              30K+
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A' }}>
              Instagram Tech Scholars
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.25rem' }}>
              Daily coding tips, roadmaps & GATE alerts
            </p>
          </div>

          <div className="card-white" style={{ textAlign: 'center', padding: '2rem 1.5rem', borderBottom: '3px solid #06B6D4' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0891B2', marginBottom: '0.25rem' }}>
              50K+
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A' }}>
              Problems & Quizzes Solved
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.25rem' }}>
              Across CSE, ECE, and GATE tracks
            </p>
          </div>

          <div className="card-white" style={{ textAlign: 'center', padding: '2rem 1.5rem', borderBottom: '3px solid #8B5CF6' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#8B5CF6', marginBottom: '0.25rem' }}>
              150+
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A' }}>
              Partner Engineering Colleges
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.25rem' }}>
              IITs, NITs, and premier universities
            </p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
          {statsData.testimonials.map((t, idx) => (
            <div
              key={idx}
              className="card-white"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: '#F8FAFC'
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, sIdx) => (
                    <Star key={sIdx} size={16} color="#F59E0B" fill="#F59E0B" />
                  ))}
                </div>
                <p style={{ fontSize: '0.95rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem' }}>
                  {t.author}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  {t.role}
                </div>
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: '0.5rem',
                    fontSize: '0.725rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: 'rgba(37, 99, 235, 0.1)',
                    color: 'var(--primary-blue)'
                  }}
                >
                  {t.score}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Social Follow Callout */}
        <div
          style={{
            background: 'linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem 2rem',
            textAlign: 'center',
            border: '1px solid #E2E8F0'
          }}
        >
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
            Follow NextGen Academy on Instagram
          </h3>
          <p style={{ color: '#334155', maxWidth: 500, margin: '0 auto 1.5rem auto', fontSize: '0.95rem' }}>
            Get bite-sized algorithm animations, GATE cheatsheets, and campus recruitment roadmaps directly in your feed.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button
              href="https://instagram.com"
              variant="primary"
              size="md"
              icon={InstagramIcon}
            >
              Follow @nextgen.academy
            </Button>
            <Button to="/waitlist" variant="outline-light" size="md">
              Join Student Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTASection() {
  return (
    <section className="section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background radial glow */}
      <div className="glow-ambient-cyan" style={{ top: '10%', right: '10%' }} />
      <div className="glow-ambient-blue" style={{ bottom: '10%', left: '10%' }} />

      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            alignItems: 'center',
            gap: '3rem',
            background: 'linear-gradient(135deg, rgba(11, 19, 43, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            borderRadius: 'var(--radius-xl)',
            padding: '4rem 3.5rem',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.5)'
          }}
        >
          <div>
            <div className="section-badge section-badge-dark" style={{ marginBottom: '1rem' }}>
              <Sparkles size={14} />
              <span>Free Technical Access</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: '#F8FAFC',
                lineHeight: 1.2,
                marginBottom: '1rem'
              }}
            >
              Ready to Upgrade Your <br />
              <span className="text-gradient-cyan">Engineering Knowledge?</span>
            </h2>

            <p style={{ color: '#94A3B8', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Join thousands of ambitious engineering scholars building real-world skills, mastering semester subjects, and cracking competitive software & hardware careers.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Button to="/get-started" variant="cyan" size="lg" icon={ArrowRight}>
                Get Started
              </Button>
              <Button to="/practice" variant="outline-dark" size="lg">
                Start Practicing Code
              </Button>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(7, 11, 25, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(37, 99, 235, 0.15)', color: '#60A5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                1
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#F8FAFC' }}>100% Free Foundation</div>
                <div style={{ fontSize: '0.825rem', color: '#94A3B8' }}>No credit card or payment commitment</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(6, 182, 212, 0.15)', color: '#22D3EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                2
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#F8FAFC' }}>Branch Curriculum Roadmaps</div>
                <div style={{ fontSize: '0.825rem', color: '#94A3B8' }}>Tailored to your branch & year</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                3
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#F8FAFC' }}>In-Browser Code IDE</div>
                <div style={{ fontSize: '0.825rem', color: '#94A3B8' }}>Write and benchmark algorithms directly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
