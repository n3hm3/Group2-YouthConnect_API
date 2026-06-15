import { BriefcaseBusiness, Factory, LogOut, ShieldCheck } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function Shell() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <aside className="rail">
        <div className="brand">
          <div className="brand-mark">
            <Factory size={24} />
          </div>
          <div>
            <strong>YouthConnect</strong>
            <span>Employment Grid</span>
          </div>
        </div>

        <nav>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/jobs">Vacancies</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>

        <div className="rail-footer">
          {user ? (
            <>
              <div className="user-chip">
                <ShieldCheck size={16} />
                <span>{user.username}</span>
                <small>{user.role}</small>
              </div>
              <button className="ghost-button" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <div className="system-chip">
              <BriefcaseBusiness size={16} />
              SDG 8 aligned
            </div>
          )}
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
