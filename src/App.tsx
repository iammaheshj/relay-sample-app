import { type FormEvent, useState } from "react";
import { addTodo, remaining, removeTodo, type Todo, toggleTodo } from "./todos";
import { createUser, errorMessage, type User } from "./users";

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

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

  return (
    <main className="app">
      <section className="section" aria-label="To-do">
        <h1>To-do</h1>
        <form onSubmit={submitTodo} className="formRow">
          <label htmlFor="new-todo">New item</label>
          <input id="new-todo" value={title} onChange={(e) => setTitle(e.target.value)} />
          <button type="submit">Add</button>
        </form>
        <ul aria-label="Items" className="list">
          {todos.map((todo) => (
            <li key={todo.id} className="listItem">
              <label className="todoLabel">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => setTodos((current) => toggleTodo(current, todo.id))}
                />
                <span className={todo.done ? "todoTitle todoTitleDone" : "todoTitle"}>
                  {todo.title}
                </span>
              </label>
              <button
                type="button"
                className="dangerButton"
                aria-label={`Delete ${todo.title}`}
                onClick={() => setTodos((current) => removeTodo(current, todo.id))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className="status">
          {remaining(todos)} left to do
        </p>
      </section>

      <section className="section" aria-label="Users">
        <h2>Users</h2>
        <form noValidate onSubmit={submitUser}>
          <div className="formRow">
            <label htmlFor="user-name">Name</label>
            <input id="user-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="formRow">
            <label htmlFor="user-email">Email</label>
            <input id="user-email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit">Create user</button>
          </div>
        </form>
        {userAlert ? (
          <p role="alert" className="alert">
            {userAlert}
          </p>
        ) : null}
        <ul aria-label="Users" className="list usersList">
          {users.map((u) => (
            <li key={u.email}>
              {u.name} ({u.email})
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
