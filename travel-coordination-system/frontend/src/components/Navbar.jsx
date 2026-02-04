import React from "react";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="nav-title">Travel Coordination System</div>
      </div>

      <div className="nav-right">
        {user && (
          <div className="sidebar-user">
            <div className="avatar">
              {(user.name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="user-meta">
              <div className="user-name">{user.name}</div>
              <div className="user-role">{user.role}</div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
/* 



 {user && (
        <div className="sidebar-user">
          <div className="avatar">{(user.name || "U").slice(0, 1).toUpperCase()}</div>
          <div className="user-meta">
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role}</div>
          </div>
        </div>
      )}





*/
