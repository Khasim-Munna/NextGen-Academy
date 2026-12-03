import React from 'react';
import { Terminal, Target, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';

export function About() {
  const pillars = [
    {
      title: 'Pedagogical Rigor',
      desc: 'We discard superficial overviews. Every engineering module is structured with rigorous fundamentals, formal proofs, and production code.',
      icon: Target
    },
    {
      title: 'Integrated Problem Solving',
      desc: 'Theory without practice is forgotten. Our embedded runtime IDE and MCQ arena test comprehension within seconds of learning.',
      icon: Terminal
    },
    {
      title: 'Democratizing Engineering Excellence',
      desc: 'Premium education should not require exorbitant coaching fees. NextGen offers open-access core engineering roadmaps for all.',
      icon: Users
    }
  ];

  return (
    <div className="page-container">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About NextGen' }]} />

        {/* Hero Section */}
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto 4rem auto' }}>
          <div className="section-badge section-badge-light">
            <Sparkles size={14} />
            <span>Our Mission & Vision</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.25rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem' }}>
            Empowering the Next Generation of <br />
            <span className="text-gradient-cyan">Global Engineers</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.7 }}>
            NextGen Academy is born out of a simple observation: university curriculums are theoretical, while the software and hardware industry demands immediate hands-on problem solving. We built NextGen to bridge this critical gap.
          </p>
        </div>

        {/* Tagline Showcase */}
        <div
          className="card-theme"
          style={{
            padding: '3rem 2rem',
            textAlign: 'center',
            marginBottom: '4rem',
            border: '1.5px solid var(--primary-blue)'
          }}
        >
          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
            The NextGen Philosophy
          </div>
          <div style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 900, color: 'var(--text-primary)' }}>
            "Learn. Practice. Build. Grow."
          </div>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 600, margin: '1rem auto 0 auto', fontSize: '1rem' }}>
            A four-word mantra guiding everything we design: from our interactive code execution engine to our curated GATE mock series.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, textAlign: 'center', marginBottom: '2.5rem', color: 'var(--text-primary)' }}>
            Our Three Founding Pillars
          </h2>
          <div className="grid-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="card-theme" style={{ padding: '2rem 1.75rem' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-blue-subtle)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="card-theme" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
            Start Your Engineering Journey Today
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', maxWidth: 500, margin: '0 auto 1.75rem auto' }}>
            Explore our branch blueprints, join 30,000+ peers, and start solving code challenges right away.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/branches" variant="primary" size="lg" icon={ArrowRight}>
              Explore Branch Roadmaps
            </Button>
            <Button to="/practice" variant="cyan" size="lg">
              Practice Code Arena
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
