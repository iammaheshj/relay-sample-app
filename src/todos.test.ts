import { describe, expect, it } from "vitest";
import { addTodo, remaining, removeTodo, renameTodo, toggleTodo } from "./todos";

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
  it("updates only the chosen item's title, trims whitespace, and preserves id/done", () => {
    const list = [
      { id: 1, title: "a", done: false },
      { id: 2, title: "b", done: true },
    ];

    expect(renameTodo(list, 2, "  Buy milk  ")).toEqual([
      { id: 1, title: "a", done: false },
      { id: 2, title: "Buy milk", done: true },
    ]);
  });

  it("rejects a blank title and keeps the old list", () => {
    const list = [
      { id: 1, title: "Book flights", done: false },
      { id: 2, title: "Pay rent", done: false },
    ];

    expect(renameTodo(list, 1, "   ")).toBe(list);
  });

  it("returns the original list if the title does not change", () => {
    const list = [
      { id: 1, title: "Pay rent", done: false },
      { id: 2, title: "Buy milk", done: false },
    ];

    expect(renameTodo(list, 1, " Pay rent ")).toBe(list);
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
