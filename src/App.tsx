import { type FormEvent, useState } from "react";
import { createUser, errorMessage, type User } from "./users";
import { addTodo, remaining, removeTodo, renameTodo, type Todo, toggleTodo } from "./todos";

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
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
    setEditingTodoId(todo.id);
    setEditingTitle(todo.title);
  }

  function saveEditing(todo: Todo) {
    const trimmed = editingTitle.trim();
    if (!trimmed) {
      setEditingTodoId(null);
      setEditingTitle("");
      return;
    }

    setTodos((current) => renameTodo(current, todo.id, trimmed));
    setEditingTodoId(null);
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
          const isEditing = todo.id === editingTodoId;
          const editTitleId = `edit-title-${todo.id}`;
          const toggleId = `toggle-todo-${todo.id}`;

          return (
            <li key={todo.id}>
              <input
                id={toggleId}
                aria-label={`Toggle ${todo.title}`}
                type="checkbox"
                checked={todo.done}
                onChange={() => setTodos((current) => toggleTodo(current, todo.id))}
              />{" "}
              {isEditing ? (
                <>
                  <label htmlFor={editTitleId}>Edit title</label>{" "}
                  <input
                    id={editTitleId}
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                  />{" "}
                  <button type="button" onClick={() => saveEditing(todo)}>
                    Save
                  </button>
                </>
              ) : (
                <label htmlFor={toggleId}>
                  <span className={todo.done ? "todo-title--done" : undefined}>{todo.title}</span>
                </label>
              )}{" "}

              <button
                type="button"
                aria-label={`Delete ${todo.title}`}
                onClick={() => setTodos((current) => removeTodo(current, todo.id))}
              >
                Delete
              </button>{" "}
              <button type="button" aria-label={`Edit ${todo.title}`} onClick={() => startEditing(todo)}>
                Edit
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
