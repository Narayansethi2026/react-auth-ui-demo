import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AuthScreen from './components/auth/AuthScreen';
import DemoSession from './pages/DemoSession';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';

const AppContent = () => {
  const { session, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <Navbar
        session={session}
        onLoginClick={() => setShowAuth(true)}
        onLogout={logout}
      />

      <main>
        {session ? <DemoSession /> : <Home />}
      </main>

      <Footer />

      {showAuth && !session && (
        <AuthScreen
          onClose={() => setShowAuth(false)}
          onAuthenticated={() => setShowAuth(false)}
        />
      )}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;