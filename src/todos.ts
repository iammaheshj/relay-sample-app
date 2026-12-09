// Pure list logic, kept apart from the UI so it can be unit tested.

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export function addTodo(todos: Todo[], title: string): Todo[] {
  const trimmed = title.trim();
  if (!trimmed) return todos;
  const id = todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  return [...todos, { id, title: trimmed, done: false }];
}

export function toggleTodo(todos: Todo[], id: number): Todo[] {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return todos;

  const todo = todos[index];
  const updated = { ...todo, done: !todo.done };

  return [...todos.slice(0, index), updated, ...todos.slice(index + 1)];
}

export function removeTodo(todos: Todo[], id: number): Todo[] {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return todos;
  return [...todos.slice(0, index), ...todos.slice(index + 1)];
}

export function remaining(todos: Todo[]): number {
  return todos.filter((t) => !t.done).length;
}
