import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import example from '../docs/apps.example.json?raw'
import { parseApps, parsePortalLinks, useApps } from './apps'

describe('parseApps', () => {
  it('reads the documented example without dropping anything', () => {
    const apps = parseApps(JSON.parse(example))
    expect(apps?.map((a) => a.id)).toEqual(['rwx', 'skill'])
    expect(apps?.[0]).toEqual({
      id: 'rwx',
      name: 'RWX',
      url: 'https://rwx.example.com/',
      icon: 'https://rwx.example.com/icon-192.png',
      description: 'Books, films, reminders',
    })
    expect(apps?.[1]?.icon).toBeUndefined()
  })

  it('returns null for something that is not a version 1 document', () => {
    expect(parseApps(null)).toBeNull()
    expect(parseApps('apps')).toBeNull()
    expect(parseApps({ version: 1 })).toBeNull()
    expect(parseApps({ version: 2, apps: [] })).toBeNull()
    expect(parseApps({ apps: 'x' })).toBeNull()
  })

  it('accepts a missing version and an empty list', () => {
    expect(parseApps({ apps: [] })).toEqual([])
  })

  it('drops bad entries one by one and keeps the rest', () => {
    const apps = parseApps({
      version: 1,
      apps: [
        { id: 'ok', name: 'Ok', url: 'https://ok.example.com/' },
        { id: 'js', name: 'Js', url: 'javascript:alert(1)' },
        { id: 'data', name: 'Data', url: 'data:text/html,hi' },
        { id: '', name: 'No id', url: 'https://x.example.com/' },
        { id: 'noname', name: '  ', url: 'https://x.example.com/' },
        { id: 'ok', name: 'Repeated id', url: 'https://other.example.com/' },
        'garbage',
        null,
      ],
    })
    expect(apps).toEqual([{ id: 'ok', name: 'Ok', url: 'https://ok.example.com/' }])
  })

  it('drops a bad icon but keeps the entry', () => {
    const apps = parseApps({
      version: 1,
      apps: [{ id: 'a', name: 'A', url: 'https://a.example.com/', icon: 'javascript:alert(1)' }],
    })
    expect(apps).toEqual([{ id: 'a', name: 'A', url: 'https://a.example.com/' }])
  })

  it('resolves relative urls against the document url', () => {
    const apps = parseApps(
      { version: 1, apps: [{ id: 'a', name: 'A', url: '/app/', icon: 'icons/a.png' }] },
      'https://auth.example.com/static/apps.json',
    )
    expect(apps).toEqual([
      { id: 'a', name: 'A', url: 'https://auth.example.com/app/', icon: 'https://auth.example.com/static/icons/a.png' },
    ])
  })
})

describe('portal links', () => {
  it('reads the three links and resolves relative ones against the base', () => {
    const doc = {
      version: 1,
      apps: [],
      portal: {
        privacyUrl: '/privacy',
        termsUrl: 'https://p.example/terms',
      },
    }
    expect(parsePortalLinks(doc, 'https://p.example/apps.json')).toEqual({
      privacyUrl: 'https://p.example/privacy',
      termsUrl: 'https://p.example/terms',
    })
  })

  it('drops non-http(s) values one by one and tolerates a missing or odd object', () => {
    expect(
      parsePortalLinks({ portal: { privacyUrl: 'javascript:alert(1)', termsUrl: 'https://p.example/terms' } }),
    ).toEqual({
      termsUrl: 'https://p.example/terms',
    })
    expect(parsePortalLinks({ apps: [] })).toEqual({})
    expect(parsePortalLinks({ portal: 'x' })).toEqual({})
    expect(parsePortalLinks(null)).toEqual({})
  })

  it('useApps returns the links from the network and from the cache', async () => {
    const doc = { version: 1, apps: [], portal: { privacyUrl: 'https://p.example/privacy' } }
    const fetchImpl = (() => Promise.resolve({ ok: true, json: () => Promise.resolve(doc) })) as unknown as typeof fetch
    const key = 'test:portal-links'
    const first = renderHook(() => useApps({ url: 'https://p.example/apps.json', cacheKey: key, fetchImpl }))
    await waitFor(() => expect(first.result.current.portal.privacyUrl).toBe('https://p.example/privacy'))
    first.unmount()
    const offline = (() => Promise.reject(new Error('offline'))) as unknown as typeof fetch
    const second = renderHook(() => useApps({ url: 'https://p.example/apps.json', cacheKey: key, fetchImpl: offline }))
    expect(second.result.current.portal.privacyUrl).toBe('https://p.example/privacy')
    expect(second.result.current.source).toBe('cache')
  })
})
