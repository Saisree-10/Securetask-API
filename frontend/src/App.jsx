import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import { getToken, getUser, clearAuth } from './api/client';

function Protected({ children, adminOnly }) {
  if (!getToken()) return <Navigate to="/login" />;
  if (adminOnly && getUser()?.role !== 'admin') return <Navigate to="/dashboard" />;
  return children;
}

export default function App() {
  const nav = useNavigate();
  const user = getUser();
  const logout = () => { clearAuth(); nav('/login'); };

  return (
    <>
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        <div style={{ marginLeft: 'auto' }} className="row">
          {user ? (
            <>
              <span>{user.email} <span className="badge">{user.role}</span></span>
              <button className="secondary" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to={getToken() ? '/dashboard' : '/login'} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/admin" element={<Protected adminOnly><Admin /></Protected>} />
        </Routes>
      </div>
    </>
  );
}
