import React from "react";
import { Link } from "react-router-dom"; // import Link
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top" data-aos="fade-up">
        <div className="footer-left" /> {/* empty for layout balance */}

        <nav className="footer-nav">
          <Link to="/about">About Us</Link>
          <Link to="/grants">Grants</Link>
          <Link to="/partners">Partners</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-socials">
          <a href="#" aria-label="Facebook" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5 3.66 9.13 8.44 9.95v-7.05H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.9h-2.3V22C18.34 21.2 22 17.07 22 12.07z" />
            </svg>
          </a>

          <a href="#" aria-label="LinkedIn" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.98 3.5c0 1.38-1.11 2.5-2.49 2.5S0 4.88 0 3.5 1.11 1 2.49 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7 0h4.8v2.2h.07c.67-1.3 2.3-2.7 4.74-2.7 5.07 0 6 3.33 6 7.66V24h-5v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V24H7V8z" />
            </svg>
          </a>

          <a href="#" aria-label="Twitter" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 5.92c-.64.3-1.33.49-2.05.58.74-.44 1.3-1.13 1.57-1.95-.7.42-1.47.73-2.29.9C18.8 4.7 17.82 4 16.66 4c-1.7 0-3.08 1.44-2.74 3.06C11 7 8.06 5.6 6.08 3.6c-.85 1.46-.26 3.17 1.02 4.07-.6 0-1.17-.18-1.66-.46v.05c0 1.73 1.24 3.16 2.88 3.49-.5.13-1 .16-1.53.06.43 1.42 1.67 2.45 3.15 2.48-1.16.9-2.62 1.42-4.05 1.42-.26 0-.52 0-.78-.04C7.56 19.4 9.73 20 12.07 20c7.26 0 11.24-6.16 11.24-11.5 0-.18 0-.36-.02-.54.77-.56 1.44-1.26 1.97-2.06-.72.33-1.5.55-2.32.63z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-sep" />

      <div className="footer-bottom">
        <p className="copyright">
          Copyright © {new Date().getFullYear()} Global Economic Relief Grant. All rights reserved.
        </p>
        <div className="bottom-links">
          <Link to="/terms">Terms and Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
