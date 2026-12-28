import "./components/icon";
import "./components/button";
import "./components/layout";
import "./components/card";
import "./components/form";
import "./components/nav";
import "./components/data";
import "./components/feedback";
import "./components/text";

export * from "./components/layout";
export * from "./components/nav";
export * from "./components/data";
export * from "./components/text";
export * from "./components/feedback";
export * from "./components/form";
export * from "./components/card";
export * from "./components/button";

export { iconSvg, iconEmoji, ICON_NAMES } from "./icons";
export type { IconName } from "./icons";
export { TuiButton } from "./components/button";
export { TuiIcon } from "./components/icon";
export { TuiTextField } from "./components/form";
export { TuiDialog } from "./components/feedback";
export { TuiCard, TuiTile } from "./components/card";

export function setToddlerMode(mode: "adult" | "toddler"): void {
  document.documentElement.dataset.tuiMode = mode;
}

export function setHighContrast(on: boolean): void {
  document.documentElement.dataset.tuiContrast = on ? "high" : "toy";
}

export function setTapSounds(on: boolean): void {
  document.documentElement.dataset.tuiSound = on ? "on" : "off";
}
