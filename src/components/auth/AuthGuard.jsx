import { useAuth } from '../../context/AuthContext';
import AuthScreen from './AuthScreen';

const AuthGuard = ({ children, onClose }) => {
  const { session, intendedPath, setIntendedPath } = useAuth();

  if (!session) {
    return (
      <AuthScreen
        onClose={onClose}
        onAuthenticated={() => {
          if (intendedPath) {
            // Demo: scroll to intended section after login
            document.querySelector(intendedPath)?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />
    );
  }

  return children;
};

export default AuthGuard;