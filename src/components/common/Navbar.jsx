import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          🎓StudyMate
        </Link>

        <nav className="navbar-nav" aria-label="Main navigation">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/login" className="nav-link">
            Login
          </Link>

          <Link to="/signup" className="nav-link btn btn-outline">
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;