import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Campus Resource &amp; Event Hub
      </Link>

      <div className="nav-links">
        <Link to="/resources">Resources</Link>
        <Link to="/events">Events</Link>
        {user && <Link to="/bookings">Bookings</Link>}

        {user ? (
          <>
            <span className="nav-user">{user.name}</span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
