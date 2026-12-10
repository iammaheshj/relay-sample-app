# Relay sample app

A small to-do app for demonstrating Relay end to end. Copy this folder into a new GitHub
repository, push it to `main`, and check the **Relay checks** workflow passes.

## Run locally

Prerequisites: [Node.js](https://nodejs.org) 18 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser. The page has a to-do list and a Users form.

Other useful commands:

```bash
npm run build                  # type-check and build for production
npm run preview                # serve the production build on http://localhost:4173
npm run lint                   # ESLint
npm test                       # unit tests (Vitest)
npx playwright install chromium  # one-time, before the first e2e run
npm run e2e                    # end-to-end tests (Playwright)
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead.

## To-dos

The app supports adding, completing, deleting, renaming, and filtering to-dos. The **All**,
**Active**, and **Completed** filters are native radio buttons, with **All** selected by
default. Active shows incomplete to-dos; Completed shows completed to-dos. Changing the
filter does not change the total active-item count, which continues to show how many to-dos
are left to do. The selected filter stays in place when you add, edit, or complete a to-do.
When a filter has no matching items, a short message is shown.

### Rename a to-do

Each item has an **Edit** button with an accessible name that includes the current title
(e.g. "Edit Pay rent"). Clicking **Edit** shows a text input labelled **Edit title** and a
**Save** button.

Saving trims whitespace. If the trimmed title is blank, the save is rejected and the
previous title remains unchanged.

## Users

Each user in the Users list has a **Delete `<name>`** button. Selecting it immediately removes
the user from the list; the user's normalized email address can then be used to create another
user.

The workflow uploads two artifacts that Relay reads: `relay-unit` (ESLint JSON and Vitest
JUnit) and `relay-e2e` (Playwright JUnit and HTML report). Any repository can work with
Relay by adding a workflow that uploads artifacts with the same names and files.
