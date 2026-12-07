import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SessionEndedNotice } from './SessionEndedNotice'
import { SignInLink } from './SignInLink'
import { SIGN_IN_PATH, markSessionEnded, resetSessionEnded, safeRedirect } from './session'

afterEach(() => resetSessionEnded())

describe('safeRedirect', () => {
  it('follows http(s) URLs and paths of this origin', () => {
    expect(safeRedirect('https://idp.example.com/connect/logout?x=1')).toBe(
      'https://idp.example.com/connect/logout?x=1',
    )
    expect(safeRedirect('http://localhost:9000/connect/logout')).toBe('http://localhost:9000/connect/logout')
    expect(safeRedirect('/login')).toBe('/login')
  })

  it('turns anything else into the root', () => {
    for (const bad of ['javascript:alert(1)', 'data:text/html,x', '//evil.example.com', 'not a url', '']) {
      expect(safeRedirect(bad)).toBe('/')
    }
  })
})

describe('SessionEndedNotice', () => {
  it('renders nothing for a visitor who simply arrived', () => {
    const { container } = render(<SessionEndedNotice />)
    expect(container.firstChild).toBeNull()
  })

  it('says that the session has ended once a 401 was reported during a session', () => {
    render(<SessionEndedNotice />)
    act(() => markSessionEnded())
    expect(screen.getByRole('alert').textContent).toBe('Your session has ended. Please sign in again.')
  })

  it('takes labels and a class', () => {
    render(<SessionEndedNotice labels={{ sessionEnded: 'Сеанс завершён.' }} className="mine" />)
    act(() => markSessionEnded())
    const alert = screen.getByRole('alert')
    expect(alert.textContent).toBe('Сеанс завершён.')
    expect(alert.className).toContain('mine')
  })
})

describe('SignInLink', () => {
  it('links to the sign-in start with the default text, and takes a class, text and attributes', () => {
    const { rerender } = render(<SignInLink className="btn" />)
    const link = screen.getByRole('link', { name: 'Sign in' })
    expect(link.getAttribute('href')).toBe(SIGN_IN_PATH)
    expect(link.className).toContain('btn')
    rerender(<SignInLink aria-disabled="true">Go</SignInLink>)
    expect(screen.getByRole('link', { name: 'Go' }).getAttribute('aria-disabled')).toBe('true')
  })
})
