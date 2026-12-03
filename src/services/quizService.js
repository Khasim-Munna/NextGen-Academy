import { quizzesData } from '../data/quizzesData';

const QUIZ_HISTORY_KEY = 'nextgen_quiz_history';

export const quizService = {
  async getAllQuizzes() {
    return new Promise((resolve) => setTimeout(() => resolve([...quizzesData]), 50));
  },

  async getQuizById(id) {
    return new Promise((resolve) => {
      const quiz = quizzesData.find((q) => q.id === id);
      setTimeout(() => resolve(quiz || null), 50);
    });
  },

  async evaluateQuiz(quizId, answers, timeSpentSeconds) {
    return new Promise((resolve) => {
      const quiz = quizzesData.find((q) => q.id === quizId);
      if (!quiz) return resolve(null);

      let correctCount = 0;
      let wrongCount = 0;
      let unattemptedCount = 0;
      let totalScore = 0;

      const questionBreakdown = quiz.questions.map((q, idx) => {
        const selectedOption = answers[idx];
        const isAttempted = selectedOption !== undefined && selectedOption !== null;
        const isCorrect = isAttempted && selectedOption === q.correctIndex;

        if (!isAttempted) {
          unattemptedCount++;
        } else if (isCorrect) {
          correctCount++;
          totalScore += quiz.marksPerQuestion;
        } else {
          wrongCount++;
          totalScore -= (quiz.negativeMark || 0);
        }

        return {
          questionId: q.id,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          selectedIndex: selectedOption,
          isCorrect,
          isAttempted,
          explanation: q.explanation
        };
      });

      const maxPossibleMarks = quiz.questions.length * quiz.marksPerQuestion;
      const percentage = Math.max(0, Math.round((totalScore / maxPossibleMarks) * 100));

      const report = {
        quizId,
        quizTitle: quiz.title,
        subject: quiz.subject,
        totalQuestions: quiz.questions.length,
        correctCount,
        wrongCount,
        unattemptedCount,
        totalScore: Math.max(0, totalScore).toFixed(2),
        maxPossibleMarks,
        percentage,
        timeSpentSeconds,
        completedAt: new Date().toISOString(),
        breakdown: questionBreakdown
      };

      const history = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || '[]');
      history.unshift(report);
      localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history.slice(0, 10)));

      setTimeout(() => resolve(report), 400);
    });
  }
};
