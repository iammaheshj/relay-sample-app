# Relay sample app

A small to-do app for demonstrating Relay end to end. Copy this folder into a new GitHub
repository, push it to `main`, and check the **Relay checks** workflow passes.

```bash
npm install
npm test
npm run e2e
```

## UI styling / style guide

This app uses a small shared style guide (design tokens) defined in `src/styleGuide.ts`.
At startup (`src/main.tsx`), the app writes the tokens to CSS custom properties (for example
`--color-primary` and `--color-secondary`), which are consumed by the global stylesheet
`src/global.css`.

When changing UI styles, prefer updating tokens in `src/styleGuide.ts` and/or rules in
`src/global.css` rather than adding inline React `style={...}` attributes. This helps keep
styling consistent and avoids breaking accessibility-based selectors used by the Playwright
tests.

## CI artifacts

The workflow uploads two artifacts that Relay reads: `relay-unit` (ESLint JSON and Vitest
JUnit) and `relay-e2e` (Playwright JUnit and HTML report). Any repository can work with
Relay by adding a workflow that uploads artifacts with the same names and files.
