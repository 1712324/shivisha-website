import { useState } from "react";
import { NavLink } from "react-router-dom";
import Brand from "./Brand.jsx";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <button
          className="nav-toggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${isOpen ? "is-open" : ""}`} aria-label="Primary navigation">
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <a href="/#services" onClick={closeMenu}>
            Services
          </a>
          <NavLink to="/dashboard" onClick={closeMenu}>
            Dashboard
          </NavLink>
          <a href="/#pricing" onClick={closeMenu}>
            Pricing
          </a>
          <a href="/#about" onClick={closeMenu}>
            About
          </a>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
          <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>
            Request Demo
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
