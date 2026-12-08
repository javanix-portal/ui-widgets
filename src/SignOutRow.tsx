import { SettingsAction, SettingsMessage } from './SettingsRow'
import { SettingsGroup } from './SettingsGroup'
import { resolveLabels, type Labels } from './labels'

export interface SignOutRowProps {
  onSignOut: () => void
  /** The sign-out request is running: the row is disabled. */
  busy?: boolean
  /** Text of a failed sign-out; shown under the row. */
  error?: string | null
  labels?: Partial<Labels>
  className?: string
}

/**
 * A heading-less group with one Sign out row, for the end of a settings page on phones (no header there, so no profile
 * menu). The widget does not look at the viewport: render it only where the header is missing.
 */
export function SignOutRow({ onSignOut, busy, error, labels, className }: SignOutRowProps) {
  const l = resolveLabels(labels)
  return (
    <SettingsGroup className={className}>
      <SettingsAction tone="plain" onClick={onSignOut} disabled={busy} busy={busy}>
        {l.signOut}
      </SettingsAction>
      {error && <SettingsMessage>{error}</SettingsMessage>}
    </SettingsGroup>
  )
}
