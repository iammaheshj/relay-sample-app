import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("styles.css", () => {
  it("defines primary and secondary color tokens in :root", () => {
    const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");

    const rootBlockMatch = css.match(/:root\s*{[^}]*}/s);
    expect(rootBlockMatch, "Expected a :root token block").not.toBeNull();

    const rootBlock = rootBlockMatch?.[0] ?? "";

    expect(rootBlock).toMatch(/^\s*--color-primary:\s*[^;]+;/m);
    expect(rootBlock).toMatch(/^\s*--color-secondary:\s*[^;]+;/m);
  });
});
