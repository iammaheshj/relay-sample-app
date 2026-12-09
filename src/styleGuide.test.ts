import { describe, expect, it } from "vitest";
import { styleGuide } from "./styleGuide";

describe("styleGuide", () => {
  it("defines primary and secondary colors", () => {
    expect(styleGuide).toHaveProperty("colors.primary");
    expect(styleGuide).toHaveProperty("colors.secondary");

    // Keep validation permissive: we only require named tokens; values are implementation-defined.
    expect(styleGuide.colors.primary).toMatch(/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/);
    expect(styleGuide.colors.secondary).toMatch(/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/);
  });
});
