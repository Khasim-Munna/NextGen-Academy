import React from 'react';
import { Clock, Award, HelpCircle, CheckCircle } from 'lucide-react';
import { Badge, Modal } from '../common/CommonUI';
import { Button } from '../common/Button';

export function QuizCard({ quiz }) {
  return (
    <div className="card-theme" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <Badge variant="blue">{quiz.subject}</Badge>
          <Badge variant="cyan">{quiz.difficulty}</Badge>
        </div>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
          {quiz.title}
        </h3>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          {quiz.description}
        </p>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <HelpCircle size={14} />
            <span>{quiz.totalQuestions} Questions</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Clock size={14} />
            <span>{quiz.durationMinutes} Mins</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Award size={14} />
            <span>+{quiz.marksPerQuestion} / -{quiz.negativeMark}</span>
          </div>
        </div>

        <Button to={`/practice/quiz/${quiz.id}`} variant="primary" size="sm" style={{ width: '100%' }}>
          Start Challenge
        </Button>
      </div>
    </div>
  );
}

export function QuizQuestion({ question, selectedOption, onSelectOption }) {
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="quiz-question-card">
      <h3 className="quiz-question-title">{question.question}</h3>
      <div className="quiz-options-list">
        {question.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          return (
            <button
              key={idx}
              className={`quiz-option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectOption(idx)}
            >
              <div className="quiz-option-letter">{letters[idx]}</div>
              <span style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function QuestionPalette({ total, answers = {}, flags = {}, currentIdx = 0, onSelect, questionsCount, userAnswers, flaggedQuestions, currentIndex, onSelectQuestion }) {
  const tot = total || questionsCount || 0;
  const ans = answers || userAnswers || {};
  const flg = flags || flaggedQuestions || {};
  const curr = currentIdx !== undefined ? currentIdx : (currentIndex !== undefined ? currentIndex : 0);
  const handler = onSelect || onSelectQuestion;

  return (
    <div className="card-theme" style={{ padding: '1.5rem' }}>
      <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
        Question Navigator
      </h4>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: 'var(--primary-blue)' }} />
          <span>Answered</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, border: '1px solid #F59E0B', color: '#F59E0B' }} />
          <span>Flagged</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: 'var(--bg-card-subtle)', border: '1px solid var(--border-color)' }} />
          <span>Unvisited</span>
        </div>
      </div>

      <div className="quiz-palette-grid">
        {[...Array(tot)].map((_, idx) => {
          const isAnswered = ans[idx] !== undefined;
          const isFlagged = flg[idx];
          const isCurrent = curr === idx;

          let className = 'palette-item';
          if (isCurrent) className += ' current';
          if (isAnswered) className += ' answered';
          else if (isFlagged) className += ' flagged';

          return (
            <button
              key={idx}
              className={className}
              onClick={() => handler && handler(idx)}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function QuizScorecardModal({ isOpen, onClose, result, quiz, report }) {
  const currentResult = result || report;
  if (!currentResult || !quiz) return null;

  const scoreDisplay = currentResult.score !== undefined ? currentResult.score : currentResult.totalScore;
  const totalDisplay = currentResult.totalMarks !== undefined ? currentResult.totalMarks : currentResult.maxPossibleMarks;
  const percentageDisplay = currentResult.percentage !== undefined ? currentResult.percentage : currentResult.percentageAccuracy;
  const uAnswers = currentResult.userAnswers || {};

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="MCQ Assessment Evaluation"
      subtitle={`${quiz.title} — Official Scorecard`}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Score Banner */}
        <div
          style={{
            background: percentageDisplay >= 60 ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            border: `1px solid ${percentageDisplay >= 60 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
            borderRadius: 'var(--radius-lg)',
            padding: '1.75rem',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Final Normalized Score
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 900, color: percentageDisplay >= 60 ? '#059669' : '#DC2626', margin: '4px 0' }}>
            {scoreDisplay} / {totalDisplay}
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Accuracy: {percentageDisplay}% · Status: {percentageDisplay >= 60 ? 'Qualified / High Percentile' : 'Needs Topic Revision'}
          </div>
        </div>

        {/* Breakdown Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <div className="card-theme" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Correct</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669' }}>
              {currentResult.correctCount}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>+{currentResult.correctCount * quiz.marksPerQuestion} Marks</div>
          </div>

          <div className="card-theme" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Incorrect</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#DC2626' }}>
              {currentResult.incorrectCount}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>-{(currentResult.incorrectCount * quiz.negativeMark).toFixed(2)} Marks</div>
          </div>

          <div className="card-theme" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unattempted</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-muted)' }}>
              {currentResult.unansweredCount}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>0 Marks</div>
          </div>
        </div>

        {/* Detailed Solutions */}
        <div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
            Solutions & Rationale
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: 240, overflowY: 'auto', paddingRight: '0.5rem' }}>
            {quiz.questions.map((q, idx) => {
              const userAns = uAnswers[idx];
              const isCorrect = userAns === q.correctAnswer;
              const isUnanswered = userAns === undefined;

              return (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-card-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 8,
                    padding: '0.85rem 1rem',
                    fontSize: '0.85rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Q{idx + 1}. {q.question}</span>
                    <span style={{ fontWeight: 700, color: isCorrect ? '#059669' : isUnanswered ? 'var(--text-muted)' : '#DC2626' }}>
                      {isCorrect ? '✓ Correct' : isUnanswered ? '○ Skipped' : '✗ Incorrect'}
                    </span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                    <strong>Correct Answer:</strong> Option {['A', 'B', 'C', 'D'][q.correctAnswer]} ({q.options[q.correctAnswer]})
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 2 }}>
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <Button variant="outline-dark" size="md" onClick={onClose}>
            Review Paper
          </Button>
          <Button to="/practice" variant="primary" size="md">
            Return to Arena Hub
          </Button>
        </div>
      </div>
    </Modal>
  );
}

// Aliases for compatibility
export const QuizNavGrid = QuestionPalette;
export const ScoreCardModal = QuizScorecardModal;
