import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar animate-fade-in">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="nav-brand text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          AntiBlog.
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <span className="nav-link" style={{ color: 'var(--text-main)' }}>Hi, {user.username}</span>
              <Link to="/create" className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>New Post</Link>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Log In</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
