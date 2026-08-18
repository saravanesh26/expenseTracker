import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="brand-kicker">Personal</p>
          <h1>Expense Tracker</h1>
        </div>
        <nav className="nav-links">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/expenses"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Expenses
          </NavLink>
          <Link to="/expenses/new" className="nav-link button-link">
            Add Expense
          </Link>
        </nav>
        <button
          type="button"
          className="secondary-button full-width"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>
      <main className="content-area">{children}</main>
    </div>
  );
}
