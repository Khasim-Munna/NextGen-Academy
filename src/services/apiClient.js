const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'API request failed');
  return body;
}

export const apiClient = {
  baseUrl: API_BASE,
  getCourses: (query = '') => request(`/courses${query ? `?${query}` : ''}`),
  getCourse: (id) => request(`/courses/${id}`),
  getFrontendQuiz: (track) => request(`/learning/quizzes/frontend/${track}`),
  getFrontendLessons: (track) => request(`/learning/frontend/lessons/${track}`),
  getFrontendProjects: (track) => request(`/learning/projects/frontend?track=${encodeURIComponent(track)}`),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  health: () => request('/health')
};
