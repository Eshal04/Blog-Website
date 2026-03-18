import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">

      {/* Logo */}
      <h2 className="logo">TechDaily</h2>

      {/* Navigation Links */}
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Extra Links (Right Side) */}
      <div className="nav-extra">
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
      </div>

    </header>
  );
}