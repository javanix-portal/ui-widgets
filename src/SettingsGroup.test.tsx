import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AboutGroup } from './AboutGroup'
import { SettingsGroup } from './SettingsGroup'
import { SettingsLayout } from './SettingsLayout'
import { SettingsAction, SettingsMessage, SettingsRow } from './SettingsRow'
import { SignOutRow } from './SignOutRow'
import { SettingsPanel } from './SettingsPanel'
import { labelsByLocale } from './labels'

describe('SettingsLayout and SettingsGroup', () => {
  it('has one h1 and a named region per titled group', () => {
    render(
      <SettingsLayout title="Settings">
        <SettingsGroup title="Region">
          <SettingsRow label="A" value="1" />
          <SettingsRow label="B" value="2" />
        </SettingsGroup>
        <SettingsGroup>
          <SettingsRow label="C" />
        </SettingsGroup>
      </SettingsLayout>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: 'Region' })).toBeTruthy()
    expect(screen.getByRole('region', { name: 'Region' })).toBeTruthy()
    // a group without a title has no heading and no landmark name
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })

  it('shows the back node above the title', () => {
    render(
      <SettingsLayout title="Settings" back={<a href="/">Back</a>}>
        <p>x</p>
      </SettingsLayout>,
    )
    const back = screen.getByRole('link', { name: 'Back' })
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(back.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})

describe('SettingsRow', () => {
  it('renders a value row without a value', () => {
    render(<SettingsRow label="Plain" />)
    expect(screen.getByText('Plain')).toBeTruthy()
  })

  it('renders a link row; external opens a new tab safely and names the hint', () => {
    render(
      <SettingsRow
        label="Source code"
        value="GitHub"
        href="https://example.org/x"
        external
        hint="opens in a new tab"
      />,
    )
    const link = screen.getByRole('link', { name: /Source code/ })
    expect(link.getAttribute('href')).toBe('https://example.org/x')
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    expect(link.textContent).toContain('GitHub')
    expect(link.textContent).toContain('opens in a new tab')
  })

  it('an internal link has no target', () => {
    render(<SettingsRow label="Go" href="/x" />)
    expect(screen.getByRole('link').hasAttribute('target')).toBe(false)
  })
})

describe('SettingsAction', () => {
  it('calls onClick, defaults to the accent tone', () => {
    const onClick = vi.fn()
    render(<SettingsAction onClick={onClick}>Export</SettingsAction>)
    const button = screen.getByRole('button', { name: 'Export' })
    expect(button.className).toContain('pw-saction--accent')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('danger tone, busy and disabled', () => {
    const onClick = vi.fn()
    render(
      <SettingsAction tone="danger" busy disabled onClick={onClick}>
        Delete
      </SettingsAction>,
    )
    const button = screen.getByRole('button', { name: 'Delete' }) as HTMLButtonElement
    expect(button.className).toContain('pw-saction--danger')
    expect(button.getAttribute('aria-busy')).toBe('true')
    expect(button.disabled).toBe(true)
  })

  it('a note adds a second line', () => {
    render(
      <SettingsAction onClick={() => {}} note="Add to the home screen">
        Install
      </SettingsAction>,
    )
    expect(screen.getByRole('button', { name: /Install/ }).textContent).toContain('Add to the home screen')
  })
})

describe('SettingsMessage', () => {
  it('is an alert', () => {
    render(<SettingsMessage>Boom</SettingsMessage>)
    expect(screen.getByRole('alert').textContent).toBe('Boom')
  })
})

describe('AboutGroup', () => {
  it('shows version, server, licence and source in order', () => {
    render(
      <AboutGroup
        appName="RWX"
        version="1.2.3"
        serverVersion="1.2.3 (abc)"
        licence="AGPL-3.0-or-later"
        sourceUrl="https://github.com/o/r"
      />,
    )
    expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeTruthy()
    const text = screen.getByRole('region', { name: 'About' }).textContent ?? ''
    const order = [
      'Version',
      'RWX 1.2.3',
      'Server version',
      '1.2.3 (abc)',
      'Licence',
      'AGPL-3.0-or-later',
      'Source code',
      'GitHub',
    ]
    let at = -1
    for (const part of order) {
      const next = text.indexOf(part, at + 1)
      expect(next, part).toBeGreaterThan(at)
      at = next
    }
    expect(screen.getByRole('link', { name: /Source code/ }).getAttribute('href')).toBe('https://github.com/o/r')
  })

  it('hides the optional rows', () => {
    render(<AboutGroup version="dev" />)
    expect(screen.getByText('dev')).toBeTruthy()
    expect(screen.queryByText('Server version')).toBeNull()
    expect(screen.queryByText('Licence')).toBeNull()
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('shows loading and unavailable states for the server row', () => {
    const { rerender } = render(<AboutGroup version="1" serverState="loading" />)
    expect(screen.getByText('Loading…')).toBeTruthy()
    rerender(<AboutGroup version="1" serverState="unavailable" />)
    expect(screen.getByText('Unavailable')).toBeTruthy()
    rerender(<AboutGroup version="1" serverVersion="2" serverState="loading" />)
    expect(screen.getByText('2')).toBeTruthy()
  })

  it('uses the ru labels', () => {
    render(<AboutGroup version="1" licence="MIT" labels={labelsByLocale.ru} />)
    expect(screen.getByRole('heading', { name: 'О приложении' })).toBeTruthy()
    expect(screen.getByText('Версия')).toBeTruthy()
    expect(screen.getByText('Лицензия')).toBeTruthy()
  })

  it('renders children at the end', () => {
    render(
      <AboutGroup version="1">
        <SettingsMessage>Reload</SettingsMessage>
      </AboutGroup>,
    )
    expect(screen.getByRole('alert').textContent).toBe('Reload')
  })
})

describe('SignOutRow', () => {
  it('signs out, can be busy and shows an error', () => {
    const onSignOut = vi.fn()
    const { rerender } = render(<SignOutRow onSignOut={onSignOut} />)
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }))
    expect(onSignOut).toHaveBeenCalledTimes(1)
    rerender(<SignOutRow onSignOut={onSignOut} busy error="Could not sign out." />)
    expect((screen.getByRole('button', { name: 'Sign out' }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByRole('alert').textContent).toBe('Could not sign out.')
  })

  it('uses the label of the locale', () => {
    render(<SignOutRow onSignOut={() => {}} labels={labelsByLocale.uk} />)
    expect(screen.getByRole('button', { name: 'Вийти' })).toBeTruthy()
  })
})

describe('SettingsPanel', () => {
  it('still renders the title and the language row inside a group', () => {
    const onChange = vi.fn()
    render(
      <SettingsPanel
        language={{
          value: 'en',
          onChange,
          languages: [
            { code: 'en', label: 'English' },
            { code: 'uk', label: 'Українська' },
          ],
        }}
      >
        <p>extra</p>
      </SettingsPanel>,
    )
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Українська' }))
    expect(onChange).toHaveBeenCalledWith('uk')
    expect(screen.getByText('extra')).toBeTruthy()
  })
})
