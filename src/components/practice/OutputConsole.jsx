import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

export function OutputConsole({
  activeTab,
  onTabChange,
  isRunning,
  executionResult,
  customInput,
  onCustomInputChange,
  testCases = [],
  htmlPreview = ''
}) {
  const [selectedTestCaseIndex, setSelectedTestCaseIndex] = useState(0);

  return (
    <div className="ide-bottom-console">
      {/* Console Tab Bar */}
      <div className="ide-console-tabs">
        <button
          className={`ide-console-tab ${activeTab === 'testcases' ? 'active' : ''}`}
          onClick={() => onTabChange('testcases')}
        >
          Sample Testcases
        </button>
        <button
          className={`ide-console-tab ${activeTab === 'custom' ? 'active' : ''}`}
          onClick={() => onTabChange('custom')}
        >
          Custom Input
        </button>
        <button
          className={`ide-console-tab ${activeTab === 'output' ? 'active' : ''}`}
          onClick={() => onTabChange('output')}
        >
          Execution Output
          {executionResult && (
            <span
              style={{
                marginLeft: 6,
                width: 8,
                height: 8,
                borderRadius: '50%',
                display: 'inline-block',
                background: executionResult.passed ? '#10B981' : '#EF4444'
              }}
            />
          )}
        </button>
      </div>

      {/* Console Content */}
      <div className="ide-console-body">
        {isRunning ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-cyan)' }}>
            <span
              className="animate-spin"
              style={{
                width: 16,
                height: 16,
                border: '2px solid rgba(6,182,212,0.3)',
                borderTopColor: 'var(--accent-cyan)',
                borderRadius: '50%'
              }}
            />
            <span>Executing code against test runner environment...</span>
          </div>
        ) : activeTab === 'testcases' ? (
          <div>
            {/* Test Case Selectors */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              {testCases.map((tc, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTestCaseIndex(idx)}
                  style={{
                    padding: '0.3rem 0.75rem',
                    borderRadius: 6,
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: selectedTestCaseIndex === idx ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.05)',
                    color: selectedTestCaseIndex === idx ? 'var(--accent-cyan-light)' : 'var(--text-dark-secondary)',
                    border: selectedTestCaseIndex === idx ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.08)'
                  }}
                >
                  Case {idx + 1}
                </button>
              ))}
            </div>

            {testCases[selectedTestCaseIndex] && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dark-muted)', marginBottom: 4 }}>Input:</div>
                  <div style={{ background: '#050811', padding: '0.5rem 0.75rem', borderRadius: 6, color: '#E2E8F0' }}>
                    {testCases[selectedTestCaseIndex].input}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dark-muted)', marginBottom: 4 }}>Expected Output:</div>
                  <div style={{ background: '#050811', padding: '0.5rem 0.75rem', borderRadius: 6, color: '#34D399' }}>
                    {testCases[selectedTestCaseIndex].expected}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'custom' ? (
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dark-muted)', marginBottom: 6 }}>
              Provide standard input (stdin):
            </div>
            <textarea
              value={customInput}
              onChange={(e) => onCustomInputChange(e.target.value)}
              placeholder="e.g. 4&#10;2 7 11 15&#10;9"
              style={{
                width: '100%',
                height: 120,
                background: '#050811',
                border: '1px solid var(--border-dark)',
                borderRadius: 6,
                padding: '0.75rem',
                color: '#E2E8F0',
                fontFamily: 'var(--font-family-mono)',
                fontSize: '0.85rem',
                resize: 'none'
              }}
            />
          </div>
        ) : (
          <div>
            {htmlPreview ? (
              <div>
                <div style={{ color: 'var(--text-dark-secondary)', fontSize: '.78rem', marginBottom: '.6rem' }}>Live HTML preview</div>
                <iframe title="Live HTML output" srcDoc={htmlPreview} sandbox="allow-scripts" style={{ width: '100%', height: 170, border: '1px solid var(--border-dark)', borderRadius: 8, background: '#fff' }} />
              </div>
            ) : executionResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {executionResult.passed ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#10B981', fontWeight: 700 }}>
                      <CheckCircle size={18} />
                      <span>{executionResult.status}</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#EF4444', fontWeight: 700 }}>
                      <XCircle size={18} />
                      <span>{executionResult.status}</span>
                    </div>
                  )}
                  <span style={{ color: 'var(--text-dark-muted)', fontSize: '0.8rem' }}>
                    Runtime: {executionResult.runtime} | Memory: {executionResult.memory}
                  </span>
                </div>

                <div style={{ background: '#050811', padding: '0.75rem 1rem', borderRadius: 6, color: '#E2E8F0' }}>
                  {executionResult.message}
                </div>
              </div>
            ) : (
              <div style={{ color: 'var(--text-dark-muted)', fontStyle: 'italic' }}>
                Run your code to see compilation and runtime outputs here.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
