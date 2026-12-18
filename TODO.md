# Open widgets work

Reviewed against the current exports, components, styles, tests and release tags. The initial 0.3.0 release and application
integration already happened. Application-specific deployment/Actions package-access checks belong to each consuming repository.
This review did not exercise physical devices or assistive technology.

## Confirmed API and style gaps

These requests are recorded in RWX's shell design; the package owns the missing capability, while the app owns its current workaround.

- [ ] Expose contained-main scrolling and a `mainRef` from `AppShell`; its current props only support page scrolling.
- [ ] Pass `defaultExpandedIds` (or an agreed expand-all option) from `AppShell` to `SideNav`.
      The navigation component has the option, but the shell does not expose it.
- [ ] Scope `.pw :focus-visible` to widget chrome and place package CSS in an agreed cascade layer.
      The current global shell-descendant rule can override focus styles in application content.
- [ ] Complete main-content right/bottom safe-area handling and check landscape layout. Header/sidebar insets already exist;
      verify their interaction rather than adding them again.
- [ ] Make skip-to-main move focus without changing the URL. The current `href="#…"` conflicts with hash-router state.
- [ ] Preserve the mounted content tree when `hideChrome` toggles; the current alternate return tree remounts it.
- [ ] Export the existing `useWide` hook through `src/index.ts` if retaining the requested public responsive API.

Public CSS variables are already documented in [README](README.md). `pw-*` classes are explicitly internal;
changing that stability promise needs a separate API decision.

## Design, accessibility and device review

- [ ] Review spacing, header/nav alignment, accent colours and fallback app icons in the current consuming apps.
- [ ] Check disclosure/profile/drawer focus and return, sidebar rail/group flyouts and duplicate tooltip announcements
      with VoiceOver, TalkBack and NVDA. Verify drawer Tab containment in addition to the existing `inert`/Escape behaviour.
- [ ] Exercise Safari/WebKit popover focus/close behaviour on a real device.
- [ ] Check light/dark contrast, RTL and supported-locale overflow. Have the owner review package ru/uk wording.

## Deferred scope decisions

- RWX's confirmation dialog has different behaviour; adopting the shared dialog needs an explicit agreement on the missing semantics.
  Application field/button styles, form footers and i18n frameworks remain application-owned.
- Add locales, a language-name list, badges/tab-bar variants or a hairline token only when a consumer has an agreed requirement.
- The playground is the current visual-review tool. Add visual regression tooling if recurring regressions justify it.
