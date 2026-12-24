export const getPasswordStrength = (password = '') => {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#d4ff24'];

  return {
    checks,
    score,
    label: labels[score],
    color: colors[score],
    percent: (score / 4) * 100,
    isValid: score === 4,
  };
};