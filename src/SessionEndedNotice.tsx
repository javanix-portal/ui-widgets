import { cx } from './cx'
import { resolveLabels, type Labels } from './labels'
import { useSessionEnded } from './session'

export interface SessionEndedNoticeProps {
  labels?: Partial<Labels>
  className?: string
}

/** On the sign-in screen: says that the session has ended; renders nothing for a visitor who simply arrived. */
export function SessionEndedNotice({ labels, className }: SessionEndedNoticeProps) {
  const ended = useSessionEnded()
  if (!ended) return null
  return (
    <p role="alert" className={cx('pw', 'pw-notice', className)}>
      {resolveLabels(labels).sessionEnded}
    </p>
  )
}
