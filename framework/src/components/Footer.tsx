import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <svg
            className="footer-logo"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <rect width="24" height="24" rx="4" fill="#0A66C2" />
            <text x="12" y="16" text-anchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Arial,sans-serif">in</text>
          </svg>
          <span className="footer-copyright">© 2025 LinkedIn</span>
        </div>
        <nav className="footer-nav">
          <a href="#" className="footer-link">User Agreement</a>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Community Guidelines</a>
          <a href="#" className="footer-link">Cookie Policy</a>
          <a href="#" className="footer-link">Copyright Policy</a>
          <a href="#" className="footer-link">Send Feedback</a>
        </nav>
        <div className="footer-lang">
          <select className="lang-select" aria-label="Language">
            <option>English</option>
            <option>Русский</option>
          </select>
        </div>
      </div>
    </footer>
  );
}
