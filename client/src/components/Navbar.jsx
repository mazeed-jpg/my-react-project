import { Link, NavLink } from 'react-router-dom';
import { Briefcase, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function Navbar() {
  const { user, logout } = useAuth();
  const home = { seeker: '/applications', employer: '/employer', admin: '/admin' }[user?.role];
  return (
    <header className="nav">
      <Link to="/" className="brand">
        <Briefcase size={20} />
        JOBIFY
      </Link>
      <nav>
        <NavLink to="/jobs">Find jobs</NavLink>
        <NavLink to="/companies">Companies</NavLink>
        {user ? (
          <>
            <NavLink to={home}>Dashboard</NavLink>
            {user.role === 'seeker' && (
              <>
                <NavLink to="/saved">Saved</NavLink>
                <NavLink to="/profile">Profile</NavLink>
              </>
            )}
            {user.role === 'employer' && <NavLink to="/employer/company">Company</NavLink>}
            <NavLink to="/notifications">Notifications</NavLink>
            <NavLink to="/settings">Settings</NavLink>
            <button className="btn ghost" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <Link className="btn" to="/register">
              Sign up
            </Link>
          </>
        )}
        <button
          className="btn ghost"
          aria-label="Toggle dark mode"
          onClick={() => document.documentElement.classList.toggle('dark')}
        >
          <Moon size={16} />
        </button>
      </nav>
    </header>
  );
}
