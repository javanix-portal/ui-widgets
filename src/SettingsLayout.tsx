import type { ReactNode } from 'react'
import { cx } from './cx'

export interface SettingsLayoutProps {
  /** The page heading (`h1`). */
  title: string
  /** Shown above the heading, e.g. a "Back" link where the page has no navigation of its own. */
  back?: ReactNode
  /** `SettingsGroup`s and other blocks. */
  children: ReactNode
  className?: string
}

/** The page chrome of a settings screen: the `h1`, full width of the content area (the app's shell sets the column), the spacing between groups. */
export function SettingsLayout({ title, back, children, className }: SettingsLayoutProps) {
  return (
    <div className={cx('pw', 'pw-spage', className)}>
      {back}
      <h1 className="pw-spage-title">{title}</h1>
      {children}
    </div>
  )
}
