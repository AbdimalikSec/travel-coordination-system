import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Icon({ d }) {
  // const { user, logout } = useAuth();
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const icons = {
  home: "M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10.5Z",
  trips: "M4 7h16M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M6 7l-1 14h14l-1-14",
  dash: "M4 13h7V4H4v9Zm9 7h7V11h-7v9ZM4 20h7v-5H4v5Zm9-9h7V4h-7v7Z",
  pin: "M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z",
  user: "M16 20c0-2.2-2.7-4-6-4s-6 1.8-6 4M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
};

export default function Sidebar() {
  const { user, logout } = useAuth();

  const cls = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">TC</div>
        <div className="brand-text">
          <div className="brand-title">TravelCoord</div>
          <div className="brand-sub">Coordination Platform</div>
        </div>
      </div>
      <div className="nav-section">Main</div>
      <nav className="nav">
        <NavLink to="/" className={cls} end>
          <span className="nav-ico">
            <Icon d={icons.home} />
          </span>
          <span className="nav-text">Home</span>
        </NavLink>

        <NavLink to="/trips" className={cls}>
          <span className="nav-ico">
            <Icon d={icons.trips} />
          </span>
          <span className="nav-text">Trips</span>
        </NavLink>
      </nav>

      {user?.role === "admin" && (
        <>
          <div className="nav-section">Admin</div>
          <nav className="nav">
            <NavLink to="/admin/dashboard" className={cls}>
              <span className="nav-ico">
                <Icon d={icons.dash} />
              </span>
              <span className="nav-text">Dashboard</span>
            </NavLink>

            <NavLink to="/admin/destinations" className={cls}>
              <span className="nav-ico">
                <Icon d={icons.pin} />
              </span>
              <span className="nav-text">Destinations</span>
            </NavLink>

            <NavLink to="/admin/users" className={cls}>
              <span className="nav-ico">
                <Icon d={icons.user} />
              </span>
              <span className="nav-text">Users</span>
            </NavLink>
          </nav>
        </>
      )}

      <div className="sidebar-footer">
        {user && (
          <>
            <button className="btn ghost" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
