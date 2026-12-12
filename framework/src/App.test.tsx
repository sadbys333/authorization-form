// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App";

afterEach(() => {
  cleanup();
});

describe("Authorization Form React App", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it("renders Sign in heading, social buttons and inputs", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /sign in/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /continue with google/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /sign in with apple/i })).toBeTruthy();
    expect(screen.getByLabelText(/email or phone/i)).toBeTruthy();
  });

  it("toggles password visibility on Show/Hide button click", () => {
    render(<App />);
    const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;
    const toggleBtn = screen.getByRole("button", { name: /show password/i });

    expect(passwordInput.type).toBe("password");
    fireEvent.click(toggleBtn);
    expect(passwordInput.type).toBe("text");
  });

  it("shows validation error on invalid email blur", () => {
    render(<App />);
    const loginInput = screen.getByLabelText(/email or phone/i);
    fireEvent.change(loginInput, { target: { value: "invalid-email" } });
    fireEvent.blur(loginInput);

    expect(screen.getAllByText(/введите корректный email/i).length).toBeGreaterThan(0);
  });

  it("shows validation error on short password", () => {
    render(<App />);
    const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;
    fireEvent.change(passwordInput, { target: { value: "short" } });
    fireEvent.blur(passwordInput);

    expect(screen.getAllByText(/минимум 6/i).length).toBeGreaterThan(0);
  });

  it("successful login with admin credentials", async () => {
    render(<App />);
    const loginInput = screen.getByLabelText(/email or phone/i);
    const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;
    const submitBtn = screen.getByRole("button", { name: /^sign in$/i });

    fireEvent.change(loginInput, { target: { value: "admin@test.com" } });
    fireEvent.change(passwordInput, { target: { value: "Admin123" } });
    await fireEvent.click(submitBtn);

    expect(screen.getByText(/успешно авторизовались/i)).toBeTruthy();
  });
});
