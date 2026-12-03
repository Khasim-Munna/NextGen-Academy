import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  CheckCircle,
  Award,
  Code2,
  Play
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { statsService } from '../services/statsService';
import { StatCard, SkillRadarChart, ActivityTimeline } from '../components/dashboard/DashboardComponents';
import { Loader, Button, Badge } from '../components/common/CommonUI';

export function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      const data = await statsService.getStudentDashboardStats(user);
      setStats(data);
      setLoading(false);
    }
    loadStats();
  }, [user]);

  if (loading) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader text="Loading your learning analytics..." />
      </div>
    );
  }

  const studentName = user ? user.name : 'NextGen Scholar';
  const studentEmail = user ? user.email : 'scholar@nextgen.edu';

  return (
    <div className="page-container">
      <div className="container">
        {/* User Greeting Bar */}
        <div
          className="card-theme"
          style={{
            padding: '2rem 2.5rem',
            marginBottom: '2.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <img
              src={`https://api.dicebear.com/7.x/bottts/svg?seed=${studentEmail}`}
              alt="Avatar"
              style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--primary-blue-subtle)', border: '2px solid var(--primary-blue)' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>Welcome back, {studentName}!</h1>
                <Badge variant="green">Active Scholar</Badge>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
                Computer Science & Engineering · National Institute of Technology · 3rd Year
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button to="/practice/coding" variant="cyan" size="md" icon={Play}>
              Continue Coding
            </Button>
            <Button to="/branches" variant="outline-dark" size="md">
              Branch Roadmaps
            </Button>
          </div>
        </div>

        {/* 4 Quick Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <StatCard
            title="Daily Practice Streak"
            value={`${stats.learningStreakDays} Days`}
            subtitle="Top 5% of active coders"
            icon={Flame}
            color="amber"
          />
          <StatCard
            title="Problems Solved"
            value={`${stats.problemsSolved}`}
            subtitle="14 Easy · 16 Med · 4 Hard"
            icon={Code2}
            color="cyan"
          />
          <StatCard
            title="Active Roadmaps"
            value="4 Tracks"
            subtitle="CSE, ECE, GATE & Math"
            icon={CheckCircle}
            color="blue"
          />
          <StatCard
            title="Avg Assessment Score"
            value={stats.averageQuizScore}
            subtitle="Based on 8 MCQ evaluations"
            icon={Award}
            color="green"
          />
        </div>

        {/* Mid Row: Radar Chart + Activity Feed */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.75rem', marginBottom: '2.5rem' }}>
          <SkillRadarChart skills={stats.skillRadar} />
          <ActivityTimeline activities={stats.recentActivity} />
        </div>

        {/* Active Branch Tracks Progress */}
        <div className="card-theme" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>Recommended Engineering Tracks</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Pick up right where you left off</p>
            </div>
            <Link to="/branches" className="btn btn-outline-dark btn-sm">
              All Branch Roadmaps
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {[
              { id: 'cse', title: 'CSE Core: Data Structures & OS', category: 'CSE Track', progress: 68, last: '2 hours ago' },
              { id: 'gate', title: 'GATE CSE 2026: Concurrency & TOC', category: 'GATE Prep', progress: 42, last: 'Yesterday' },
              { id: 'ece', title: 'Digital Electronics & Verilog HDL', category: 'ECE Track', progress: 25, last: '3 days ago' }
            ].map((trk) => (
              <div
                key={trk.id}
                style={{
                  background: 'var(--bg-card-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 12,
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <Badge variant="blue">{trk.category}</Badge>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{trk.last}</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {trk.title}
                  </h3>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Track Completion</span>
                    <span style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>{trk.progress}%</span>
                  </div>
                  <div style={{ width: '100%', height: 6, background: 'var(--border-color)', borderRadius: 999, overflow: 'hidden', marginBottom: '1rem' }}>
                    <div style={{ width: `${trk.progress}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB, #06B6D4)' }} />
                  </div>
                  <Button to={`/branches/${trk.id === 'gate' ? 'cse' : trk.id}`} variant="primary" size="sm" style={{ width: '100%' }}>
                    Resume Track
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
