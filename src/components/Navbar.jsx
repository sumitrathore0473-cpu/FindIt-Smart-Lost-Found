
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false);
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Find<span>It</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/matches">Smart Matches</Link>

        {token && user ? (
          <div className="profile-container">
            <button
              className="profile-icon"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open profile menu"
            >
              <span>
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </button>

            {menuOpen && (
              <div className="profile-dropdown">
                <h4>{user.name}</h4>
                <p>{user.email}</p>

                <Link to="/profile" onClick={() => setMenuOpen(false)}>
                  My Profile
                </Link>

                <Link to="/my-items" onClick={() => setMenuOpen(false)}>
                  My Reported Items
                </Link>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="register-btn">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
