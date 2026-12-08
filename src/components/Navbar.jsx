import { NavLink } from "react-router-dom";
import "../css/Navbar.css";

export default function Navbar({ unread = 0 }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">jobify<span>.</span></NavLink>
        <nav className="nav-links">
          <NavLink to="/jobs">Find jobs</NavLink>
          <NavLink to="/services">Find services</NavLink>
          <NavLink to="/saved">Saved</NavLink>
          <NavLink to="/notifications" aria-label={`Notifications, ${unread} unread`}>
            Alerts{unread > 0 && <span className="nav-badge">{unread}</span>}
          </NavLink>
          <NavLink to="/post">Post</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile" className="profile-link">Profile</NavLink>
        </nav>
      </div>
    </header>
  );
}