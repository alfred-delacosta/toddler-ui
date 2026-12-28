import { css } from "lit";

export const toyReset = css`
  :host {
    box-sizing: border-box;
    font-family: var(--tui-font, "Fredoka", "Nunito", sans-serif);
    color: var(--tui-ink, #1b1b2f);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :focus-visible {
    outline: 4px solid var(--tui-focus, #0d47a1);
    outline-offset: 3px;
  }
`;

export const colorMap: Record<string, { bg: string; fg: string; rim: string }> = {
  red: { bg: "var(--tui-red)", fg: "var(--tui-on-deep)", rim: "#8e1c1c" },
  pink: { bg: "var(--tui-pink)", fg: "var(--tui-on-deep)", rim: "#880e4f" },
  orange: { bg: "var(--tui-orange)", fg: "var(--tui-on-bright)", rim: "#e65100" },
  yellow: { bg: "var(--tui-yellow)", fg: "var(--tui-on-bright)", rim: "#f57f17" },
  lime: { bg: "var(--tui-lime)", fg: "var(--tui-on-bright)", rim: "#558b2f" },
  green: { bg: "var(--tui-green)", fg: "var(--tui-on-deep)", rim: "#1b5e20" },
  teal: { bg: "var(--tui-teal)", fg: "var(--tui-on-deep)", rim: "#004d40" },
  sky: { bg: "var(--tui-sky)", fg: "var(--tui-on-deep)", rim: "#01579b" },
  blue: { bg: "var(--tui-blue)", fg: "var(--tui-on-deep)", rim: "#0d47a1" },
  purple: { bg: "var(--tui-purple)", fg: "var(--tui-on-deep)", rim: "#4a148c" },
  cream: { bg: "var(--tui-cream)", fg: "var(--tui-ink)", rim: "#d7c7a1" },
  white: { bg: "var(--tui-plastic)", fg: "var(--tui-ink)", rim: "#c5d0ea" },
};

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function playTapSound(): void {
  if (document.documentElement.dataset.tuiSound !== "on") return;
  if (prefersReducedMotion()) return;
  const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = 520;
  gain.gain.value = 0.04;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.08);
}
