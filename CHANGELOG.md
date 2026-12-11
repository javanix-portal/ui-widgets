# Changelog

The version of a release is its git tag (`vX.Y.Z`, see Publish in the README); `package.json` keeps the placeholder `0.0.0`.
Earlier releases: `git tag -l` and the history.

## [Unreleased]

## [0.3.11] (2026-12-11)

- The Privacy Policy and Terms of Use rows of `AboutGroup` look like the Source code row (accent "Open" value, open in a new tab); new label `openLink`.
- Fixed the missing hairline between two action rows in a `SettingsGroup` (Export my data / Delete account): the `.pw-saction` border reset overrode the group's divider.

## [0.3.10] (2026-12-11)

- Added `LegalLinks` and `PortalLegalLinks` (Privacy Policy and Terms of Use links; the second reads them from `apps.json` given only `appsUrl`); `AboutGroup` takes `appsUrl` (or `privacyHref` and `termsHref`) and adds the two rows. New labels `privacyPolicy`, `termsOfUse`, `legalLinks`.
- `apps.json` may carry a `portal` object (`privacyUrl`, `termsUrl`); `useApps` returns it as `portal` (also from the cache) and `parsePortalLinks` is exported. Contract in `docs/apps-json.md`.

## [0.3.9] (2026-12-11)

- No changes were recorded for this release.

## [0.3.8] (2026-12-11)

- No changes were recorded for this release.

## [0.3.7] (2026-12-11)

- No changes were recorded for this release.

## [0.3.6]

### Changed

