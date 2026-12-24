import { useState } from 'react';
import AuthCard from './AuthCard';
import CreateAccountForm from './CreateAccountForm';
import SignInForm from './SignInForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import { useAuth } from '../../context/AuthContext';
import './AuthScreen.css';
import './forms.css';

const AuthScreen = ({ onClose, onAuthenticated }) => {
  const { setIntendedPath } = useAuth();
  const [mode, setMode] = useState('create'); // 'create' | 'signin' | 'forgot'

  const handleSuccess = () => {
    setIntendedPath(null);
    onAuthenticated?.();
  };

  return (
    <AuthCard
      title={mode === 'create' ? 'Create Account' : mode === 'signin' ? 'Sign In' : 'Reset Password'}
      subtitle="Frontend-only demo — no real credentials are stored securely."
      onClose={onClose}
    >
      {mode === 'create' && (
        <CreateAccountForm
          onSwitchToSignIn={() => setMode('signin')}
          onSuccess={handleSuccess}
        />
      )}
      {mode === 'signin' && (
        <SignInForm
          onSwitchToCreate={() => setMode('create')}
          onForgot={() => setMode('forgot')}
          onSuccess={handleSuccess}
        />
      )}
      {mode === 'forgot' && <ForgotPasswordForm onBack={() => setMode('signin')} />}
    </AuthCard>
  );
};

export default AuthScreen;