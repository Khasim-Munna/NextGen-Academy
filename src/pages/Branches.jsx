import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Layers,
  Cpu,
  Radio,
  Settings,
  Building,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { branchService } from '../services/branchService';
import { Badge, Breadcrumbs, Loader } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';

export function Branches() {
  const { branchId: branchParam } = useParams();
  const navigate = useNavigate();
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const list = await branchService.getAllBranches();
      setBranches(list);

      const activeId = branchParam || 'cse';
      const active = list.find((b) => b.id.toLowerCase() === activeId.toLowerCase()) || list[0];
      setSelectedBranch(active);
      setLoading(false);
    }
    loadData();
  }, [branchParam]);

  const branchIcons = {
    cse: Cpu,
    ece: Radio,
    mechanical: Settings,
    civil: Building
  };

  const handleBranchSelect = (id) => {
    navigate(`/branches/${id}`);
  };

  if (loading) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader text="Loading Branch Curriculums..." />
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Branch Roadmaps', to: '/branches' },
            ...(selectedBranch ? [{ label: selectedBranch.shortName }] : [])
          ]}
        />

        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
            Engineering Branch <span className="text-gradient-cyan">Curriculum Blueprints</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 700 }}>
            Standardized 4-year engineering roadmaps, semester subjects, core skill sets, and high-impact capstone project blueprints.
          </p>
        </div>

        {/* Branch Selector Tabs / Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {branches.map((b) => {
            const Icon = branchIcons[b.id] || Layers;
            const isSelected = selectedBranch && selectedBranch.id === b.id;

            return (
              <button
                key={b.id}
                onClick={() => handleBranchSelect(b.id)}
                className={`card-theme ${isSelected ? 'animate-pulse-glow' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  textAlign: 'left',
                  borderColor: isSelected ? 'var(--primary-blue)' : 'var(--border-color)',
                  background: isSelected ? 'var(--primary-blue-subtle)' : 'var(--bg-card)',
                  cursor: 'pointer'
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: isSelected ? 'var(--primary-blue)' : 'var(--bg-card-subtle)',
                    color: isSelected ? '#FFFFFF' : 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Icon size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    {b.shortName}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {b.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Branch Overview */}
        {selectedBranch && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Hero Card */}
            <div
              className="card-theme"
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-xl)',
                padding: '2.5rem 2rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {selectedBranch.name} ({selectedBranch.shortName})
                </h2>
                <Badge variant="cyan">{selectedBranch.badge}</Badge>
              </div>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 800, marginBottom: '1.75rem' }}>
                {selectedBranch.heroDesc}
              </p>

              {/* Skills & Career Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'var(--bg-card-subtle)', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>
                    Core Industry Skills
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {selectedBranch.skillsLearned.map((s, idx) => (
                      <span key={idx} style={{ fontSize: '0.8rem', padding: '3px 10px', borderRadius: 6, background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'var(--bg-card-subtle)', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>
                    Career Pathways
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {selectedBranch.careerPaths.map((c, idx) => (
                      <div key={idx} style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ color: 'var(--primary-blue)' }}>•</span>
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Semester-wise Subject Breakdown */}
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                Semester-wise Subject Mapping
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {selectedBranch.semesters.map((sem) => (
                  <div key={sem.semNumber} className="card-theme" style={{ padding: '1.5rem' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary-blue)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      {sem.title}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {sem.subjects.map((sub, sIdx) => (
                        <div key={sIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                              {sub.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              Code: {sub.code}
                            </div>
                          </div>
                          <Badge variant="blue">{sub.credits} Credits</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Capstone Projects Section */}
            <div className="card-theme" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sparkles size={20} color="var(--primary-blue)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Recommended Industry Capstones</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                {selectedBranch.recommendedProjects.map((proj, idx) => (
                  <div key={idx} style={{ background: 'var(--bg-card-subtle)', padding: '1rem', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 4 }}>
                      Capstone Idea {idx + 1}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{proj}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Callout */}
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Button to="/practice" variant="primary" size="lg" icon={ArrowRight}>
                Start Solving {selectedBranch.shortName} Problems in Code Arena
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
