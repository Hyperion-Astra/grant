import React, { useState, useEffect } from "react"; // add useEffect
import { Link } from "react-router-dom";
import "./Navbar.css";
import { Menu, X } from "lucide-react";
import logoImg from "../assets/logo.png";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // 🧩 Disable body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  return (
    <>
      {menuOpen && <div className="overlay" onClick={closeMenu}></div>}

      <header className="navbar" data-aos="fade-down">
        <div className="nav-container">
          <div className="logo">
            <Link to="/" onClick={closeMenu}>
          <img src={logoImg} alt="Global Relief Mission" />
            </Link>
          </div>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/about" onClick={closeMenu}>About Us</Link>
            <Link to="/grants" onClick={closeMenu}>Grants</Link>
            <Link to="/partners" onClick={closeMenu}>Partners</Link>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
          </nav>

          <div className="nav-actions">
            <Link to="/login" className="get-started-btn desktop-btn">
              Login
            </Link>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
