import type { ReactNode } from 'react'
import { cx } from './cx'

export interface SettingsRowProps {
  label: string
  /** Secondary text on the right. In the link variant it is the accent-coloured link text. */
  value?: ReactNode
  /** Makes the row a link. Only http(s) URLs and paths are sensible here; the caller owns the address. */
  href?: string
  /** Link variant only: opens a new tab (`noopener noreferrer`) and shows the external-link icon. */
  external?: boolean
  /** Link variant only: text for assistive tech appended to the name, e.g. "opens in a new tab". */
  hint?: string
  className?: string
}

const ExternalIcon = () => (
  <svg
    aria-hidden="true"
    className="pw-srow-ext"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
)

/** Grouped-list row: the label on the left, a secondary value on the right; with `href` a link row. 48px high. */
export function SettingsRow({ label, value, href, external, hint, className }: SettingsRowProps) {
  if (href !== undefined) {
    return (
      <a
        className={cx('pw', 'pw-srow', 'pw-srow--link', className)}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <span className="pw-srow-label">{label}</span>
        <span className="pw-srow-value pw-srow-value--link">
          {value}
          {external && <ExternalIcon />}
          {hint && <span className="pw-sr-only"> ({hint})</span>}
        </span>
      </a>
    )
  }
  return (
    <div className={cx('pw', 'pw-srow', className)}>
      <span className="pw-srow-label">{label}</span>
      {value !== undefined && <span className="pw-srow-value">{value}</span>}
    </div>
  )
}

export interface SettingsActionProps {
  children: ReactNode
  onClick: () => void
  /** `accent` (default): accent-coloured semibold text. `danger`: bold danger colour. `plain`: ordinary ink. */
  tone?: 'accent' | 'danger' | 'plain'
  disabled?: boolean
  /** Sets `aria-busy` (the caller usually also disables the row and changes its text). */
  busy?: boolean
  /** Second line in secondary ink; the row is then left-aligned instead of centred. */
  note?: ReactNode
  className?: string
}

/** Grouped-list text action: a full-width button row ("Use device zone", "Export my data", "Delete account"). */
export function SettingsAction({
  children,
  onClick,
  tone = 'accent',
  disabled,
  busy,
  note,
  className,
}: SettingsActionProps) {
  return (
    <button
      type="button"
      className={cx('pw', 'pw-saction', `pw-saction--${tone}`, note !== undefined && 'pw-saction--note', className)}
      disabled={disabled}
      aria-busy={busy || undefined}
      onClick={onClick}
    >
      <span className="pw-saction-text">{children}</span>
      {note !== undefined && <span className="pw-saction-note">{note}</span>}
    </button>
  )
}

/** An error line inside a group (`role="alert"`, danger text on a tinted background). */
export function SettingsMessage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p role="alert" className={cx('pw', 'pw-smessage', className)}>
      {children}
    </p>
  )
}
