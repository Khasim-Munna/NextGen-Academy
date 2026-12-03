import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FileText,
  Download,
  Binary,
  Search,
  ExternalLink,
  Award,
  Clock
} from 'lucide-react';
import { resourceService } from '../services/resourceService';
import { Badge, Tabs, Loader, Breadcrumbs } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';

export function Resources() {
  const { category: categoryParam } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAuth();

  const activeTab = categoryParam || 'notes';
  const [searchQuery, setSearchQuery] = useState('');
  const [data, setData] = useState({ notes: [], papers: [], tests: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const res = await resourceService.searchResources(searchQuery, activeTab === 'all' ? 'all' : activeTab);
      setData(res);
      setLoading(false);
    }
    loadData();
  }, [activeTab, searchQuery]);

  const tabs = [
    { id: 'notes', label: 'Lecture Notes & Formulas', icon: FileText },
    { id: 'research-papers', label: 'Seminal Research Papers', icon: Binary },
    { id: 'practice-tests', label: 'Full-Length Mock Tests', icon: Award }
  ];

  const handleTabChange = (tabId) => {
    navigate(`/resources/${tabId}`);
  };

  const handleDownload = (itemTitle) => {
    showToast(`Downloading "${itemTitle}"... (PDF saved)`, 'success');
  };

  return (
    <div className="page-container">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Resource Vault', to: '/resources' },
            ...(activeTab ? [{ label: activeTab.replace('-', ' ').toUpperCase() }] : [])
          ]}
        />

        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
            Academic & Competitive <span className="text-gradient-cyan">Knowledge Vault</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 700 }}>
            Curated handwritten lecture notes, quick-revision formula handbooks, annotated seminal research papers, and full-length exam test series.
          </p>
        </div>

        {/* Tabs & Search */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <div style={{ overflowX: 'auto' }}>
            <Tabs tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />
          </div>

          <div style={{ position: 'relative', maxWidth: 600 }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources, topics, authors..."
              className="input-field"
              style={{ paddingLeft: '2.75rem' }}
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <Loader text="Retrieving vault documents..." />
        ) : activeTab === 'notes' ? (
          <div className="grid-3">
            {data.notes.map((note) => (
              <div key={note.id} className="card-theme" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <Badge variant="cyan">{note.branch}</Badge>
                    <Badge variant="purple">{note.category}</Badge>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {note.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                    {note.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                    {note.tags.map((t, idx) => (
                      <span key={idx} style={{ fontSize: '0.72rem', color: 'var(--text-muted)', background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)', padding: '2px 6px', borderRadius: 4 }}>
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
                    <span>Author: {note.author}</span>
                    <span>{note.fileSize} ({note.downloads.toLocaleString()} DLs)</span>
                  </div>
                  <Button
                    variant="outline-dark"
                    size="sm"
                    icon={Download}
                    style={{ width: '100%' }}
                    onClick={() => handleDownload(note.title)}
                  >
                    Download Free PDF
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'research-papers' ? (
          <div className="grid-2">
            {data.papers.map((paper) => (
              <div key={paper.id} className="card-theme" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <Badge variant="blue">{paper.field}</Badge>
                    <Badge variant="green">{paper.conference} ({paper.year})</Badge>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                    {paper.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {paper.summary}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <Clock size={14} />
                      <span>{paper.readTime}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {paper.tags.map((t, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', color: 'var(--primary-blue)', background: 'var(--primary-blue-subtle)', padding: '1px 6px', borderRadius: 4 }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="cyan"
                    size="sm"
                    icon={ExternalLink}
                    style={{ width: '100%' }}
                    onClick={() => handleDownload(paper.title)}
                  >
                    Read Annotated Breakdown
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid-2">
            {data.tests.map((test) => (
              <div key={test.id} className="card-theme" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <Badge variant="amber">All-India Full Test</Badge>
                    <Badge variant="green">{test.status}</Badge>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                    {test.title}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center', background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 8, marginBottom: '1.25rem' }}>
                    <div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{test.duration}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Time Limit</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-blue)' }}>{test.questionsCount} Qs</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Qs</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#059669' }}>{test.totalMarks} M</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Max Score</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    <span>{test.attempts.toLocaleString()} students attempted</span>
                    <span>Avg Score: {test.avgScore}</span>
                  </div>
                  <Button to="/practice/quiz" variant="primary" size="sm" style={{ width: '100%' }}>
                    Launch Test in Exam Mode
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
