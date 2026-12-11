import { render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AboutGroup } from './AboutGroup'
import { LegalLinks, PortalLegalLinks } from './LegalLinks'
import { labelsByLocale } from './labels'

describe('LegalLinks and About rows', () => {
  it('renders the two links in a labelled landmark', () => {
    render(<LegalLinks privacyHref="/privacy" termsHref="/terms" labels={labelsByLocale.ru} />)
    const nav = screen.getByRole('navigation', { name: 'Правовая информация' })
    expect(within(nav).getByRole('link', { name: 'Политика конфиденциальности' }).getAttribute('href')).toBe('/privacy')
    expect(within(nav).getByRole('link', { name: 'Условия использования' }).getAttribute('href')).toBe('/terms')
  })

  it('shows the About rows only when the addresses are set', () => {
    const { rerender } = render(<AboutGroup version="1.0.0" />)
    expect(screen.queryByRole('link', { name: /Privacy Policy/ })).toBeNull()
    rerender(<AboutGroup version="1.0.0" privacyHref="/privacy" termsHref="/terms" />)
    expect(screen.getByRole('link', { name: /Privacy Policy/ }).getAttribute('href')).toBe('/privacy')
    expect(screen.getByRole('link', { name: /Terms of Use/ }).getAttribute('href')).toBe('/terms')
    // the same look as the Source code row: accent value, opens in a new tab
    const row = screen.getByRole('link', { name: /Privacy Policy/ })
    expect(row.getAttribute('target')).toBe('_blank')
    expect(row.textContent).toContain('Open')
  })
})

describe('portal links from apps.json', () => {
  const doc = {
    version: 1,
    apps: [],
    portal: { privacyUrl: 'https://p.example/privacy', termsUrl: 'https://p.example/terms' },
  }
  const fetchImpl = (() => Promise.resolve({ ok: true, json: () => Promise.resolve(doc) })) as unknown as typeof fetch

  it('PortalLegalLinks shows the links once apps.json is read and nothing before', async () => {
    localStorage.clear()
    render(<PortalLegalLinks appsUrl="https://p.example/apps.json" fetchImpl={fetchImpl} />)
    expect(screen.queryByRole('navigation')).toBeNull()
    await waitFor(() =>
      expect(screen.getByRole('link', { name: 'Privacy Policy' }).getAttribute('href')).toBe(
        'https://p.example/privacy',
      ),
    )
    expect(screen.getByRole('link', { name: 'Terms of Use' }).getAttribute('href')).toBe('https://p.example/terms')
  })

  it('PortalLegalLinks shows nothing when apps.json has no portal links', async () => {
    localStorage.clear()
    const none = (() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ version: 1, apps: [] }) })) as unknown as typeof fetch
    render(<PortalLegalLinks appsUrl="https://p.example/apps.json" fetchImpl={none} />)
    await new Promise((r) => setTimeout(r, 20))
    expect(screen.queryByRole('navigation')).toBeNull()
  })
})
