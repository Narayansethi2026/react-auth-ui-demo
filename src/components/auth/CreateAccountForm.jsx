import { useState, useEffect, useRef } from 'react';
import PasswordMeter from './PasswordMeter';
import { validateCreateForm } from '../../utils/validators';
import { mockAuthService } from '../../services/mockAuthService';
import { useAuth } from '../../context/AuthContext';

const CreateAccountForm = ({ onSwitchToSignIn, onSuccess }) => {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [capsOn, setCapsOn] = useState(false);
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name]) {
      setErrors(validateCreateForm({ ...form, [name]: value }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateCreateForm(form));
  };

  const handleKeyUp = (e) => {
    if (e.getModifierState) setCapsOn(e.getModifierState('CapsLock'));
  };

  const isValid = Object.keys(validateCreateForm(form)).length === 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !isValid) return;
    setSubmitting(true);
    setAuthError('');
    try {
      const session = await mockAuthService.createAccount(form);
      login(session);
      onSuccess?.();
    } catch (err) {
      const map = {
        ACCOUNT_EXISTS: 'An account with this email already exists.',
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
        <label htmlFor="ca-name">Full Name</label>
        <input
          ref={firstFieldRef}
          id="ca-name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Narayan Sethi"
          aria-invalid={!!errors.name}
        />
        {touched.name && errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="ca-email">Email</label>
        <input
          id="ca-email"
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
        <label htmlFor="ca-password">Password</label>
        <div className="input-wrap">
          <input
            id="ca-password"
            name="password"
            type={showPw ? 'text' : 'password'}
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyUp={handleKeyUp}
            placeholder="Create a strong password"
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
        <PasswordMeter password={form.password} />
        {touched.password && errors.password && <p className="field-error">{errors.password}</p>}
      </div>

      <div className="field">
        <label htmlFor="ca-confirm">Confirm Password</label>
        <input
          id="ca-confirm"
          name="confirmPassword"
          type={showPw ? 'text' : 'password'}
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyUp={handleKeyUp}
          placeholder="Re-enter password"
          aria-invalid={!!errors.confirmPassword}
        />
        {touched.confirmPassword && errors.confirmPassword && (
          <p className="field-error">{errors.confirmPassword}</p>
        )}
      </div>

      {authError && <div className="auth-error">{authError}</div>}

      <button type="submit" className="btn-auth" disabled={submitting || !isValid}>
        {submitting ? 'Creating account...' : 'Create Account'}
      </button>

      <p className="auth-switch">
        Already have an account?{' '}
        <button type="button" onClick={onSwitchToSignIn}>
          Sign In
        </button>
      </p>
    </form>
  );
};

export default CreateAccountForm;