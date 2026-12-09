import { type FormEvent, useState } from "react";
import { createUser, errorMessage, type User } from "./users";
import { addTodo, remaining, removeTodo, renameTodo, type Todo, toggleTodo } from "./todos";

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [userAlert, setUserAlert] = useState<string | null>(null);

  function submitTodo(event: FormEvent) {
    event.preventDefault();
    setTodos((current) => addTodo(current, title));
    setTitle("");
  }

  function submitUser(event: FormEvent) {
    event.preventDefault();

    const result = createUser(users, name, email);
    if (result.error) {
      setUserAlert(errorMessage(result.error));
      return;
    }

    setUsers((current) => [...current, result.user]);
    setUserAlert(null);
  }

  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
  }

  function saveEditing() {
    if (editingId === null) return;

    // If the title is blank/whitespace-only, reject the change (keep the old title).
    // The UX here exits edit mode without applying changes.
    if (!editingTitle.trim()) {
      setEditingId(null);
      setEditingTitle("");
      return;
    }

    setTodos((current) => renameTodo(current, editingId, editingTitle));
    setEditingId(null);
    setEditingTitle("");
  }

  return (
    <main className="app">
      <h1>To-do</h1>
      <form onSubmit={submitTodo} className="todo-form">
        <label htmlFor="new-todo">New item</label>{" "}
        <input id="new-todo" value={title} onChange={(e) => setTitle(e.target.value)} />{" "}
        <button type="submit">Add</button>
      </form>
      <ul aria-label="Items" className="todo-list">
        {todos.map((todo) => {
          const isEditing = editingId === todo.id;
          const editTitleId = `edit-title-${todo.id}`;

          return (
            <li key={todo.id}>
              {isEditing ? (
                <div>
                  <label>
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => setTodos((current) => toggleTodo(current, todo.id))}
                    />{" "}
                    {/* Keep the current title text in the DOM while editing so listitem text filters remain stable. */}
                    <span className={todo.done ? "todo-title--done" : undefined}>{todo.title}</span>
                  </label>{" "}

                  <label htmlFor={editTitleId}>Edit title</label>{" "}
                  <input
                    id={editTitleId}
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                  />
                </div>
              ) : (
                <label>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => setTodos((current) => toggleTodo(current, todo.id))}
                  />{" "}
                  <span className={todo.done ? "todo-title--done" : undefined}>{todo.title}</span>
                </label>
              )}{" "}

              {isEditing ? (
                <button type="button" onClick={saveEditing}>
                  Save
                </button>
              ) : (
                <button type="button" aria-label={`Edit ${todo.title}`} onClick={() => startEditing(todo)}>
                  Edit
                </button>
              )}{" "}

              <button
                type="button"
                aria-label={`Delete ${todo.title}`}
                onClick={() => setTodos((current) => removeTodo(current, todo.id))}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status">{remaining(todos)} left to do</p>

      <hr />

      <h2>Users</h2>
      <form noValidate onSubmit={submitUser} className="user-form">
        <label htmlFor="user-name">Name</label>{" "}
        <input id="user-name" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="user-email">Email</label>{" "}
        <input id="user-email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <button type="submit">Create user</button>
      </form>
      {userAlert ? <p role="alert">{userAlert}</p> : null}
      <ul aria-label="Users" className="users-list">
        {users.map((u) => (
          <li key={u.email}>
            {u.name} ({u.email})
          </li>
        ))}
      </ul>
    </main>
  );
}
