import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("styles.css", () => {
  it("defines primary and secondary color tokens", () => {
    const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");

    expect(css).toMatch(/--color-primary:\s*[^;]+;/);
    expect(css).toMatch(/--color-secondary:\s*[^;]+;/);
  });
});
