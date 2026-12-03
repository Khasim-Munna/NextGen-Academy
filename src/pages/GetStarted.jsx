import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Cpu,
  Radio,
  Award,
  Code2,
  BookOpen,
  Target,
  Flame
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Breadcrumbs } from '../components/common/CommonUI';

export function GetStarted() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    background: 'cse',
    year: '2nd Year (Sophomore)',
    goal: 'crack-sde',
    focusArea: 'dsa'
  });

  const backgrounds = [
    { id: 'cse', label: 'Computer Science & Engg (CSE)', icon: Cpu, desc: 'Software, Algorithms & Operating Systems' },
    { id: 'ece', label: 'Electronics & Comm (ECE)', icon: Radio, desc: 'Digital VLSI, Embedded & Signals' },
    { id: 'gate', label: 'GATE 2026 Aspirant', icon: Award, desc: 'PSU Recruitment & Top IIT M.Tech' },
    { id: 'school', label: 'Class 11 / 12 Foundation', icon: BookOpen, desc: 'Calculus, Physics & Code Basics' }
  ];

  const goals = [
    { id: 'crack-sde', label: 'Crack Top SDE / Tech Roles', desc: 'DSA, System Design & Interview Problem Solving' },
    { id: 'gate-air', label: 'Target Top 100 in GATE 2026', desc: 'Subject mastery, PYQ coverage & speed optimization' },
    { id: 'semester-cgpa', label: 'Excel in College University Exams', desc: 'Structured semester roadmaps & high-yield notes' },
    { id: 'build-projects', label: 'Build Real-World Portfolio Systems', desc: 'Full-stack software & hardware simulations' }
  ];

  const handleFinish = () => {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 }
    });
    setStep(4);
  };

  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: 840 }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Student Onboarding' }]} />

        {/* Step Progress Header */}
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <div className="section-badge section-badge-light" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} />
            <span>Interactive Onboarding Wizard</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', fontWeight: 800 }}>
            {step === 1 && 'What is your primary academic background?'}
            {step === 2 && 'What is your primary engineering objective?'}
            {step === 3 && 'Select your current academic semester'}
            {step === 4 && 'Your Personalized Learning Roadmap is Ready!'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 4 }}>
            Step {Math.min(3, step)} of 3 · Customize NextGen Academy for your exact learning path
          </p>

          {/* Progress Bar */}
          <div style={{ width: '100%', height: 6, background: 'var(--border-color)', borderRadius: 999, margin: '1.5rem auto 0 auto', maxWidth: 400, overflow: 'hidden' }}>
            <div style={{ width: `${(step / 3) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB, #06B6D4)', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Wizard Step 1: Background */}
        {step === 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {backgrounds.map((bg) => {
              const Icon = bg.icon;
              const isSelected = selections.background === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => setSelections({ ...selections, background: bg.id })}
                  className={`card-theme ${isSelected ? 'animate-pulse-glow' : ''}`}
                  style={{
                    padding: '1.75rem',
                    textAlign: 'left',
                    borderColor: isSelected ? 'var(--primary-blue)' : 'var(--border-color)',
                    background: isSelected ? 'var(--primary-blue-subtle)' : 'var(--bg-card)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: isSelected ? 'var(--primary-blue)' : 'var(--bg-card-subtle)', color: isSelected ? '#FFFFFF' : 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{bg.label}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>{bg.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Wizard Step 2: Goal */}
        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {goals.map((g) => {
              const isSelected = selections.goal === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => setSelections({ ...selections, goal: g.id })}
                  className={`card-theme ${isSelected ? 'animate-pulse-glow' : ''}`}
                  style={{
                    padding: '1.75rem',
                    textAlign: 'left',
                    borderColor: isSelected ? 'var(--primary-blue)' : 'var(--border-color)',
                    background: isSelected ? 'var(--primary-blue-subtle)' : 'var(--bg-card)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--primary-blue-subtle)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Target size={18} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{g.label}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{g.desc}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Wizard Step 3: Year & Focus Area */}
        {step === 3 && (
          <div className="card-theme" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Select Your Standing</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              {['1st Year (Freshman)', '2nd Year (Sophomore)', '3rd Year (Junior)', '4th Year / Final'].map((yr, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelections({ ...selections, year: yr })}
                  style={{
                    padding: '1rem 0.5rem',
                    borderRadius: 10,
                    border: selections.year === yr ? '1.5px solid var(--primary-blue)' : '1px solid var(--border-color)',
                    background: selections.year === yr ? 'var(--primary-blue-subtle)' : 'var(--bg-card-subtle)',
                    color: selections.year === yr ? 'var(--primary-blue)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    cursor: 'pointer'
                  }}
                >
                  {yr}
                </button>
              ))}
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Choose First Focus Track</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {[
                { id: 'dsa', name: 'Data Structures & Algorithms', icon: Code2 },
                { id: 'gate-core', name: 'GATE Core Systems', icon: Award },
                { id: 'python-ai', name: 'Modern Python & Backend', icon: Flame },
                { id: 'hardware-vlsi', name: 'Digital Logic & Verilog', icon: Cpu }
              ].map((trk) => (
                <button
                  key={trk.id}
                  onClick={() => setSelections({ ...selections, focusArea: trk.id })}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    borderRadius: 10,
                    border: selections.focusArea === trk.id ? '1.5px solid var(--primary-blue)' : '1px solid var(--border-color)',
                    background: selections.focusArea === trk.id ? 'var(--primary-blue-subtle)' : 'var(--bg-card-subtle)',
                    color: selections.focusArea === trk.id ? 'var(--primary-blue)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <trk.icon size={18} />
                  <span>{trk.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Wizard Step 4: Completion Summary Card */}
        {step === 4 && (
          <div
            className="card-theme"
            style={{
              padding: '3rem 2.5rem',
              textAlign: 'center',
              border: '1.5px solid var(--primary-blue)'
            }}
          >
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--primary-blue-subtle)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
              <Sparkles size={32} />
            </div>

            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              Curated Roadmap Created for You!
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 2rem auto', fontSize: '0.95rem' }}>
              We have customized your dashboard with recommended branch blueprints, problem sets, and high-yield notes based on your profile.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', maxWidth: 600, margin: '0 auto 2.5rem auto', textAlign: 'left' }}>
              <div style={{ background: 'var(--bg-card-subtle)', padding: '1rem', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Domain Track</div>
                <div style={{ fontWeight: 700, color: 'var(--primary-blue)', fontSize: '0.9rem' }}>{selections.background.toUpperCase()}</div>
              </div>
              <div style={{ background: 'var(--bg-card-subtle)', padding: '1rem', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Goal</div>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{selections.goal.replace('-', ' ').toUpperCase()}</div>
              </div>
              <div style={{ background: 'var(--bg-card-subtle)', padding: '1rem', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Priority Track</div>
                <div style={{ fontWeight: 700, color: '#059669', fontSize: '0.9rem' }}>{selections.focusArea.toUpperCase()}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Button to="/branches" variant="primary" size="lg" icon={ArrowRight}>
                View Branch Blueprint
              </Button>
              <Button to="/practice" variant="outline-dark" size="lg">
                Start Practicing Code
              </Button>
            </div>
          </div>
        )}

        {/* Step Navigation Controls */}
        {step < 4 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem' }}>
            <Button
              variant="ghost-dark"
              size="md"
              icon={ArrowLeft}
              iconPosition="left"
              disabled={step === 1}
              onClick={() => setStep((s) => s - 1)}
            >
              Back
            </Button>

            {step < 3 ? (
              <Button
                variant="primary"
                size="md"
                icon={ArrowRight}
                onClick={() => setStep((s) => s + 1)}
              >
                Next Step
              </Button>
            ) : (
              <Button
                variant="cyan"
                size="lg"
                icon={Sparkles}
                onClick={handleFinish}
              >
                Generate My Custom Roadmap
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
