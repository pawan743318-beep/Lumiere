import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);

    const loadUser = () => {
      const storedUser =
        localStorage.getItem("user");

      if (!storedUser) {
        setUser(null);
        return;
      }

      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error(
          "Invalid stored user:",
          error
        );

        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setUser(null);
      }
    };

    loadUser();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setOpen(false);

    navigate("/");
  };

  const isAdmin =
    user && user.role === "admin";

  return (
    <header
      className={
        "navbar " +
        (location.pathname === "/"
          ? "navbar-home"
          : "")
      }
    >
      <div className="nav-inner">

        {/* =========================
            LOGO
        ========================= */}

        <Link
          to="/"
          className="brand"
          aria-label="Lumière Hotel Home"
        >
          <span className="brand-symbol">
            L
          </span>

          <span>LUMIÈRE</span>
        </Link>

        {/* =========================
            NAVIGATION
        ========================= */}

        <nav
          className={
            open
              ? "nav-links open"
              : "nav-links"
          }
        >

          <Link to="/">
            Home
          </Link>

          <Link to="/rooms">
            Rooms
          </Link>

          <Link to="/experience">
            Experience
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          {/* =========================
              ACCOUNT
          ========================= */}

          {!user ? (
            <Link
              to="/login"
              className="nav-account"
            >
              <User size={15} />
              <span>Sign in</span>
            </Link>
          ) : isAdmin ? (
            <Link
              to="/admin"
              className="nav-account"
            >
              <LayoutDashboard size={15} />
              <span>Admin</span>
            </Link>
          ) : (
            <Link
              to="/account"
              className="nav-account"
            >
              <User size={15} />
              <span>Profile</span>
            </Link>
          )}

          {/* =========================
              LOGOUT
          ========================= */}

          {user && (
            <button
              type="button"
              className="nav-logout"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          )}

          {/* =========================
              BOOK NOW
          ========================= */}

          <Link
            to="/rooms"
            className="nav-cta"
          >
            <span>Book a stay</span>
            <ArrowRight size={15} />
          </Link>

        </nav>

        {/* =========================
            MOBILE MENU
        ========================= */}

        <button
          type="button"
          className="menu-btn"
          onClick={() =>
            setOpen((current) => !current)
          }
          aria-label={
            open
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}