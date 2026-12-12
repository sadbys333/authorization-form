import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a href="#" className="logo" aria-label="LinkedIn" title="LinkedIn" rel="noopener noreferrer">
          <span className="logo-word">Linked</span>
          <svg
            className="logo-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <rect width="24" height="24" rx="4" fill="#0A66C2" />
            <text x="12" y="16" text-anchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Arial,sans-serif">in</text>
          </svg>
        </a>
      </div>
    </header>
  );
}
