import { describe, expect, it } from "vitest";
import { contrastRatio, parseColor, wcagLevel } from "./contrast";

describe("contrast", () => {
  it("parses hex and rgb()", () => {
    expect(parseColor("#fff")).toEqual([255, 255, 255]);
    expect(parseColor("#3a4ee0")).toEqual([58, 78, 224]);
    expect(parseColor("rgb(10, 12, 15)")).toEqual([10, 12, 15]);
    expect(parseColor("nonsense")).toBeNull();
  });

  it("matches the WCAG reference values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it("is symmetric", () => {
    expect(contrastRatio("#123456", "#fedcba")).toBeCloseTo(contrastRatio("#fedcba", "#123456")!, 10);
  });

  it("grades ratios", () => {
    expect(wcagLevel(7.2)).toBe("AAA");
    expect(wcagLevel(4.6)).toBe("AA");
    expect(wcagLevel(3.1)).toBe("AA large");
    expect(wcagLevel(2)).toBe("Fail");
  });
});

// Guards the site's own palette: every text token must pass AA on its background.
describe("design tokens", () => {
  const pairs: Record<string, [string, string][]> = {
    light: [
      ["#121417", "#f6f6f3"],
      ["#4d545c", "#f6f6f3"],
      ["#6b727b", "#ffffff"],
      ["#3a4ee0", "#ffffff"],
    ],
    dark: [
      ["#e9ecef", "#0a0c0f"],
      ["#a3acb6", "#0a0c0f"],
      ["#7f8994", "#12161b"],
      ["#8b9bff", "#0a0c0f"],
    ],
  };
  for (const [theme, list] of Object.entries(pairs)) {
    it.each(list)(`${theme}: %s on %s passes AA`, (fg, bg) => {
      expect(contrastRatio(fg, bg)!).toBeGreaterThanOrEqual(4.5);
    });
  }
});
