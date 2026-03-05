import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          <h2>Job Portal</h2>
        </Link>

        <div className="nav-links">
          <Link to="/jobs">Browse Jobs</Link>

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {user.role === 'jobseeker' && (
                <>
                  <Link to="/my-applications">My Applications</Link>
                  <Link to="/profile">Profile</Link>
                </>
              )}

              {user.role === 'employer' && (
                <>
                  <Link to="/employer/dashboard">Dashboard</Link>
                  <Link to="/employer/post-job" className="btn btn-primary">
                    Post Job
                  </Link>
                </>
              )}

              {user.role === 'admin' && (
                <Link to="/admin/dashboard">Admin Dashboard</Link>
              )}

              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
