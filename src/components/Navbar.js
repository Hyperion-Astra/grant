import React, { useState } from "react";
import "./Navbar.css";
import { Menu, X } from "lucide-react"; // npm install lucide-react

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <div className="logo">GlobalRelief</div>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#grants" onClick={closeMenu}>Grants</a>
            <a href="#partners" onClick={closeMenu}>Partners</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <div className="nav-actions">
            <button className="get-started-btn desktop-btn">Get Started</button>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay (appears when menu is open) */}
      {menuOpen && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
}

export default Navbar;
