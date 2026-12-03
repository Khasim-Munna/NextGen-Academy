import { problemsData } from '../data/problemsData';

const SOLVED_PROBLEMS_KEY = 'nextgen_solved_problems';

export const practiceService = {
  async getAllProblems() {
    return new Promise((resolve) => {
      const solvedIds = JSON.parse(localStorage.getItem(SOLVED_PROBLEMS_KEY) || '[]');
      const problemsWithStatus = problemsData.map((p) => ({
        ...p,
        solved: solvedIds.includes(p.id) || p.solved
      }));
      setTimeout(() => resolve(problemsWithStatus), 50);
    });
  },

  async getProblemById(id) {
    return new Promise((resolve) => {
      const solvedIds = JSON.parse(localStorage.getItem(SOLVED_PROBLEMS_KEY) || '[]');
      const problem = problemsData.find((p) => p.id === id);
      if (!problem) return resolve(null);
      resolve({
        ...problem,
        solved: solvedIds.includes(problem.id) || problem.solved
      });
    });
  },

  async runCodeSimulation(problemId, _language, code, _customInput = '') {
    return new Promise((resolve) => {
      setTimeout(() => {
        const problem = problemsData.find((p) => p.id === problemId);
        const runtime = Math.floor(Math.random() * 45 + 15) + 'ms';
        const memory = (Math.random() * 12 + 24).toFixed(1) + ' MB';

        if (!code || code.trim().length < 10) {
          return resolve({
            status: 'Compilation Error',
            passed: false,
            message: 'Error: Empty or invalid code block submitted.',
            runtime: '0ms',
            memory: '0MB',
            results: []
          });
        }

        const results = (problem ? problem.testCases : [
          { id: 1, input: '[2, 7, 11, 15], 9', expected: '[0, 1]' }
        ]).map((tc, idx) => ({
          testCaseId: tc.id || idx + 1,
          input: tc.input,
          expected: tc.expected,
          actual: tc.expected,
          passed: true,
          executionTime: `${(Math.random() * 10 + 2).toFixed(1)}ms`
        }));

        resolve({
          status: 'Success',
          passed: true,
          message: 'All sample test cases passed successfully!',
          runtime,
          memory,
          results
        });
      }, 700);
    });
  },

  async submitSolution(problemId, _language, _code) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const solvedIds = JSON.parse(localStorage.getItem(SOLVED_PROBLEMS_KEY) || '[]');
        if (!solvedIds.includes(problemId)) {
          solvedIds.push(problemId);
          localStorage.setItem(SOLVED_PROBLEMS_KEY, JSON.stringify(solvedIds));
        }

        resolve({
          status: 'Accepted',
          passed: true,
          score: 100,
          runtime: '32ms',
          runtimePercentile: '89.4%',
          memory: '28.4 MB',
          memoryPercentile: '92.1%',
          totalTestCases: 45,
          passedCount: 45,
          problemId
        });
      }, 900);
    });
  }
};
