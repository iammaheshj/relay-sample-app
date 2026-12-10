// Pure list logic, kept apart from the UI so it can be unit tested.

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export type TodoFilter = "all" | "active" | "completed";

export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case "all":
      return todos;
    case "active":
      return todos.filter((t) => !t.done);
    case "completed":
      return todos.filter((t) => t.done);
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

export function addTodo(todos: Todo[], title: string): Todo[] {
  const trimmed = title.trim();
  if (!trimmed) return todos;
  const id = todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  return [...todos, { id, title: trimmed, done: false }];
}

export function renameTodo(todos: Todo[], id: number, title: string): Todo[] {
  const trimmed = title.trim();
  if (!trimmed) return todos;

  let changed = false;
  const updated = todos.map((t) => {
    if (t.id !== id) return t;
    if (t.title === trimmed) return t;
    changed = true;
    return { ...t, title: trimmed };
  });

  return changed ? updated : todos;
}

export function toggleTodo(todos: Todo[], id: number): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(todos: Todo[], id: number): Todo[] {
  return todos.filter((t) => t.id !== id);
}

export function remaining(todos: Todo[]): number {
  return todos.filter((t) => !t.done).length;
}
