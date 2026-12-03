import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { quizService } from '../services/quizService';
import { useTimer } from '../hooks/useTimer';
import { QuizQuestion, QuizNavGrid, ScoreCardModal } from '../components/quiz/QuizComponents';
import { Loader, Button } from '../components/common/CommonUI';
import { useAuth } from '../hooks/useAuth';

export function QuizArena() {
  const { quizId = 'gate-cse-os-quiz' } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scoreReport, setScoreReport] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function loadQuiz() {
      setLoading(true);
      const data = await quizService.getQuizById(quizId);
      if (data) {
        setQuiz(data);
      }
      setLoading(false);
    }
    loadQuiz();
  }, [quizId]);

  const handleSubmitQuiz = useCallback(async () => {
    if (!quiz) return;
    setIsSubmitting(true);
    const report = await quizService.evaluateQuiz(quiz.id, answers, 0);
    setScoreReport(report);
    setIsSubmitting(false);
    setModalOpen(true);
    showToast(`Quiz completed! Score: ${report.totalScore}/${report.maxPossibleMarks}`, 'success');
  }, [quiz, answers, showToast]);

  const handleTimerExpire = useCallback(() => {
    showToast('Time is up! Submitting your answers...', 'info');
    handleSubmitQuiz();
  }, [showToast, handleSubmitQuiz]);

  const timer = useTimer(quiz ? quiz.durationMinutes * 60 : 600, handleTimerExpire);

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex
    }));
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({
      ...prev,
      [currentIndex]: !prev[currentIndex]
    }));
  };

  if (loading) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader text="Loading Assessment Environment..." />
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Assessment Not Found</h2>
        <Button to="/practice" variant="primary" style={{ marginTop: '1rem' }}>
          Back to Practice Hub
        </Button>
      </div>
    );
  }

  const currentQ = quiz.questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === quiz.questions.length - 1;

  return (
    <div className="page-container" style={{ paddingBottom: '3rem' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        {/* Top Assessment Header Card */}
        <div
          className="card-theme"
          style={{
            padding: '1.25rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/practice" className="btn btn-ghost-dark btn-sm" style={{ padding: '0.35rem 0.6rem' }}>
              <ArrowLeft size={16} />
              <span>Exit Arena</span>
            </Link>
            <span style={{ color: 'var(--border-color)' }}>|</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{quiz.title}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Marking: +{quiz.marksPerQuestion} / -{quiz.negativeMark}
              </div>
            </div>
          </div>

          {/* Live Countdown Timer */}
          <div className="quiz-timer-box">
            <Clock size={18} />
            <span>{timer.formattedTime}</span>
          </div>
        </div>

        {/* 2-Column Assessment Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem', alignItems: 'start' }}>
          {/* Main Question Panel */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', padding: '0 0.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-blue)' }}>
                Question {currentIndex + 1} of {quiz.questions.length}
              </span>
              <button
                onClick={handleToggleFlag}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: flagged[currentIndex] ? '#D97706' : 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                {flagged[currentIndex] ? '★ Flagged for Review' : '☆ Flag for Review'}
              </button>
            </div>

            {/* Question Card */}
            <QuizQuestion
              question={currentQ}
              selectedOption={answers[currentIndex]}
              onSelectOption={handleSelectOption}
            />

            {/* Question Navigation Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
              <Button
                variant="outline-dark"
                size="md"
                icon={ChevronLeft}
                iconPosition="left"
                disabled={isFirst}
                onClick={() => setCurrentIndex((i) => i - 1)}
              >
                Previous
              </Button>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {!isLast ? (
                  <Button
                    variant="primary"
                    size="md"
                    icon={ChevronRight}
                    onClick={() => setCurrentIndex((i) => i + 1)}
                  >
                    Next Question
                  </Button>
                ) : (
                  <Button
                    variant="cyan"
                    size="md"
                    icon={Send}
                    loading={isSubmitting}
                    onClick={handleSubmitQuiz}
                  >
                    Submit Assessment
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Palette */}
          <div>
            <QuizNavGrid
              questionsCount={quiz.questions.length}
              userAnswers={answers}
              flaggedQuestions={flagged}
              currentIndex={currentIndex}
              onSelectQuestion={setCurrentIndex}
            />

            <Button
              variant="cyan"
              size="md"
              icon={Send}
              loading={isSubmitting}
              onClick={handleSubmitQuiz}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Finish & Evaluate
            </Button>
          </div>
        </div>
      </div>

      {/* Result Scorecard Modal */}
      <ScoreCardModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        report={scoreReport}
        quiz={quiz}
      />
    </div>
  );
}
