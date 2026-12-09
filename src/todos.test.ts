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
  it("renames only the chosen item", () => {
    const list = addTodo(addTodo([], "a"), "b");

    expect(renameTodo(list, 2, "b2").map((t) => t.title)).toEqual(["a", "b2"]);
  });

  it("trims the new title", () => {
    const list = addTodo(addTodo([], "a"), "b");

    expect(renameTodo(list, 2, "  b2  ").map((t) => t.title)).toEqual(["a", "b2"]);
  });

  it("keeps the old title when the new title is blank", () => {
    const list = addTodo(addTodo([], "a"), "b");

    expect(renameTodo(list, 2, "   ").map((t) => t.title)).toEqual(["a", "b"]);
  });

  it("returns the same list reference when the new title is blank", () => {
    const list = addTodo(addTodo([], "a"), "b");

    expect(renameTodo(list, 2, "   ")).toBe(list);
  });

  it("returns the same list reference when the title is unchanged", () => {
    const list = addTodo(addTodo([], "a"), "b");

    expect(renameTodo(list, 2, "b")).toBe(list);
  });

  it("returns the same list reference when the id doesn't exist", () => {
    const list = addTodo(addTodo([], "a"), "b");

    const result = renameTodo(list, 999, "c");
    expect(result).toBe(list);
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
