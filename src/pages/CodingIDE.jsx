import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Play,
  Send,
  ArrowLeft
} from 'lucide-react';
import { practiceService } from '../services/practiceService';
import { CodeEditor } from '../components/practice/CodeEditor';
import { OutputConsole } from '../components/practice/OutputConsole';
import { Badge, Loader, Modal } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';

export function CodingIDE() {
  const { problemId = 'two-sum' } = useParams();
  const { showToast } = useAuth();

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('python');
  const [htmlPreview, setHtmlPreview] = useState(false);
  const [code, setCode] = useState('');
  const [activeConsoleTab, setActiveConsoleTab] = useState('testcases');
  const [customInput, setCustomInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function loadProblem() {
      setLoading(true);
      const data = await practiceService.getProblemById(problemId);
      if (data) {
        setProblem(data);
        const initialLanguage = data.starterCode[language] ? language : (data.starterCode.html ? 'html' : Object.keys(data.starterCode)[0]);
        setLanguage(initialLanguage);
        setCode(data.starterCode[initialLanguage] || '');
      }
      setLoading(false);
    }
    loadProblem();
  }, [problemId]);

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    if (problem && problem.starterCode[newLang]) {
      setCode(problem.starterCode[newLang]);
    }
    setHtmlPreview(false);
  };

  const handleResetCode = () => {
    if (problem && problem.starterCode[language]) {
      setCode(problem.starterCode[language]);
      showToast('Reset code to starter template', 'info');
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setActiveConsoleTab('output');
    const res = await practiceService.runCodeSimulation(problem.id, language, code, customInput);
    setExecutionResult(res);
    setHtmlPreview(language === 'html');
    setIsRunning(false);
    if (res.passed) {
      showToast('Sample testcases passed!', 'success');
    } else {
      showToast('Execution error or test case failed', 'error');
    }
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    const res = await practiceService.submitSolution(problem.id, language, code);
    setSubmitResult(res);
    setIsRunning(false);
    setModalOpen(true);

    if (res.passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      showToast('Problem solved successfully! Accepted.', 'success');
    }
  };

  if (loading) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader text="Loading Coding Workspace..." />
      </div>
    );
  }

  if (!problem) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <h2>Problem Not Found</h2>
        <Button to="/practice" variant="primary" style={{ marginTop: '1rem' }}>
          Back to Problem Catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="ide-container">
      {/* Top Workspace Bar */}
      <div className="ide-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/practice" className="btn btn-ghost-dark btn-sm" style={{ padding: '0.35rem 0.6rem' }}>
            <ArrowLeft size={16} />
            <span>Problem Catalog</span>
          </Link>
          <span style={{ color: 'var(--border-color)' }}>|</span>
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {problem.title}
          </span>
          <Badge variant={problem.difficulty === 'Easy' ? 'green' : problem.difficulty === 'Medium' ? 'amber' : 'purple'}>
            {problem.difficulty}
          </Badge>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Button
            variant="outline-dark"
            size="sm"
            icon={Play}
            iconPosition="left"
            onClick={handleRunCode}
            loading={isRunning}
          >
            Run Code
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={Send}
            iconPosition="left"
            onClick={handleSubmit}
            loading={isRunning}
          >
            Submit Solution
          </Button>
        </div>
      </div>

      {/* Main Split Pane */}
      <div className="ide-main-split">
        {/* Left: Problem Statement Panel (Clean white / legible reading area) */}
        <div className="ide-problem-panel">
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              {problem.title}
            </h2>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {problem.tags.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.75rem',
                    padding: '2px 8px',
                    borderRadius: 4,
                    background: 'var(--bg-card-subtle)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  #{t}
                </span>
              ))}
            </div>
            <div
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                whiteSpace: 'pre-line'
              }}
            >
              {problem.description}
            </div>
          </div>

          {/* Examples */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Example Walkthroughs
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {problem.examples.map((ex, idx) => (
                <div key={idx} className="ide-example-box">
                  <div style={{ color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>Example {idx + 1}:</div>
                  <div style={{ color: 'var(--text-primary)', margin: '4px 0' }}><strong>Input:</strong> {ex.input}</div>
                  <div style={{ color: '#059669', margin: '4px 0', fontWeight: 600 }}><strong>Output:</strong> {ex.output}</div>
                  {ex.explanation && (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', marginTop: 6, borderTop: '1px dashed var(--border-color)', paddingTop: 4 }}>
                      <strong>Explanation:</strong> {ex.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Constraints */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Constraints & Edge Cases
            </h4>
            <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {problem.constraints.map((c, idx) => (
                <li key={idx} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-family-mono)' }}>
                  • {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Code Editor + Console Pane */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          <CodeEditor
            language={language}
            onLanguageChange={handleLanguageChange}
            code={code}
            onChange={setCode}
            onReset={handleResetCode}
          />

          <OutputConsole
            activeTab={activeConsoleTab}
            onTabChange={setActiveConsoleTab}
            isRunning={isRunning}
            executionResult={executionResult}
            customInput={customInput}
            onCustomInputChange={setCustomInput}
            testCases={problem.testCases}
            htmlPreview={htmlPreview ? code : ''}
          />
        </div>
      </div>

      {/* Submission Success Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Submission Result: Accepted!"
        subtitle={`${problem.title} — All 45 Testcases Passed`}
      >
        {submitResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#10B981', marginBottom: 4 }}>
                Accepted (100% Score)
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Your solution successfully passed all hidden edge cases and execution time limits.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div className="card-theme" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Runtime Performance</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary-blue)', margin: '4px 0' }}>
                  {submitResult.runtime}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#10B981' }}>Beats {submitResult.runtimePercentile} of submissions</div>
              </div>
              <div className="card-theme" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Memory Usage</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#2563EB', margin: '4px 0' }}>
                  {submitResult.memory}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#10B981' }}>Beats {submitResult.memoryPercentile} of submissions</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <Button variant="outline-dark" size="md" onClick={() => setModalOpen(false)}>
                Stay in Editor
              </Button>
              <Button to="/practice" variant="primary" size="md">
                Next Problem
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
