import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/navigation/Footer';
import { Toast } from '../components/common/CommonUI';
import { useAuth } from '../hooks/useAuth';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function MainLayout() {
  const { toastMessage } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
      <Toast toast={toastMessage} />
    </div>
  );
}

export function AuthLayout() {
  const { toastMessage } = useAuth();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-deep-navy)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <ScrollToTop />
      <div className="glow-ambient-cyan" style={{ top: '-10%', right: '-10%' }} />
      <div className="glow-ambient-blue" style={{ bottom: '-10%', left: '-10%' }} />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.5rem', zIndex: 2 }}>
        <Outlet />
      </main>
      <Toast toast={toastMessage} />
    </div>
  );
}

export function LearningLayout() {
  const { toastMessage } = useAuth();

  return (
    <div className="nextgen-learning-layout">
      <ScrollToTop />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Outlet />
      </main>
      <Toast toast={toastMessage} />
    </div>
  );
}

export function PracticeLayout() {
  const { toastMessage } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-deep-navy)' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
      <Toast toast={toastMessage} />
    </div>
  );
}
