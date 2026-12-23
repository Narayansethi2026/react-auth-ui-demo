export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateName = (name) => name.trim().length >= 2;

export const validateCreateForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!validateName(name)) errors.name = 'Name must be at least 2 characters.';
  if (!validateEmail(email)) errors.email = 'Enter a valid email address.';
  if (!password || password.length < 8)
    errors.password = 'Password must be at least 8 characters.';
  if (password !== confirmPassword)
    errors.confirmPassword = 'Passwords do not match.';
  return errors;
};

export const validateSignInForm = ({ email, password }) => {
  const errors = {};
  if (!validateEmail(email)) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
};