import React from 'react';

export class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('NextGen Academy runtime error:', error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#0b1020', color: '#fff' }}>
        <div style={{ maxWidth: 760, width: '100%', padding: 28, borderRadius: 18, background: '#151c2f', border: '1px solid #334155' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.12em', color: '#67e8f9' }}>NEXTGEN LEARNING</div>
          <h1 style={{ margin: '8px 0' }}>Something went wrong</h1>
          <p style={{ color: '#cbd5e1', lineHeight: 1.6 }}>The page hit a runtime error. The app stayed visible so the error can be diagnosed instead of showing a blank screen.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflow: 'auto', padding: 14, borderRadius: 10, background: '#0b1220', color: '#fda4af', fontSize: 12 }}>{String(this.state.error?.message || this.state.error)}</pre>
          <button type="button" onClick={() => window.location.reload()} style={{ marginTop: 12, padding: '10px 16px', border: 0, borderRadius: 9, cursor: 'pointer' }}>Reload NextGen</button>
        </div>
      </div>
    );
  }
}
