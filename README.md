# Relay sample app

A small to-do app for demonstrating Relay end to end. Copy this folder into a new GitHub
repository, push it to `main`, and check the **Relay checks** workflow passes.

```bash
npm install
npm test
npm run e2e
```

## To-dos

The app supports adding, completing, deleting, and renaming to-dos.

### Rename a to-do

Each item has an **Edit** button with an accessible name that includes the current title
(e.g. "Edit Pay rent"). Clicking **Edit** shows a text input labelled **Edit title** and a
**Save** button.

Saving trims whitespace. If the trimmed title is blank, the save is rejected and the
previous title remains unchanged.

The workflow uploads two artifacts that Relay reads: `relay-unit` (ESLint JSON and Vitest
JUnit) and `relay-e2e` (Playwright JUnit and HTML report). Any repository can work with
Relay by adding a workflow that uploads artifacts with the same names and files.
