import type { ReactNode } from 'react'
import { SettingsGroup } from './SettingsGroup'
import { SettingsRow } from './SettingsRow'
import { resolveLabels, type Labels } from './labels'

export interface AboutGroupProps {
  /** Product name shown before the version ("RWX 1.2.3"); omit to show the bare version. */
  appName?: string
  /** The app (front end) version. */
  version: string
  /** The server version; shows the Server version row. */
  serverVersion?: string
  /** Server row while the version is not known: `loading` or `unavailable`. Setting it alone also shows the row. */
  serverState?: 'loading' | 'unavailable'
  /** Licence identifier (SPDX); omit to hide the row. */
  licence?: string
  /** Address of the source code; the row opens it in a new tab. Omit to hide the row. */
  sourceUrl?: string
  /** Text of the link; defaults to "GitHub". */
  sourceText?: string
  /** Anything extra at the end of the group (a notice). */
  children?: ReactNode
  /** Heading; defaults to the `aboutTitle` label. */
  title?: string
  labels?: Partial<Labels>
  className?: string
}

/** The About group: Version, Server version (optional), Licence, Source code. The same rows in every app. */
export function AboutGroup({
  appName,
  version,
  serverVersion,
  serverState,
  licence,
  sourceUrl,
  sourceText = 'GitHub',
  children,
  title,
  labels,
  className,
}: AboutGroupProps) {
  const l = resolveLabels(labels)
  const showServer = serverVersion !== undefined || serverState !== undefined
  const serverText = serverVersion ?? (serverState === 'loading' ? l.loading : l.unavailable)
  return (
    <SettingsGroup title={title ?? l.aboutTitle} className={className}>
      <SettingsRow label={l.aboutVersion} value={appName ? `${appName} ${version}` : version} />
      {showServer && <SettingsRow label={l.aboutServerVersion} value={serverText} />}
      {licence !== undefined && <SettingsRow label={l.aboutLicence} value={licence} />}
      {sourceUrl !== undefined && (
        <SettingsRow label={l.aboutSource} value={sourceText} href={sourceUrl} external hint={l.opensInNewTab} />
      )}
      {children}
    </SettingsGroup>
  )
}
