import { describe, expect, it, vi } from "vitest";
import { applyStyleGuide, styleGuide } from "./styleGuide";

describe("styleGuide", () => {
  it("defines primary and secondary colors", () => {
    expect(styleGuide.colors.primary).toMatch(/^#/);
    expect(styleGuide.colors.secondary).toMatch(/^#/);
  });

  it("applies primary and secondary colors as CSS variables", () => {
    const setProperty = vi.fn();

    applyStyleGuide({ setProperty }, styleGuide);

    expect(setProperty).toHaveBeenCalledWith("--color-primary", styleGuide.colors.primary);
    expect(setProperty).toHaveBeenCalledWith("--color-secondary", styleGuide.colors.secondary);
  });
});
