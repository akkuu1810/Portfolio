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

describe("oklch", () => {
  it("parses oklch() to sRGB", () => {
    expect(parseColor("oklch(100% 0 0)")).toEqual([255, 255, 255]);
    expect(parseColor("oklch(0% 0 0)")).toEqual([0, 0, 0]);
    expect(parseColor("oklch(0.5 0 0)")).toEqual([99, 99, 99]);
  });
});

// Guards the Studio palette in globals.css / tokens.css: every text pair passes AA.
describe("studio tokens", () => {
  const pairs: Record<string, [string, string][]> = {
    light: [
      ["oklch(16% 0.032 250)", "oklch(97.2% 0.006 215)"],
      ["oklch(34% 0.022 245)", "oklch(97.2% 0.006 215)"],
      ["oklch(49% 0.018 240)", "oklch(99% 0.004 215)"],
      ["oklch(16% 0.032 250)", "oklch(68% 0.172 50)"],
    ],
    dark: [
      ["oklch(94% 0.008 215)", "oklch(17% 0.014 215)"],
      ["oklch(82% 0.012 220)", "oklch(17% 0.014 215)"],
      ["oklch(70% 0.014 228)", "oklch(20% 0.015 215)"],
      ["oklch(16% 0.032 250)", "oklch(75% 0.14 50)"],
    ],
  };
  for (const [theme, list] of Object.entries(pairs)) {
    it.each(list)(`${theme}: %s on %s passes AA`, (fg, bg) => {
      expect(contrastRatio(fg, bg)!).toBeGreaterThanOrEqual(4.5);
    });
  }
});
