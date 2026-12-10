import { type FormEvent, useState } from "react";
import { createUser, errorMessage, removeUser, type User } from "./users";
import {
  addTodo,
  filterTodos,
  remaining,
  removeTodo,
  renameTodo,
  type Todo,
  type TodoFilter,
  toggleTodo,
} from "./todos";

function emptyMessage(filter: TodoFilter): string {
  switch (filter) {
    case "all":
      return "No to-dos to show.";
    case "active":
      return "No active to-dos.";
    case "completed":
      return "No completed to-dos.";
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const [filter, setFilter] = useState<TodoFilter>("all");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [userAlert, setUserAlert] = useState<string | null>(null);

  const visibleTodos = filterTodos(todos, filter);

  function cancelEdit() {
    setEditingId(null);
    setEditTitle("");
  }

  function selectFilter(next: TodoFilter) {
    setFilter(next);

    if (editingId === null) return;

    const editingTodo = todos.find((t) => t.id === editingId);
    if (!editingTodo) {
      cancelEdit();
      return;
    }

    const stillVisible = filterTodos([editingTodo], next).length === 1;
    if (!stillVisible) cancelEdit();
  }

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

  return (
    <main className="app">
      <h1>To-do</h1>
      <form onSubmit={submitTodo} className="todo-form">
        <label htmlFor="new-todo">New item</label>{" "}
        <input id="new-todo" value={title} onChange={(e) => setTitle(e.target.value)} />{" "}
        <button type="submit">Add</button>
      </form>

      <fieldset>
        <legend>Show</legend>
        <label>
          <input
            type="radio"
            name="todo-filter"
            checked={filter === "all"}
            onChange={() => selectFilter("all")}
          />{" "}
          All
        </label>{" "}
        <label>
          <input
            type="radio"
            name="todo-filter"
            checked={filter === "active"}
            onChange={() => selectFilter("active")}
          />{" "}
          Active
        </label>{" "}
        <label>
          <input
            type="radio"
            name="todo-filter"
            checked={filter === "completed"}
            onChange={() => selectFilter("completed")}
          />{" "}
          Completed
        </label>
      </fieldset>

      <ul aria-label="Items" className="todo-list">
        {visibleTodos.map((todo) => {
          const isEditing = editingId === todo.id;
          const editInputId = `edit-title-${todo.id}`;

          return (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => {
                    const nextDone = !todo.done;
                    setTodos((current) => toggleTodo(current, todo.id));

                    if (editingId !== todo.id) return;

                    const willStillBeVisible =
                      filterTodos([{ ...todo, done: nextDone }], filter).length === 1;
                    if (!willStillBeVisible) cancelEdit();
                  }}
                />{" "}
                {isEditing ? null : (
                  <span className={todo.done ? "todo-title--done" : undefined}>{todo.title}</span>
                )}
              </label>{" "}

              {isEditing ? (
                <>
                  <label htmlFor={editInputId}>Edit title</label>{" "}
                  <input
                    id={editInputId}
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setTodos((current) => renameTodo(current, todo.id, editTitle));
                      cancelEdit();
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    aria-label={`Edit ${todo.title}`}
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditTitle(todo.title);
                    }}
                  >
                    Edit
                  </button>{" "}
                  <button
                    type="button"
                    aria-label={`Delete ${todo.title}`}
                    onClick={() => {
                      if (editingId === todo.id) cancelEdit();
                      setTodos((current) => removeTodo(current, todo.id));
                    }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ul>

      {visibleTodos.length === 0 ? (
        <p aria-live="polite" aria-atomic="true">
          {emptyMessage(filter)}
        </p>
      ) : null}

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
            <span>
              {u.name} ({u.email})
            </span>{" "}
            <button
              type="button"
              aria-label={`Delete ${u.name}`}
              onClick={() => setUsers((current) => removeUser(current, u.email))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
