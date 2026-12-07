import { useSyncExternalStore } from 'react'

/** Starts the sign-in through the portal's identity provider (Spring Security's path for the registration `idp`). */
export const SIGN_IN_PATH = '/oauth2/authorization/idp'

/**
 * The address the server gives for ending the identity provider's session. It is followed only when it is http(s) or a
 * path of this origin; anything else (a `javascript:` URL, a protocol-relative `//host`, garbage) becomes `/`.
 */
export function safeRedirect(url: string): string {
  if (url.startsWith('/') && !url.startsWith('//')) return url
  try {
    const { protocol } = new URL(url)
    if (protocol === 'https:' || protocol === 'http:') return url
  } catch {
    // not a URL
  }
  return '/'
}

let ended = false
const listeners = new Set<() => void>()

/**
 * Call when a request was answered with 401 while someone was signed in: the sign-in screen (`SessionEndedNotice`)
 * then says that the session has ended instead of just appearing. It lasts until the page is loaded again (signing in
 * leaves the page).
 */
export function markSessionEnded(): void {
  if (ended) return
  ended = true
  listeners.forEach((notify) => notify())
}

export function useSessionEnded(): boolean {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => ended,
  )
}

/** For tests: forget that a session ended. */
export function resetSessionEnded(): void {
  ended = false
  listeners.forEach((notify) => notify())
}
