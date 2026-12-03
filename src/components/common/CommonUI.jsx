import React from 'react';
export { Button } from './Button';

export function Badge({ children, variant = 'blue', icon: Icon, className = '' }) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {Icon && <Icon size={12} />}
      <span>{children}</span>
    </span>
  );
}

export function Card({ children, theme = 'dark', className = '', hoverEffect = true, ...props }) {
  const baseClass = theme === 'dark' ? 'card-dark' : 'card-white';
  return (
    <div className={`${baseClass} ${hoverEffect ? 'hover-lift' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = '650px' }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✕
        </button>
        {title && (
          <div style={{ marginBottom: '1.5rem', paddingRight: '2rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-dark-primary)' }}>
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-secondary)', marginTop: '0.25rem' }}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function Tabs({ tabs, activeTab, onChange, theme = 'dark', className = '' }) {
  return (
    <div className={`${theme === 'dark' ? 'tabs-nav' : 'tabs-nav tabs-nav-light'} ${className}`} role="tablist">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            className={`tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.icon && <tab.icon size={15} style={{ marginRight: 6, verticalAlign: -2 }} />}
            {tab.label}
            {tab.badge !== undefined && (
              <span style={{ marginLeft: 6, fontSize: '0.75rem', opacity: 0.85, padding: '1px 6px', background: 'rgba(255,255,255,0.15)', borderRadius: 10 }}>
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Breadcrumbs({ items, className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-dark-muted)', marginBottom: '1.25rem' }}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span style={{ opacity: 0.4 }}>/</span>}
          {item.to ? (
            <a href={item.to} style={{ color: 'var(--text-dark-secondary)', transition: 'color 0.15s' }}>
              {item.label}
            </a>
          ) : (
            <span style={{ color: 'var(--accent-cyan-light)', fontWeight: 600 }}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function Loader({ text = 'Loading NextGen Content...', size = 'md' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3.5rem 1rem', gap: '1rem' }}>
      <div
        style={{
          width: size === 'sm' ? 24 : size === 'lg' ? 48 : 36,
          height: size === 'sm' ? 24 : size === 'lg' ? 48 : 36,
          border: '3px solid rgba(6, 182, 212, 0.15)',
          borderTopColor: 'var(--accent-cyan)',
          borderRadius: '50%',
          animation: 'radarRotate 0.8s linear infinite'
        }}
      />
      {text && <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-secondary)' }}>{text}</p>}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, actionText, onAction, actionTo }) {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1.5rem', background: 'var(--bg-navy-surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-dark)', maxWidth: 600, margin: '2rem auto' }}>
      {Icon && (
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
          <Icon size={28} />
        </div>
      )}
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-dark-primary)', marginBottom: '0.5rem' }}>
        {title || 'No results found'}
      </h3>
      <p style={{ fontSize: '0.925rem', color: 'var(--text-dark-secondary)', marginBottom: '1.5rem', maxWidth: 420, margin: '0 auto 1.5rem auto' }}>
        {description || 'Try modifying your search keywords or switching filters.'}
      </p>
      {actionText && (actionTo ? (
        <a href={actionTo} className="btn btn-primary btn-sm">
          {actionText}
        </a>
      ) : (
        <button onClick={onAction} className="btn btn-primary btn-sm">
          {actionText}
        </button>
      ))}
    </div>
  );
}

export function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="toast-container">
      <div className={`toast toast-${toast.type || 'info'}`}>
        <span style={{ fontSize: '1.1rem' }}>
          {toast.type === 'success' ? '✓' : toast.type === 'error' ? '⚠' : 'ℹ'}
        </span>
        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
      </div>
    </div>
  );
}
