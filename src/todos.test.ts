import { describe, expect, it } from "vitest";
import { addTodo, remaining, removeTodo, toggleTodo } from "./todos";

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

  it("returns the same array instance when ignoring a blank title", () => {
    const list = addTodo([], "a");
    expect(addTodo(list, "   ")).toBe(list);
  });
});

describe("toggleTodo and removeTodo", () => {
  const list = addTodo(addTodo([], "a"), "b");

  it("marks only the chosen item done", () => {
    expect(toggleTodo(list, 2).map((t) => t.done)).toEqual([false, true]);
  });

  it("returns the same array when toggling an unknown id", () => {
    const result = toggleTodo(list, 999);
    expect(result).toEqual(list);
    expect(result).toBe(list);
  });

  it("removes only the chosen item", () => {
    expect(removeTodo(list, 1).map((t) => t.title)).toEqual(["b"]);
  });

  it("returns the same array when removing an unknown id", () => {
    const result = removeTodo(list, 999);
    expect(result).toEqual(list);
    expect(result).toBe(list);
  });

  it("counts items left to do", () => {
    expect(remaining(toggleTodo(list, 1))).toBe(1);
  });

  it("counts all items left when none are complete", () => {
    expect(remaining(list)).toBe(2);
  });
});
