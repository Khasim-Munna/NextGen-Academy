import React, { useState } from 'react';
import { Award, TrendingUp, Download, ArrowRight } from 'lucide-react';
import { Tabs, Breadcrumbs } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';

export function Gate() {
  const [selectedBranch, setSelectedBranch] = useState('cse');
  const [rawScore, setRawScore] = useState(65);
  const { showToast } = useAuth();

  const branchTabs = [
    { id: 'cse', label: 'GATE CSE (CS & IT)' },
    { id: 'ece', label: 'GATE ECE (Electronics & Comm)' }
  ];

  const weightageData = {
    cse: [
      { subject: 'Engineering Mathematics & Discrete Math', marks: '13 - 15', importance: 'High' },
      { subject: 'General Aptitude', marks: '15', importance: 'Mandatory' },
      { subject: 'Programming & Data Structures', marks: '10 - 12', importance: 'High' },
      { subject: 'Algorithms', marks: '8 - 10', importance: 'High' },
      { subject: 'Theory of Computation (Automata)', marks: '8 - 9', importance: 'Medium' },
      { subject: 'Compiler Design', marks: '4 - 6', importance: 'Medium' },
      { subject: 'Operating Systems', marks: '9 - 11', importance: 'High' },
      { subject: 'Databases (DBMS)', marks: '7 - 9', importance: 'Medium' },
      { subject: 'Computer Organization & Architecture', marks: '8 - 10', importance: 'High' },
      { subject: 'Computer Networks', marks: '8 - 10', importance: 'Medium' }
    ],
    ece: [
      { subject: 'Engineering Mathematics', marks: '13 - 15', importance: 'High' },
      { subject: 'General Aptitude', marks: '15', importance: 'Mandatory' },
      { subject: 'Signals & Systems', marks: '9 - 11', importance: 'High' },
      { subject: 'Digital Circuits & Microprocessors', marks: '8 - 10', importance: 'High' },
      { subject: 'Electronic Devices & Circuits (EDC)', marks: '10 - 12', importance: 'High' },
      { subject: 'Analog Circuits', marks: '9 - 11', importance: 'High' },
      { subject: 'Communications (Analog & Digital)', marks: '10 - 12', importance: 'High' },
      { subject: 'Electromagnetics (EMFT)', marks: '8 - 10', importance: 'Medium' },
      { subject: 'Control Systems', marks: '8 - 10', importance: 'High' }
    ]
  };

  const getEstimatedRank = (score) => {
    if (score >= 80) return { rank: 'Top 50 (AIR 1 - 50)', gateScore: '920+', psu: 'ONGC, IOCL, ISRO, BARC Guarantee' };
    if (score >= 70) return { rank: 'AIR 50 - 250', gateScore: '820 - 900', psu: 'Direct IIT Bombay / IIT Delhi M.Tech Call' };
    if (score >= 60) return { rank: 'AIR 250 - 800', gateScore: '720 - 800', psu: 'Top NITs & Old IITs TA Seats' };
    if (score >= 50) return { rank: 'AIR 800 - 2200', gateScore: '600 - 700', psu: 'NIT Trichy / Surathkal / Warangal' };
    return { rank: 'Qualifying Percentile (2500+)', gateScore: '450 - 580', psu: 'State Universities & Research Fellowships' };
  };

  const currentEst = getEstimatedRank(rawScore);

  return (
    <div className="page-container">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'GATE Prep Portal' }
          ]}
        />

        {/* Hero Banner */}
        <div
          className="card-theme"
          style={{
            padding: '3rem 2.5rem',
            marginBottom: '3rem',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            alignItems: 'center',
            gap: '2.5rem'
          }}
        >
          <div>
            <div className="section-badge section-badge-light" style={{ marginBottom: '1rem' }}>
              <Award size={14} />
              <span>All-India Competitive Exam Engine</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem' }}>
              Crack GATE 2026 with <br />
              <span className="text-gradient-cyan">Systematic Mastery</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              Access full 25-year solved previous question papers (2000-2025), chapter weightage matrices, subject-level practice tests, and rank prediction tools.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Button to="/practice/quiz" variant="primary" size="md">
                Launch GATE Test Series
              </Button>
              <Button
                variant="outline-dark"
                size="md"
                icon={Download}
                onClick={() => showToast('Downloading 25-Year GATE Solved Compilation...', 'success')}
              >
                Download Solved PYQs
              </Button>
            </div>
          </div>

          {/* Quick Stats in Hero */}
          <div style={{ background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Target Exam Date:</span>
              <span style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>February 2026</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Syllabus Coverage:</span>
              <span style={{ fontWeight: 700, color: '#059669' }}>100% Core + Aptitude</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Negative Marking Mode:</span>
              <span style={{ fontWeight: 700, color: '#D97706' }}>1/3rd (0.33 & 0.66)</span>
            </div>
          </div>
        </div>

        {/* Interactive Rank & PSU Predictor */}
        <div className="card-theme" style={{ padding: '2.5rem 2rem', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <TrendingUp size={22} color="var(--primary-blue)" />
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>GATE Score & Rank Estimator</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.75rem' }}>
            Adjust your estimated raw score (out of 100) to project your All-India Rank, normalized GATE score, and PSU/IIT eligibility.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Estimated Raw Marks:</span>
                <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary-blue)' }}>{rawScore} / 100</span>
              </div>
              <input
                type="range"
                min="25"
                max="95"
                value={rawScore}
                onChange={(e) => setRawScore(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary-blue)', cursor: 'pointer', height: 8 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                <span>Qualifying (25 M)</span>
                <span>Average (55 M)</span>
                <span>Topper (85+ M)</span>
              </div>
            </div>

            <div style={{ background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)', borderRadius: 12, padding: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estimated Projection</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669', margin: '4px 0' }}>{currentEst.rank}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                <strong>Estimated GATE Score:</strong> {currentEst.gateScore}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', marginTop: '0.25rem' }}>
                <strong>Eligibility:</strong> {currentEst.psu}
              </div>
            </div>
          </div>
        </div>

        {/* Subject Weightage Breakdown */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Subject-wise Weightage Analysis</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Based on 10-year GATE exam statistical trends</p>
            </div>
            <Tabs tabs={branchTabs} activeTab={selectedBranch} onChange={setSelectedBranch} />
          </div>

          <div className="card-theme" style={{ padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.925rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-card-subtle)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '1rem 1.5rem' }}>Subject Name</th>
                  <th style={{ padding: '1rem 1.5rem' }}>Avg Marks Weightage</th>
                  <th style={{ padding: '1rem 1.5rem' }}>Priority Level</th>
                  <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {weightageData[selectedBranch].map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {row.subject}
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--primary-blue)', fontWeight: 700 }}>
                      {row.marks} Marks
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: row.importance === 'High' ? 'rgba(239, 68, 68, 0.15)' : row.importance === 'Mandatory' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(37, 99, 235, 0.15)',
                          color: row.importance === 'High' ? '#DC2626' : row.importance === 'Mandatory' ? '#059669' : '#2563EB'
                        }}
                      >
                        {row.importance}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                      <Button to="/practice/quiz" variant="outline-dark" size="sm" icon={ArrowRight}>
                        Practice Topic
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
