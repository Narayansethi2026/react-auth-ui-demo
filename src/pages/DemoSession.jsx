import { useAuth } from '../context/AuthContext';

const DemoSession = () => {
  const { session, logout } = useAuth();

  return (
    <div className="demo-session">
      <div className="demo-card">
        <div className="auth-badge">DEMO SESSION ACTIVE</div>
        <h2>Welcome, {session?.name} 👋</h2>
        <p className="demo-email">{session?.email}</p>
        <div className="demo-note">
          🔐 This is a <strong>frontend mock session</strong> stored in localStorage.
          It is not secure and should never be used in production.
        </div>
        <button className="btn-auth" onClick={logout}>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default DemoSession;