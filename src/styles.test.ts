import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

function readStylesheet() {
  const path = fileURLToPath(new URL("./styles.css", import.meta.url));
  return readFileSync(path, "utf8");
}

describe("style guide", () => {
  it("defines primary and secondary colors as shared tokens", () => {
    const css = readStylesheet();

    expect(css).toContain("--color-primary:");
    expect(css).toContain("--color-secondary:");
  });
});
