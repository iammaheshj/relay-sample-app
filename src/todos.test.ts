import { describe, expect, it } from "vitest";
import { addTodo, filterTodos, remaining, removeTodo, renameTodo, toggleTodo } from "./todos";

describe("filterTodos", () => {
  const list = toggleTodo(addTodo(addTodo([], "Buy milk"), "Pay bill"), 2);

  it("returns all items for the all filter", () => {
    expect(filterTodos(list, "all").map((t) => t.title)).toEqual(["Buy milk", "Pay bill"]);
  });

  it("returns only items that are not done for the active filter", () => {
    expect(filterTodos(list, "active").map((t) => t.title)).toEqual(["Buy milk"]);
  });

  it("returns only items that are done for the completed filter", () => {
    expect(filterTodos(list, "completed").map((t) => t.title)).toEqual(["Pay bill"]);
  });

  it("can return an empty list when there are no matches", () => {
    expect(filterTodos(list, "completed").every((t) => !t.done)).toBe(false);
    expect(filterTodos(list, "active").every((t) => t.done)).toBe(false);

    const allDone = toggleTodo(toggleTodo(addTodo(addTodo([], "a"), "b"), 1), 2);
    expect(filterTodos(allDone, "active")).toEqual([]);
  });
});

describe("addTodo", () => {
  it("adds a trimmed item that isn't done", () => {
    expect(addTodo([], "  Pay rent ")).toEqual([{ id: 1, title: "Pay rent", done: false }]);
  });

  it("ignores a blank title", () => {
    expect(addTodo([], "   ")).toEqual([]);
  });

  it("gives each item a new id", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(list.map((t) => t.id)).toEqual([1, 2]);
  });
});

describe("renameTodo", () => {
  it("renames only the chosen item", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(renameTodo(list, 2, "b2").map((t) => t.title)).toEqual(["a", "b2"]);
  });

  it("trims the title before saving", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(renameTodo(list, 2, "  b2  ").map((t) => t.title)).toEqual(["a", "b2"]);
  });

  it("rejects a blank title and keeps the old title", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(renameTodo(list, 2, "   ")).toBe(list);
  });

  it("returns the same list when the id does not exist", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(renameTodo(list, 999, "b2")).toBe(list);
  });

  it("returns the same list when the title is unchanged", () => {
    const list = addTodo(addTodo([], "a"), "b");
    expect(renameTodo(list, 2, "b")).toBe(list);
  });
});

describe("toggleTodo and removeTodo", () => {
  const list = addTodo(addTodo([], "a"), "b");

  it("marks only the chosen item done", () => {
    expect(toggleTodo(list, 2).map((t) => t.done)).toEqual([false, true]);
  });

  it("removes only the chosen item", () => {
    expect(removeTodo(list, 1).map((t) => t.title)).toEqual(["b"]);
  });

  it("counts items left to do", () => {
    expect(remaining(toggleTodo(list, 1))).toBe(1);
  });
});
