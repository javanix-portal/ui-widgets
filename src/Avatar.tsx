import { useState } from 'react'
import { cx } from './cx'

export interface AvatarProps {
  name: string
  /** The picture; the initials show when there is none or it fails to load. */
  url?: string | null
  /** How many initials the letter tile shows: one (the first letter) or two (first and second word). */
  letters?: 1 | 2
  /** Diameter in px. */
  size?: number
  className?: string
}

/** The initials of a name, upper case; `?` for an empty one. */
export function initials(name: string, letters: 1 | 2 = 1): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const first = Array.from(words[0] ?? '?')
  if (letters === 1) return (first[0] ?? '?').toUpperCase()
  const second = Array.from(words[1] ?? '')
  return (words.length > 1 ? (first[0] ?? '') + (second[0] ?? '') : first.slice(0, 2).join('')).toUpperCase()
}

const GITHUB_AVATAR_HOST = 'avatars.githubusercontent.com'

/**
 * GitHub serves the full-size picture (hundreds of px) unless `s` is set; the tile is at most a few dozen px, so ask for
 * twice its size (retina). Any other host or an unparsable url is returned unchanged.
 */
export function sizedAvatarUrl(url: string, size = 32): string {
  try {
    const u = new URL(url)
    if (u.hostname !== GITHUB_AVATAR_HOST || u.searchParams.has('s')) return url
    u.searchParams.set('s', String(Math.min(460, Math.max(32, Math.ceil(size * 2)))))
    return u.toString()
  } catch {
    return url
  }
}

/**
 * The user's picture; a letter tile when there is none or it fails to load (no blank circle). The tile is the
 * placeholder while the picture loads, and a failed load is retried once before the tile stays (a transient network
 * error must not need a page refresh).
 */
export function Avatar({ name, url, letters = 1, size, className }: AvatarProps) {
  const [failed, setFailed] = useState<{ url: string; attempts: number } | null>(null)
  const [loaded, setLoaded] = useState<string | null>(null)
  const style = size ? { width: size, height: size } : undefined
  const attempts = failed !== null && failed.url === url ? failed.attempts : 0
  if (url && attempts < 2) {
    const sized = sizedAvatarUrl(url, size)
    const src = attempts === 0 ? sized : `${sized}${sized.includes('?') ? '&' : '?'}retry=1`
    return (
      <>
        {loaded !== src && <LetterTile name={name} letters={letters} size={size} className={className} />}
        <img
          key={src}
          className={cx('pw-avatar', className)}
          style={loaded === src ? style : { ...style, display: 'none' }}
          src={src}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(src)}
          onError={() => setFailed({ url, attempts: attempts + 1 })}
        />
      </>
    )
  }
  return <LetterTile name={name} letters={letters} size={size} className={className} />
}

function LetterTile({ name, letters, size, className }: Pick<AvatarProps, 'name' | 'letters' | 'size' | 'className'>) {
  const style = size ? { width: size, height: size } : undefined
  return (
    <span
      className={cx('pw-avatar pw-avatar--letter', className)}
      style={style ? { ...style, fontSize: Math.round((size ?? 32) * 0.4) } : undefined}
      aria-hidden="true"
      data-testid="avatar-initials"
    >
      {initials(name, letters)}
    </span>
  )
}
