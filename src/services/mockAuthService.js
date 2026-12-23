/**
 * MOCK AUTH SERVICE — FRONTEND DEMO ONLY
 * --------------------------------------
 * - Uses localStorage in plain text. NEVER store real credentials here.
 * - Simulates network latency, offline errors, and rate limiting.
 * - .gitignore only hides env/local files from Git — it does NOT
 *   protect data exposed in the browser.
 */

const USERS_KEY = 'hud_demo_users_v1';
const SESSION_KEY = 'hud_demo_session_v1';
const RATE_KEY = 'hud_demo_rate_v1';

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const mockAuthService = {
  isOnline: () => navigator.onLine,

  async createAccount({ name, email, password }) {
    await wait(700);
    if (!navigator.onLine) throw new Error('OFFLINE');

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('ACCOUNT_EXISTS');
    }

    const user = { name, email: email.toLowerCase(), password };
    users.push(user);
    saveUsers(users);

    const session = { name: user.name, email: user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async signIn({ email, password }) {
    await wait(700);
    if (!navigator.onLine) throw new Error('OFFLINE');

    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) throw new Error('INVALID_CREDENTIALS');

    const session = { name: user.name, email: user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async requestReset(email) {
    await wait(600);
    if (!navigator.onLine) throw new Error('OFFLINE');
    return true; // Always succeed in demo (no email enumeration)
  },

  getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  },

  signOut() {
    localStorage.removeItem(SESSION_KEY);
  },

  // Rate-limit helpers (demo)
  getRateLimit() {
    try {
      const data = JSON.parse(localStorage.getItem(RATE_KEY) || '{}');
      if (data.lockedUntil && Date.now() < data.lockedUntil) {
        return { locked: true, secondsLeft: Math.ceil((data.lockedUntil - Date.now()) / 1000) };
      }
      return { locked: false, secondsLeft: 0 };
    } catch {
      return { locked: false, secondsLeft: 0 };
    }
  },

  registerFailedAttempt() {
    try {
      const data = JSON.parse(localStorage.getItem(RATE_KEY) || '{}');
      const attempts = (data.attempts || 0) + 1;
      if (attempts >= 5) {
        localStorage.setItem(
          RATE_KEY,
          JSON.stringify({ attempts: 0, lockedUntil: Date.now() + 30_000 })
        );
      } else {
        localStorage.setItem(RATE_KEY, JSON.stringify({ attempts }));
      }
    } catch {}
  },

  clearRateLimit() {
    localStorage.removeItem(RATE_KEY);
  },
};