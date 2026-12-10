import { describe, it, expect } from 'vitest'

describe('Login validation', () => {
  it('validates correct email', () => {
    expect(validateLogin('user@example.com')).toBeNull()
  })

  it('validates correct phone', () => {
    expect(validateLogin('+12345678901')).toBeNull()
  })

  it('rejects invalid email without @', () => {
    expect(validateLogin('userexample.com')).toBe('Введите корректный email (с @ и доменом) или номер телефона')
  })

  it('rejects invalid phone without enough digits', () => {
    expect(validateLogin('123')).toBe('Введите корректный email (с @ и доменом) или номер телефона')
  })

  it('rejects plain text without @ or phone format', () => {
    expect(validateLogin('dadaa')).toBe('Введите корректный email (с @ и доменом) или номер телефона')
  })
})

describe('Password validation', () => {
  it('validates password with 6+ chars, letter and digit', () => {
    expect(validatePassword('Admin123')).toBeNull()
  })

  it('validates password with 6 chars and letter', () => {
    expect(validatePassword('abcdef')).toContain('Добавьте хотя бы одну цифру')
  })

  it('validates password with 6 chars and digit', () => {
    expect(validatePassword('123456')).toContain('Добавьте хотя бы одну букву')
  })

  it('shows hint for partial password', () => {
    // @ts-expect-error testing internal function
    showPasswordHint('Ab1')
    expect(passwordHint.textContent).toContain('осталось ещё')
  })

  it('shows valid hint for full password', () => {
    // @ts-expect-error testing internal function
    showPasswordHint('Admin123')
    expect(passwordHint.textContent).toBe('Пароль надёжный')
  })
})
