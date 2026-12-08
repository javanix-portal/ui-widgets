import { useId, type ReactNode } from 'react'
import { cx } from './cx'

export interface SettingsGroupProps {
  /** Small uppercase heading above the group. Without it the group has no heading (and no landmark name). */
  title?: string
  /** Rows: `SelectRow`, `SettingsRow`, `SettingsAction`, `SettingsMessage`, or any element. Hairlines are drawn between them. */
  children: ReactNode
  className?: string
}

/** One grouped-list section: a heading above a rounded surface whose children are separated by 0.5px lines. */
export function SettingsGroup({ title, children, className }: SettingsGroupProps) {
  const headingId = useId()
  return (
    <section aria-labelledby={title ? headingId : undefined} className={cx('pw', 'pw-sgroup', className)}>
      {title && (
        <h2 id={headingId} className="pw-sgroup-title">
          {title}
        </h2>
      )}
      <div className="pw-sgroup-body">{children}</div>
    </section>
  )
}
