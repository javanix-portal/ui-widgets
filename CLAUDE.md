# Contributor instructions

[README](README.md) owns component usage, package access and commands. [apps.json](docs/apps-json.md) owns the runtime
schema/cache contract. Public exports are src/index.ts; the package entry is src/lib.ts. Track open work in TODO.md.

- Keep React/ReactDOM as external peers. Components do not own app data, authentication, routing or language state.
- Shared shell/network/storage/ARIA semantics are documented in README and apps-json; do not repeat per-app integration diaries here.
- All component text uses Labels; update en/ru/uk catalogues together. Keep the pw- CSS prefix and host-token defaults.
- Preserve the disclosure/menu/modal accessibility patterns and reduced-motion behaviour.
- Tests use fireEvent; use setWide from src/test/viewport.ts and injectable fetchImpl rather than assuming jsdom matchMedia or stubbing global fetch.
- Keep changes within package responsibilities; app-specific navigation, styles and settings belong to the app.

## Build/test gotchas


- In library mode Vite emits `dist/styles.css` only because the build entry `src/lib.ts` imports `./styles.css`; the JS does not import it, so consumers must `import '@scope/widgets/styles.css'` themselves. Keep the CSS import out of `src/index.ts`: `tsc` copies side-effect imports into `dist/index.d.ts`, where consumers (without `skipLibCheck`) fail with TS2882. `tsconfig.build.json` excludes `lib.ts`; the playground imports the stylesheet itself.
- Types are emitted by `tsc -p tsconfig.build.json` after `vite build` (no `vite-plugin-dts`); `tsconfig.build.json` excludes tests.
- Testing Library does not treat `inert` as hidden: with the drawer open there are two "...navigation" buttons (header and drawer), so scope queries (`within(banner)`, `within(dialog)`).
- A click on an `href` link in jsdom logs "Not implemented: navigation"; call `event.preventDefault()` in the `onNavigate` of the test.
- `SideNav` resets the user's open/close choices when `activeId` changes (the active item is never hidden); that is done with state adjusted during render, because the react-hooks lint rules forbid setting state in an effect.
- `version` in `package.json` is the placeholder `0.0.0`; `publish.yml` stamps the version from the tag. Do not bump it by hand.


Release mechanics: [internal-ci](https://github.com/javanix-portal/internal-ci/blob/main/docs/release.md).

Shared Claude roles: [product agents](https://github.com/javanix-portal/infrastructure/blob/main/docs/agents.md).
