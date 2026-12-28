import { NavLink, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isFormPage = location.pathname === "/add" || location.pathname.startsWith("/edit/");

  return (
    <aside className="app-sidebar">
      <NavLink to="/" className="brand" aria-label="Helio home">
        <span className="brand-mark">H</span>
        <span>Helio</span>
      </NavLink>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
          <span className="nav-icon">U</span>
          <span>Users</span>
        </NavLink>
        <NavLink to="/add" className={({ isActive }) => `nav-item ${isActive || isFormPage ? "active" : ""}`}>
          <span className="nav-icon">+</span>
          <span>Add user</span>
        </NavLink>
      </nav>

      <div className="sidebar-profile">
        <span className="profile-avatar">A</span>
        <div>
          <strong>Admin</strong>
          <small>Workspace</small>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
