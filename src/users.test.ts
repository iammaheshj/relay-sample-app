import { describe, expect, it } from "vitest";
import { createUser, errorMessage, removeUser } from "./users";

describe("createUser", () => {
  it("creates a user with normalized values", () => {
    const result = createUser([], "  Ada Lovelace  ", "  ADA@EXAMPLE.COM  ");
    expect(result).toEqual({ user: { name: "Ada Lovelace", email: "ada@example.com" } });
  });

  it("rejects a blank name", () => {
    const result = createUser([], "   ", "ada@example.com");
    expect(result).toEqual({ error: "NAME_REQUIRED" });
    expect(errorMessage(result.error!)).toBe("Name is required");
  });

  it("rejects a blank email", () => {
    const result = createUser([], "Ada Lovelace", "   ");
    expect(result).toEqual({ error: "EMAIL_REQUIRED" });
    expect(errorMessage(result.error!)).toBe("Email is required");
  });

  it("rejects an invalid email", () => {
    const result = createUser([], "Ada Lovelace", "not-an-email");
    expect(result).toEqual({ error: "EMAIL_INVALID" });
    expect(errorMessage(result.error!)).toBe("Email is invalid");
  });

  it("rejects duplicate normalized emails", () => {
    const existing = [{ name: "Ada Lovelace", email: "ada@example.com" }];
    const result = createUser(existing, "Ada Lovelace", " ADA@EXAMPLE.COM ");
    expect(result).toEqual({ error: "EMAIL_EXISTS" });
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
