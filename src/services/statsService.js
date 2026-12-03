import { statsData } from '../data/statsData';
import { coursesData } from '../data/coursesData';
import { problemsData } from '../data/problemsData';

export const statsService = {
  getPlatformStats() {
    return statsData.heroStats;
  },

  async getStudentDashboardStats(user) {
    return new Promise((resolve) => {
      const solvedIds = JSON.parse(localStorage.getItem('nextgen_solved_problems') || '["two-sum", "valid-parentheses"]');
      const enrolledIds = JSON.parse(localStorage.getItem('nextgen_enrolled_courses') || '["cse-dsa-mastery", "prog-modern-python", "gate-cse-comprehensive"]');
      const quizHistory = JSON.parse(localStorage.getItem('nextgen_quiz_history') || '[]');

      const enrolledCourses = coursesData.filter((c) => enrolledIds.includes(c.id));
      const avgQuizScore = quizHistory.length > 0
        ? Math.round(quizHistory.reduce((acc, q) => acc + q.percentage, 0) / quizHistory.length)
        : 86;

      const stats = {
        coursesEnrolled: enrolledCourses.length,
        coursesCompleted: 1,
        problemsSolved: solvedIds.length + 12,
        totalAvailableProblems: problemsData.length + 140,
        averageQuizScore: `${avgQuizScore}%`,
        learningStreakDays: user?.streakDays || 7,
        enrolledCourses: enrolledCourses.map((c, i) => ({
          ...c,
          progressPercent: [68, 35, 12, 50][i % 4] || 45,
          lastAccessed: ['2 hours ago', 'Yesterday', '3 days ago'][i % 3] || 'Recently'
        })),
        recentActivity: [
          {
            id: 'act-1',
            type: 'code',
            title: 'Solved "Two Sum" in Python (O(n) time)',
            time: '2 hours ago',
            tag: 'Accepted'
          },
          {
            id: 'act-2',
            type: 'quiz',
            title: 'Completed Operating Systems Concurrency Quiz',
            time: 'Yesterday',
            tag: 'Score: 92%'
          },
          {
            id: 'act-3',
            type: 'course',
            title: 'Watched Module 3: Binary Search Trees',
            time: '2 days ago',
            tag: 'Course Progress'
          }
        ],
        skillRadar: [
          { subject: 'Data Structures', score: 85, fullMark: 100 },
          { subject: 'Algorithms', score: 78, fullMark: 100 },
          { subject: 'System Design', score: 62, fullMark: 100 },
          { subject: 'Core CS (OS/DBMS)', score: 90, fullMark: 100 },
          { subject: 'GATE Aptitude', score: 84, fullMark: 100 },
          { subject: 'Hardware/ECE', score: 70, fullMark: 100 }
        ]
      };

      setTimeout(() => resolve(stats), 80);
    });
  }
};
