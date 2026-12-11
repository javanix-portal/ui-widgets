import { useApps, type UseAppsOptions } from './apps'
import { cx } from './cx'
import { resolveLabels, type Labels } from './labels'

export interface LegalLinksProps {
  privacyHref: string
  termsHref: string
  labels?: Partial<Labels>
  className?: string
}

/** Two links for a footer or the sign-in screen: Privacy Policy and Terms of Use (the pages live on the portal). */
export function LegalLinks({ privacyHref, termsHref, labels, className }: LegalLinksProps) {
  const l = resolveLabels(labels)
  return (
    <nav className={cx('pw', 'pw-legal-links', className)} aria-label={l.legalLinks}>
      <a href={privacyHref}>{l.privacyPolicy}</a>
      <a href={termsHref}>{l.termsOfUse}</a>
    </nav>
  )
}

export interface PortalLegalLinksProps extends Pick<UseAppsOptions, 'fetchImpl'> {
  /** Where the portal's public `apps.json` lives (the same value the app switcher uses). */
  appsUrl: string
  labels?: Partial<Labels>
  className?: string
}

/**
 * `LegalLinks` fed from the `portal` object of `apps.json` (privacy and terms addresses), so an app needs only the
 * `apps.json` address. Renders nothing until both addresses are known (cached ones count, so it works offline).
 */
export function PortalLegalLinks({ appsUrl, fetchImpl, ...rest }: PortalLegalLinksProps) {
  const { portal } = useApps({ url: appsUrl, fetchImpl })
  if (!portal.privacyUrl || !portal.termsUrl) return null
  return <LegalLinks privacyHref={portal.privacyUrl} termsHref={portal.termsUrl} {...rest} />
}
