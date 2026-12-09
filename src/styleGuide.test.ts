import { describe, expect, it } from "vitest";
import { styleGuide } from "./styleGuide";

describe("styleGuide", () => {
  it("defines primary and secondary colors", () => {
    expect(styleGuide.colors.primary).toMatch(/^#/);
    expect(styleGuide.colors.secondary).toMatch(/^#/);
  });
});
