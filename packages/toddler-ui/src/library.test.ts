import { describe, expect, it } from "vitest";
import { ICON_NAMES, iconEmoji, iconSvg } from "./icons";

function lum(hex: string): number {
  const n = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(a: string, b: string): number {
  const L1 = lum(a);
  const L2 = lum(b);
  const hi = Math.max(L1, L2);
  const lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}

const toy = {
  red: "#d32f2f",
  pink: "#c2185b",
  orange: "#c2410c",
  yellow: "#f9a825",
  lime: "#7cb342",
  green: "#2e7d32",
  teal: "#00796b",
  sky: "#0277bd",
  blue: "#1565c0",
  purple: "#7b1fa2",
  cream: "#fff8e8",
  plastic: "#ffffff",
  bg: "#dff4ff",
  ink: "#1b1b2f",
  muted: "#3d4a66",
  error: "#c62828",
  white: "#ffffff",
};

const high = {
  red: "#b71c1c",
  pink: "#880e4f",
  orange: "#bf360c",
  yellow: "#f9a825",
  lime: "#7cb342",
  green: "#1b5e20",
  teal: "#004d40",
  sky: "#01579b",
  blue: "#0d47a1",
  purple: "#4a148c",
  white: "#ffffff",
  black: "#000000",
};

const deep = ["red", "pink", "orange", "green", "teal", "sky", "blue", "purple"] as const;

describe("toddler-ui icons", () => {
  it("returns an emoji for save", () => {
    expect(iconSvg("save")).toContain("💾");
  });

  it("maps every icon name to an emoji", () => {
    for (const name of ICON_NAMES) {
      expect(iconEmoji(name).length).toBeGreaterThan(0);
      expect(iconSvg(name)).toContain("tui-emoji");
    }
  });
});

describe("508 contrast", () => {
  it("keeps white text on deep toy colors at 4.5:1 or better", () => {
    for (const name of deep) {
      expect(contrast(toy[name], toy.white)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("uses ink text on bright yellow, lime, cream, and white", () => {
    expect(contrast(toy.yellow, toy.ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.lime, toy.ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.cream, toy.ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.plastic, toy.ink)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps body text, links, and muted text readable on the page", () => {
    expect(contrast(toy.ink, toy.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.muted, toy.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.blue, toy.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(toy.error, toy.bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps high-contrast deep fills readable with white text", () => {
    for (const name of deep) {
      expect(contrast(high[name], high.white)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps high-contrast yellow and lime readable with black text", () => {
    expect(contrast(high.yellow, high.black)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(high.lime, high.black)).toBeGreaterThanOrEqual(4.5);
  });
});