- `SettingsLayout` no longer caps the page at 36rem and centres it: the rows take the full width of the content area, as the RWX settings page always did (the apps' own shell decides the column).

## [0.3.5]

### Added

- Grouped settings components, so the Settings pages of the apps look and behave the same: `SettingsLayout` (page chrome: title, one 36rem column, optional `back`), `SettingsGroup` (heading above a rounded surface with 0.5px separators), `SettingsRow` (value row and link variant with the external-link icon), `SettingsAction` (accent, danger or plain text action row), `SettingsMessage` (alert line), `AboutGroup` (Version, Server version, Licence, Source code) and `SignOutRow` (Sign out for phones).
- Labels `aboutTitle`, `aboutVersion`, `aboutServerVersion`, `aboutLicence`, `aboutSource`, `loading`, `unavailable`, `opensInNewTab` in the English, Russian and Ukrainian catalogues.
- Token alias `--pw-danger-bg` (host `--danger-bg`, else a tint of the danger colour).

### Changed

- `AccountDataSection` renders in the grouped style (an accent export row and a bold danger delete row in a `SettingsGroup`) instead of two bordered buttons in a card. Props and behaviour are unchanged; the classes `pw-data*`, `pw-btn--danger-outline` use is gone from it (`pw-btn` and its modifiers stay for dialogs).
- `SettingsPanel` puts the language row in a `SettingsGroup`.
- Removed the unused stylesheet classes `pw-card`, `pw-row`, `pw-row-label` and `pw-data*` (apps that styled their own markup with them must use their own classes).

## [0.3.4]

### Added

- Sign-in screen pieces the apps had each copied: `SessionEndedNotice` (an alert that the session has ended, shown only after `markSessionEnded()` was called for someone who was signed in; `useSessionEnded`, `resetSessionEnded` for tests), `SignInLink` (the link that starts the sign-in, the app styles it with its own `className`), the constant `SIGN_IN_PATH` (`/oauth2/authorization/idp`) and `safeRedirect(url)` (follows an end-session address only when it is http(s) or a path of this origin, else `/`).
- Labels `signIn` and `sessionEnded` in the English, Russian and Ukrainian catalogues.
- None of these makes a network call; what asks the server (`/me`, logout) stays in the apps.

## [0.3.3]

### Changed

- `Avatar` asks GitHub for a picture sized to the tile (`s` = 2 x size, exported helper `sizedAvatarUrl`) instead of the full-size one, shows the letter tile while the picture loads, and retries a failed load once before keeping the tile (a transient error no longer needs a page refresh).

## [0.3.2]

### Changed

- **Renamed:** the package is `@javanix-portal/widgets` now (it was `@davydov-vyacheslav/widgets` up to 0.3.1). The repository moved to the organization `javanix-portal` (`javanix-portal/ui-widgets`) and GitHub Packages ties the npm scope to the owner, so the scope had to follow. Apps change the dependency name, the imports (`@javanix-portal/widgets`, `@javanix-portal/widgets/styles.css`, `@javanix-portal/widgets/apps.schema.json`) and the scope line of their `.npmrc` (`@javanix-portal:registry=https://npm.pkg.github.com`). No change to the components or their API.
- The gallery moved to <https://javanix-portal.github.io/ui-widgets/>.

## [0.3.1]

### Added

- `NavItem.badge?: number | boolean`: a status mark on a navigation entry. A positive number is a count pill at the end of the row (`99+` above 99), `true` is a plain dot (a group with something inside, its sections carry the counts), `0`, `false` and `undefined` show nothing. The collapsed rail shows a dot on the icon for any mark.
- `NavItem.badgeLabel?: string`: the spoken text of the mark, added to the accessible name; the mark itself is hidden from assistive technology.
- Gallery: the demo navigation carries badges (group dot, `3`, `99+`).

### Changed

- The current navigation entry no longer has the accent bracket on its left edge (tree, rail and flyout); the soft fill and the accent colour remain.
- Sections of a group are indented inside the row, so the hover and current fill start at the same left edge as the group's.
- A row without an icon steps its text in slightly instead of hugging the edge.

### Fixed

- Collapsed rail: the group flyout could open away from its icon, at the top of the page or of its container. Its coordinates are now taken relative to its containing block (a `contain: layout` or `transform` ancestor, as in the gallery boxes) and no longer reuse the position of the previous opening, which made it jump on every second opening.
- Collapsed rail: keyboard focus did not move into the flyout when it opened (the browser refused it while the menu was still hidden), so Escape and the arrow keys did nothing after a mouse click. Focus now moves once the flyout is placed.
- The flyout fades in without a moving transform (the move skewed the position measurement).

## [0.3.0]

Added, extracted from the copies that the sibling apps kept (two apps had identical copies; the third has its own design for dialogs and keeps it, see TODO.md):

- `Dialog`: modal sheet (bottom sheet on phones, centred from 640px), rendered into `body`, page behind inert, focus in and back to the opener, Escape.
- `ConfirmDialog`: a `Dialog` for destructive actions (Cancel first, busy, error).
- `inertOutside` (reference counted), the helper behind `Dialog`.
- `Avatar` (picture or letter tile, falls back when the picture fails to load) and `initials`; `ProfileMenu` uses it, which answers the open ask "avatar `onError` fallback".
- `Link` and `isPlainLeftClick`: an anchor routed through the app's `onNavigate`.
- `createCsrfMiddleware`, `readCookie`, `CSRF_COOKIE`, `CSRF_HEADER`: the CSRF header on unsafe requests and the 401 hook for `openapi-fetch`, with no dependency on it.
- `AccountDataSection`: export and delete-account block with a confirmation, texts from `Labels`.
- `Labels`: `cancel`, `dataTitle`, `exportData`, `exporting`, `deleteAccount`, `deleteAccountTitle`, `deleteAccountConfirm`, `genericError` (en, ru, uk).
- Styles: `pw-btn`, `pw-btn--danger`, `pw-btn--danger-outline`, the dialog classes, the tokens `--pw-danger` and `--pw-on-danger` (from `--danger` and `--danger-fg`).

Changed: `ProfileMenu` shows the letter tile when its picture fails to load.

Nothing is removed or renamed. The new `Labels` keys have English defaults.
