import React from "react";
export default function SocialAuthButtons() {
  return (
    <>
      <button type="button" className="social-btn social-btn--google" aria-label="Continue with Google">
        <span className="social-icon" aria-hidden="true">g</span>
        <span className="social-text">Continue with Google</span>
      </button>
      <button type="button" className="social-btn social-btn--apple" aria-label="Sign in with Apple">
        <span className="social-icon" aria-hidden="true">A</span>
        <span className="social-text">Sign in with Apple</span>
      </button>
    </>
  );
}
