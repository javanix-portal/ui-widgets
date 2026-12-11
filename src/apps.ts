import { useEffect, useState } from 'react'

/** One app in `apps.json` (contract: docs/apps-json.md). */
export interface AppEntry {
  id: string
  name: string
  /** Absolute http(s) URL of the app. */
  url: string
  /** Absolute http(s) URL of an icon, if any. */
  icon?: string
  description?: string
}

/** Portal-wide public links from the optional `portal` object of `apps.json`; each is an absolute http(s) URL. */
export interface PortalLinks {
  /** The portal's privacy policy page. */
  privacyUrl?: string
  /** The portal's terms of use page. */
  termsUrl?: string
}

const DEFAULT_CACHE_KEY = 'widgets:apps:v1'

function toHttpUrl(value: unknown, base: string | undefined): string | undefined {
  if (typeof value !== 'string' || value.trim() === '') return undefined
  try {
    const url = new URL(value, base)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

/**
 * Reads an `apps.json` document. Returns `null` when the input is not a version 1 document at all (the caller keeps
 * what it already shows); otherwise the valid entries, in document order. Entries that are malformed, repeat an id or
 * carry a non-http(s) URL (`javascript:`, `data:`) are dropped one by one. Relative URLs resolve against `base`
 * (the URL the document was fetched from).
 */
export function parseApps(input: unknown, base?: string): AppEntry[] | null {
  if (typeof input !== 'object' || input === null) return null
  const doc = input as { version?: unknown; apps?: unknown }
  if (doc.version !== undefined && doc.version !== 1) return null
  if (!Array.isArray(doc.apps)) return null
  const seen = new Set<string>()
  const apps: AppEntry[] = []
  for (const raw of doc.apps as unknown[]) {
    if (typeof raw !== 'object' || raw === null) continue
    const e = raw as Record<string, unknown>
    if (typeof e.id !== 'string' || e.id === '' || typeof e.name !== 'string' || e.name.trim() === '') continue
    if (seen.has(e.id)) continue
    const url = toHttpUrl(e.url, base)
    if (!url) continue
    seen.add(e.id)
    const entry: AppEntry = { id: e.id, name: e.name, url }
    const icon = toHttpUrl(e.icon, base)
    if (icon) entry.icon = icon
    if (typeof e.description === 'string' && e.description !== '') entry.description = e.description
    apps.push(entry)
  }
  return apps
}

/**
 * Reads the optional `portal` object of an `apps.json` document. Never null: a missing or malformed object is `{}`, and
 * a link that is not an absolute-resolvable http(s) URL is dropped on its own. Relative values resolve against `base`.
 */
export function parsePortalLinks(input: unknown, base?: string): PortalLinks {
  if (typeof input !== 'object' || input === null) return {}
  const raw = (input as { portal?: unknown }).portal
  if (typeof raw !== 'object' || raw === null) return {}
  const p = raw as Record<string, unknown>
  const links: PortalLinks = {}
  const privacyUrl = toHttpUrl(p.privacyUrl, base)
  if (privacyUrl) links.privacyUrl = privacyUrl
  const termsUrl = toHttpUrl(p.termsUrl, base)
  if (termsUrl) links.termsUrl = termsUrl
  return links
}

// Browsers can throw on any storage access (private mode, blocked site data): every access is guarded.
function readCache(key: string): { apps: AppEntry[]; portal: PortalLinks } | null {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    const doc = JSON.parse(raw) as unknown
    const apps = parseApps(doc)
    return apps === null ? null : { apps, portal: parsePortalLinks(doc) }
  } catch {
    return null
  }
}

function writeCache(key: string, apps: readonly AppEntry[], portal: PortalLinks) {
  try {
    localStorage.setItem(key, JSON.stringify({ version: 1, apps, portal }))
  } catch {
    // no cache: the list is simply fetched again next time
  }
}

export type AppsSource = 'cache' | 'fallback' | 'network' | 'none'

export interface UseAppsOptions {
  /** Where `apps.json` lives (public, GET, CORS-enabled when it is on another origin). */
  url: string
  /** Shown when nothing is cached and the first fetch has not finished or failed. */
  fallback?: readonly AppEntry[]
  /** localStorage key of the cache. */
  cacheKey?: string
  /** For tests; defaults to the global `fetch`. */
  fetchImpl?: typeof fetch
}

/**
 * Stale-while-revalidate list of apps: the cached list (else the fallback) is returned immediately, `apps.json` is
 * fetched on mount, and a good response replaces the list and the cache. A failed or invalid response changes nothing.
 * `portal` carries the document's portal-wide links (privacy, terms); `{}` until a document with them was read.
 */
export function useApps({ url, fallback, cacheKey = DEFAULT_CACHE_KEY, fetchImpl }: UseAppsOptions) {
  const [state, setState] = useState<{ apps: AppEntry[]; portal: PortalLinks; source: AppsSource }>(() => {
    const cached = readCache(cacheKey)
    if (cached) return { apps: cached.apps, portal: cached.portal, source: 'cache' }
    if (fallback) return { apps: [...fallback], portal: {}, source: 'fallback' }
    return { apps: [], portal: {}, source: 'none' }
  })

  useEffect(() => {
    const controller = new AbortController()
    const doFetch = fetchImpl ?? ((...args: Parameters<typeof fetch>) => fetch(...args))
    void (async () => {
      try {
        const response = await doFetch(url, {
          headers: { Accept: 'application/json' },
          credentials: 'omit',
          signal: controller.signal,
        })
        if (!response.ok) return
        const base = new URL(url, window.location.href).href
        const doc: unknown = await response.json()
        const apps = parseApps(doc, base)
        if (apps === null || controller.signal.aborted) return
        const portal = parsePortalLinks(doc, base)
        writeCache(cacheKey, apps, portal)
        setState({ apps, portal, source: 'network' })
      } catch {
        // offline, CORS, bad JSON, aborted: keep what is shown
      }
    })()
    return () => controller.abort()
  }, [url, cacheKey, fetchImpl])

  return state
}

/** True when `app` is the app the user is in: by id when `currentId` is given, else by origin. */
export function isCurrentApp(app: AppEntry, currentId?: string): boolean {
  if (currentId !== undefined) return app.id === currentId
  try {
    return new URL(app.url).origin === window.location.origin
  } catch {
    return false
  }
}
