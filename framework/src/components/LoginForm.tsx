import React from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useRef } from "react";

interface LoginFormProps {
  onSuccess?: () => void;
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const {
    email,
    password,
    isLoading,
    isSubmitting,
    errors,
    setEmail,
    setPassword,
    login,
    clearErrors,
  } = useAuthStore();
  const passwordToggleRef = useRef<HTMLButtonElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    await login();
    if (onSuccess) onSuccess();
  };

  const togglePasswordVisibility = () => {
    const input = passwordToggleRef.current?.previousElementSibling as HTMLInputElement | null;
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
    const pressed = input.type === "text";
    passwordToggleRef.current?.setAttribute("aria-pressed", String(pressed));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="field-group">
        <label htmlFor="login" className="field-label">
          Email or phone
        </label>
        <div className="field-wrapper">
          <input
            type="email"
            id="login"
            name="login"
            autoComplete="username"
            inputMode="email"
            placeholder="Email or phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={
              "field-input " +
              (errors.email ? "is-invalid" : "")
            }
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email && (
            <p id="login-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <div className="field-wrapper position-relative">
          <input
            type={passwordToggleRef.current?.getAttribute("data-visibility") === "hidden" ? "password" : "password"}
            id="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
            className="field-input"
          />
          <button
            type="button"
            id="toggle-password"
            ref={passwordToggleRef}
            className="toggle-password"
            aria-label="Show password"
            aria-controls="password"
            onClick={togglePasswordVisibility}
          >
            Show
          </button>
          <p id="password-hint" className="password-hint" aria-live="polite"></p>
          {errors.password && (
            <p id="password-error" className="field-error" role="alert">
              {errors.password}
            </p>
          )}
        </div>
      </div>

      <div className="remember-block">
        <input
          type="checkbox"
          id="remember"
          name="remember"
          className="remember-checkbox"
        />
        <label htmlFor="remember" className="remember-label">
          Keep me logged in
        </label>
      </div>

      <a href="#" className="forgot-link" id="forgot-link">
        Forgot password?
      </a>

      <button
        type="submit"
        id="submit-btn"
        className="submit-btn"
        disabled={isLoading || isSubmitting}
      >
        <span className="btn-text">Sign in</span>
        <span className="spinner" aria-hidden="true"></span>
      </button>

      <div id="form-message" className="form-message" role="alert" aria-live="polite"></div>
    </form>
  );
}
