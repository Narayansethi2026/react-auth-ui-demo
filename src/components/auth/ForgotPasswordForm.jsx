import { useState, useEffect, useRef } from 'react';
import { validateSignInForm } from '../../utils/validators';
import { mockAuthService } from '../../services/mockAuthService';
import { useAuth } from '../../context/AuthContext';

const SignInForm = ({ onSwitchToCreate, onForgot, onSuccess }) => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [capsOn, setCapsOn] = useState(false);
  const [rateLock, setRateLock] = useState(mockAuthService.getRateLimit());
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!rateLock.locked) return;
    const timer = setInterval(() => {
      const next = mockAuthService.getRateLimit();
      setRateLock(next);
      if (!next.locked) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [rateLock.locked]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name]) setErrors(validateSignInForm({ ...form, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateSignInForm(form));
  };

  const handleKeyUp = (e) => {
    if (e.getModifierState) setCapsOn(e.getModifierState('CapsLock'));
  };

  const isValid = Object.keys(validateSignInForm(form)).length === 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !isValid || rateLock.locked) return;
    setSubmitting(true);
    setAuthError('');
    try {
      const session = await mockAuthService.signIn(form);
      login(session);
      onSuccess?.();
    } catch (err) {
      mockAuthService.registerFailedAttempt();
      const nextLock = mockAuthService.getRateLimit();
      setRateLock(nextLock);
      const map = {
        INVALID_CREDENTIALS: 'Invalid email or password.',
        OFFLINE: 'You appear to be offline. Check your connection.',
      };
      setAuthError(map[err.message] || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="si-email">Email</label>
        <input
          ref={firstFieldRef}
          id="si-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
        {touched.email && errors.email && <p className="field-error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="si-password">Password</label>
        <div className="input-wrap">
          <input
            id="si-password"
            name="password"
            type={showPw ? 'text' : 'password'}
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyUp={handleKeyUp}
            placeholder="Enter password"
            aria-invalid={!!errors.password}
          />
          <button
            type="button"
            className="pw-toggle"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
          >
            {showPw ? '🙈' : '👁️'}
          </button>
        </div>
        {capsOn && <p className="caps-warning">⚠️ Caps Lock is ON</p>}
        {touched.password && errors.password && <p className="field-error">{errors.password}</p>}
      </div>

      {authError && <div className="auth-error">{authError}</div>}

      {rateLock.locked && (
        <div className="rate-limit">
          🚫 Too many attempts. Try again in <strong>{rateLock.secondsLeft}s</strong>
        </div>
      )}

      <button
        type="submit"
        className="btn-auth"
        disabled={submitting || !isValid || rateLock.locked}
      >
        {submitting ? 'Signing in...' : 'Sign In'}
      </button>

      <div className="auth-footer-links">
        <button type="button" onClick={onForgot}>
          Forgot Password?
        </button>
        <span className="divider">•</span>
        <button type="button" onClick={onSwitchToCreate}>
          Create Account
        </button>
      </div>
    </form>
  );
};

export default SignInForm;