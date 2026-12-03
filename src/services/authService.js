const AUTH_USER_KEY = 'nextgen_auth_user';
const AUTH_TOKEN_KEY = 'nextgen_auth_token';
const ENROLLED_COURSES_KEY = 'nextgen_enrolled_courses';
const WAITLIST_KEY = 'nextgen_waitlist_entries';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function authRequest(path, payload) {
  let response;
  try {
    response = await fetch(`${API_BASE}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error('Cannot reach the NextGen backend. Start the backend server and try again.');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Authentication failed.');
  return result.data;
}

function storeSession(user, token, remember) {
  localStorage.removeItem(AUTH_USER_KEY);
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_USER_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  storage.setItem(AUTH_TOKEN_KEY, token);
}

export const authService = {
  getCurrentUser() {
    try {
      const stored = sessionStorage.getItem(AUTH_USER_KEY) || localStorage.getItem(AUTH_USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  },

  getToken() {
    return sessionStorage.getItem(AUTH_TOKEN_KEY) || localStorage.getItem(AUTH_TOKEN_KEY);
  },

  async login(email, password, remember = false) {
    if (!email?.trim() || !password) throw new Error('Email and password are required.');
    const { user, token } = await authRequest('login', { email: email.trim(), password });
    storeSession(user, token, remember);
    return user;
  },

  async signup(fullName, email, password, studentType, college = '') {
    if (!fullName?.trim() || !email?.trim() || !password) throw new Error('All required fields must be completed.');
    if (password.length < 8) throw new Error('Password must be at least 8 characters.');
    const { user, token } = await authRequest('register', {
      name: fullName.trim(), email: email.trim(), password,
      studentType: studentType || 'Engineering Student', college: college.trim()
    });
    storeSession(user, token, true);
    return user;
  },

  async logout() {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    return true;
  },

  async resetPassword() {
    throw new Error('Password recovery is not configured yet. No reset email has been sent.');
  },

  async joinWaitlist(name, email, studentType, institution) {
    const currentEntries = JSON.parse(localStorage.getItem(WAITLIST_KEY) || '[]');
    const entry = {
      id: `wt_${crypto.randomUUID()}`, name, email, studentType, institution,
      rank: 1420 + currentEntries.length + 1,
      referralCode: `NEXTGEN-${crypto.randomUUID().slice(0, 5).toUpperCase()}`,
      joinedAt: new Date().toISOString()
    };
    currentEntries.push(entry);
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(currentEntries));
    return entry;
  },

  getEnrolledCourseIds() {
    return JSON.parse(localStorage.getItem(ENROLLED_COURSES_KEY) || '[]');
  },

  enrollCourse(courseId) {
    const ids = this.getEnrolledCourseIds();
    if (!ids.includes(courseId)) {
      ids.push(courseId);
      localStorage.setItem(ENROLLED_COURSES_KEY, JSON.stringify(ids));
    }
    return ids;
  }
};
