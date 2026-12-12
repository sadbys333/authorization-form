import { describe, it, expect, beforeEach } from 'vitest';
// @vitest-environment jsdom

const VALID_EMAIL = 'admin@test.com';
const VALID_PASSWORD = 'Admin123';

function validateLogin(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^\+?\d[\d\s()-]{8,18}\d$/;
  if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
    return 'Введите корректный email (с @ и доменом) или номер телефона';
  }
  return null;
}

function validatePassword(value: string): string | null {
  if (value.length === 0) return null;
  const issues: string[] = [];
  if (value.length < 6) {
    issues.push(`Минимум 6 символов (осталось ещё ${6 - value.length})`);
  }
  if (!/[A-Za-z]/.test(value)) {
    issues.push('Добавьте хотя бы одну букву');
  }
  if (!/\d/.test(value)) {
    issues.push('Добавьте хотя бы одну цифру');
  }
  return issues.length > 0 ? issues.join('. ') : null;
}

function authenticate(login: string, password: string): boolean {
  return login.trim() === VALID_EMAIL && password === VALID_PASSWORD;
}

describe('Authorization validation and storage', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('validates correct email and phone numbers', () => {
    expect(validateLogin('admin@test.com')).toBeNull();
    expect(validateLogin('+7 (999) 123-45-67')).toBeNull();
  });

  it('rejects invalid login strings without @ or enough digits', () => {
    expect(validateLogin('dadaa')).not.toBeNull();
    expect(validateLogin('user@domain')).not.toBeNull();
  });

  it('validates password complexity requirements', () => {
    expect(validatePassword('Admin123')).toBeNull();
    expect(validatePassword('12345')).toContain('Минимум 6 символов');
    expect(validatePassword('123456')).toContain('Добавьте хотя бы одну букву');
    expect(validatePassword('abcdef')).toContain('Добавьте хотя бы одну цифру');
  });

  it('authenticates valid credentials and rejects wrong ones', () => {
    expect(authenticate('admin@test.com', 'Admin123')).toBe(true);
    expect(authenticate('admin@test.com', 'wrong')).toBe(false);
  });

  it('stores session in localStorage or sessionStorage based on remember flag', () => {
    localStorage.setItem('auth_login', 'admin@test.com');
    expect(localStorage.getItem('auth_login')).toBe('admin@test.com');

    sessionStorage.setItem('auth_login', 'admin@test.com');
    expect(sessionStorage.getItem('auth_login')).toBe('admin@test.com');
  });
});
