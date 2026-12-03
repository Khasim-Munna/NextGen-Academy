import React, { useState, useEffect } from 'react';
import {
  Code2,
  Flame,
  CheckCircle,
  HelpCircle,
  Search
} from 'lucide-react';
import { practiceService } from '../services/practiceService';
import { quizService } from '../services/quizService';
import { ProblemCard } from '../components/practice/ProblemCard';
import { QuizCard } from '../components/quiz/QuizComponents';
import { Tabs, Loader, EmptyState, Breadcrumbs } from '../components/common/CommonUI';

export function Practice() {
  const [problems, setProblems] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('coding');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [probs, quizList] = await Promise.all([
        practiceService.getAllProblems(),
        quizService.getAllQuizzes()
      ]);
      setProblems(probs);
      setQuizzes(quizList);
      setLoading(false);
    }
    loadData();
  }, []);

  const tabs = [
    { id: 'coding', label: 'Algorithmic Problem Sets', icon: Code2, badge: problems.length },
    { id: 'quiz', label: 'MCQ Assessment Arena', icon: HelpCircle, badge: quizzes.length }
  ];

  const filteredProblems = problems.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDiff = difficultyFilter === 'all' || p.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
    return matchesSearch && matchesDiff;
  });

  const filteredQuizzes = quizzes.filter((q) => {
    return (
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.subject.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const solvedCount = problems.filter((p) => p.solved).length;

  return (
    <div className="page-container">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Practice Hub' }
          ]}
        />

        {/* Top Header & Streak Stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '2rem',
            flexWrap: 'wrap',
            marginBottom: '2.5rem'
          }}
        >
          <div>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
              Practice & <span className="text-gradient-cyan">Skill Arena</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 650 }}>
              Solve curated technical coding challenges in our integrated IDE or take timed MCQ tests with GATE negative marking.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div
            className="card-theme"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              padding: '1rem 1.5rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Flame size={24} color="#F59E0B" className="animate-streak" />
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Daily Streak</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>7 Days</div>
              </div>
            </div>

            <div style={{ width: 1, height: 32, background: 'var(--border-color)' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckCircle size={22} color="#10B981" />
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Problems Solved</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {solvedCount} / {problems.length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub Navigation Tabs */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

          {/* Search + Filter */}
          <div style={{ display: 'flex', gap: '0.75rem', flex: 1, maxWidth: 500, minWidth: 280 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={activeTab === 'coding' ? 'Search problems by title, tag...' : 'Search quizzes by subject...'}
                className="input-field"
                style={{ paddingLeft: '2.5rem', paddingRight: '0.85rem', fontSize: '0.875rem' }}
              />
            </div>

            {activeTab === 'coding' && (
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                style={{
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.5rem 0.85rem',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            )}
          </div>
        </div>

        {/* Content Body */}
        {loading ? (
          <Loader text="Loading technical problem repository..." />
        ) : activeTab === 'coding' ? (
          filteredProblems.length === 0 ? (
            <EmptyState
              icon={Code2}
              title="No coding problems match your search"
              description="Try adjusting your keywords or difficulty filters."
              actionText="Clear Filters"
              onAction={() => {
                setSearchQuery('');
                setDifficultyFilter('all');
              }}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {filteredProblems.map((prob) => (
                <ProblemCard key={prob.id} problem={prob} />
              ))}
            </div>
          )
        ) : (
          filteredQuizzes.length === 0 ? (
            <EmptyState
              icon={HelpCircle}
              title="No quizzes match your query"
              description="Explore all available tests across CSE and ECE domains."
              actionText="View All Quizzes"
              onAction={() => setSearchQuery('')}
            />
          ) : (
            <div className="grid-2">
              {filteredQuizzes.map((quiz) => (
                <QuizCard key={quiz.id} quiz={quiz} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
