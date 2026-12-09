# Demo tasks

User stories for demoing the sample app. They cover the to-do list (`src/todos.ts`) and the
Users form (`src/users.ts`). Each has acceptance criteria that can become Playwright scenarios.

## Simple

### 1. Edit a to-do title
*As a user, I want to rename a to-do so I can fix typos.*
- An "Edit" button, named per item, turns the title into a labelled input.
- Saving updates the title.
- A blank title is rejected and the old title is kept.

### 2. Clear completed to-dos
*As a user, I want one button to remove all done items.*
- "Clear completed" removes only checked items.
- The button is disabled when none are done.
- The "left to do" count is unchanged.

### 3. Prevent duplicate to-dos
*As a user, I don't want to add the same item twice.*
- Case-insensitive, trimmed comparison.
- Shows an alert, "Item already exists", and doesn't add it.

### 4. Delete a user
*As an admin, I want to remove a user I added by mistake.*
- Each user has a "Delete <name>" button.
- The user leaves the list and their email can be reused.

### 5. Show a user count
*As an admin, I want to see how many users exist.*
- A status line reads "N users", with "No users yet" when the list is empty.

## Medium

### 6. Filter to-dos
*As a user, I want to view All, Active, or Completed items.*
- Three filter buttons, with the current one marked `aria-pressed`.
- The "left to do" count always reflects all items.
- A pure `filterTodos` function in `src/todos.ts` with unit tests.

### 7. Persist data across reloads
*As a user, I don't want to lose my list when I refresh.*
- To-dos and users are saved to `localStorage`.
- They are restored on load.
- Corrupt stored data falls back to an empty list.

### 8. Search users
*As an admin, I want to find users by name or email.*
- A labelled "Search users" input filters the list live, case-insensitively.
- A "No matching users" message appears when nothing matches.

### 9. Edit a user
*As an admin, I want to correct a user's name or email.*
- The same validation rules as create apply: required fields, valid format, and the email can't duplicate another user's.
- Keeping your own email unchanged is allowed.

### 10. Due dates and overdue highlighting for to-dos
*As a user, I want to set a due date so I can see what's late.*
- An optional labelled "Due date" input.
- Overdue, not-done items show "Overdue" text, not only colour, for accessibility.
- Items sort by due date, with undated items last.

## Suggested demo pairs
- Quick: stories 1 and 3.
- Medium: stories 6 and 7.
- Users flow: stories 8 and 9.
