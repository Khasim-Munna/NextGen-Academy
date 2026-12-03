import React from 'react';
import { Layers, Code2, HelpCircle, LineChart, FileText, ArrowRight } from 'lucide-react';
import { Button } from '../components/common/Button';

export function PlatformSection() {
  const features = [
    {
      icon: Layers,
      title: 'Branch Engineering Roadmaps',
      desc: 'Standardized 4-year curriculum blueprints for CSE, ECE, Mechanical, and Civil branches.',
      tag: 'Curriculum'
    },
    {
      icon: Code2,
      title: 'In-Browser Coding Practice',
      desc: 'Solve algorithmic challenges with instant compilation, custom stdin test cases, and memory analytics.',
      tag: 'IDE Engine'
    },
    {
      icon: HelpCircle,
      title: 'Timed MCQ Arena',
      desc: 'Simulate high-stakes exam pressure with official GATE negative marking and detailed solution rationales.',
      tag: 'Assessments'
    },
    {
      icon: LineChart,
      title: 'Skill Mastery Radar',
      desc: 'Gain deep visibility into your technical strengths with automated skill diagnostics and streak tracking.',
      tag: 'Analytics'
    },
    {
      icon: FileText,
      title: 'High-Yield Knowledge Vault',
      desc: 'Download crisp handwritten revision notes, formula handbooks, and annotated research papers.',
      tag: 'Resources'
    }
  ];

  return (
    <section className="section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-light">
            <Layers size={14} />
            <span>Core Ecosystem</span>
          </div>
          <h2 className="section-title">
            Everything You Need in One Unified EdTech Platform
          </h2>
          <p className="section-subtitle">
            NextGen Academy bridges academic university curriculums with modern engineering problem solving and top competitive exam readiness.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="card-white" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(37, 99, 235, 0.08)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={24} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: '#F1F5F9', color: '#334155' }}>
                      {feat.tag}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.65rem' }}>
                    {feat.title}
                  </h3>
                  <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6 }}>
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Button to="/branches" variant="outline-light" size="lg" icon={ArrowRight}>
            Explore Engineering Blueprints
          </Button>
        </div>
      </div>
    </section>
  );
}

export function LearningFlowSection() {
  const steps = [
    { num: '01', title: 'Learn Concepts', desc: 'Engage with structured theory, visual architecture breakdowns, and semester roadmaps.' },
    { num: '02', title: 'Practice Coding', desc: 'Write, debug, and benchmark solutions against test suites in C++, Python, Java, and JS.' },
    { num: '03', title: 'Test with Quizzes', desc: 'Assess retention with topic-level MCQs and GATE standard negative marking challenges.' },
    { num: '04', title: 'Track Progress', desc: 'Monitor domain mastery radar, problem-solving streaks, and comprehensive exam analytics.' },
    { num: '05', title: 'Build & Grow', desc: 'Apply knowledge to build full-scale portfolio systems and crack competitive engineering careers.' }
  ];

  return (
    <section className="section-dark">
      <div className="glow-ambient-cyan" style={{ top: '20%', left: '5%' }} />
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-dark">
            <span>Methodology</span>
          </div>
          <h2 className="section-title">
            The 5-Step NextGen Learning Engine
          </h2>
          <p className="section-subtitle">
            A science-backed pedagogy designed to turn abstract engineering theory into practical, interview-ready mastery.
          </p>
        </div>

        <div className="learning-flow-timeline">
          <div className="flow-connecting-line" />
          {steps.map((step) => (
            <div key={step.num} className="flow-step-card">
              <div className="flow-step-badge">{step.num}</div>
              <h3 className="flow-step-title">{step.title}</h3>
              <p className="flow-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
