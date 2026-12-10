import { describe, expect, it } from "vitest";
import { createUser, errorMessage, removeUser } from "./users";

describe("createUser", () => {
  it("creates a user with normalized values", () => {
    const result = createUser([], " Ada ", " ADA@EXAMPLE.COM ");
    expect(result).toEqual({ user: { name: "Ada", email: "ada@example.com" } });
  });

  it("requires name", () => {
    const result = createUser([], " ", "ada@example.com");
    expect(errorMessage(result.error!)).toBe("Name is required");
  });

  it("requires email", () => {
    const result = createUser([], "Ada", " ");
    expect(errorMessage(result.error!)).toBe("Email is required");
  });

  it("rejects invalid email", () => {
    const result = createUser([], "Ada", "not-an-email");
    expect(errorMessage(result.error!)).toBe("Email is invalid");
  });

  it("rejects duplicate email", () => {
    const existing = [{ name: "Ada Lovelace", email: "ada@example.com" }];
    const result = createUser(existing, "Ada", "ADA@EXAMPLE.COM");
    expect(errorMessage(result.error!)).toBe("Email already exists");
  });
});

describe("removeUser", () => {
  it("removes only the selected user", () => {
    const users = [
      { name: "Ada Lovelace", email: "ada@example.com" },
      { name: "Grace Hopper", email: "grace@example.com" },
    ];

    expect(removeUser(users, "grace@example.com")).toEqual([
      { name: "Ada Lovelace", email: "ada@example.com" },
    ]);
  });

  it("is a no-op when given an empty email", () => {
    const users = [{ name: "Ada Lovelace", email: "ada@example.com" }];
    expect(removeUser(users, "  ")).toBe(users);
  });

  it("allows a deleted user's normalized email to be reused", () => {
    const existing = [
      { name: "Alex Smith", email: "alex@example.com" },
      { name: "Ada Lovelace", email: "ada@example.com" },
    ];

    const afterDelete = removeUser(existing, "  ALEX@EXAMPLE.COM  ");

    const result = createUser(afterDelete, "Alex Jones", "alex@example.com");
    expect(result).toEqual({ user: { name: "Alex Jones", email: "alex@example.com" } });
  });
});
