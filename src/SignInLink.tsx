import type { AnchorHTMLAttributes } from 'react'
import { cx } from './cx'
import { resolveLabels, type Labels } from './labels'
import { SIGN_IN_PATH } from './session'

export interface SignInLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  labels?: Partial<Labels>
}

/**
 * The link that starts the sign-in (a full navigation, not a fetch: the identity provider answers with redirects). The
 * app styles it with its own `className`; `children` replace the default text.
 */
export function SignInLink({ labels, className, children, ...rest }: SignInLinkProps) {
  return (
    <a {...rest} className={cx('pw-signin', className)} href={SIGN_IN_PATH}>
      {children ?? resolveLabels(labels).signIn}
    </a>
  )
}
