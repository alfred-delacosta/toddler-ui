import { describe, expect, it } from "vitest";
import { iconSvg } from "./icons";

describe("toddler-ui icons", () => {
  it("returns an svg for save", () => {
    expect(iconSvg("save")).toContain("<svg");
  });
});
