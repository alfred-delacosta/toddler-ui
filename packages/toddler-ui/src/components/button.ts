import { LitElement, css, html, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { iconSvg, type IconName } from "../icons";
import { colorMap, playTapSound, toyReset } from "../shared";

export class TuiButton extends LitElement {
  static properties = {
    variant: { type: String },
    color: { type: String },
    icon: { type: String },
    href: { type: String },
    disabled: { type: Boolean, reflect: true },
    type: { type: String },
    block: { type: Boolean, reflect: true },
    iconOnly: { type: Boolean, attribute: "icon-only", reflect: true },
    label: { type: String },
    current: { type: Boolean, reflect: true },
  };

  static styles = [
    toyReset,
    css`
      :host {
        display: inline-flex;
      }

      :host([block]) {
        display: flex;
        width: 100%;
      }

      button,
      a {
        appearance: none;
        border: 4px solid var(--tui-ink, #1b1b2f);
        min-height: var(--tui-control, 60px);
        min-width: var(--tui-control, 60px);
        padding: 10px 22px;
        border-radius: var(--tui-radius, 28px);
        background: var(--bg);
        color: var(--fg);
        box-shadow: var(--tui-shadow, 0 8px 0 rgba(26, 35, 126, 0.28)), inset 0 3px 0 rgba(255, 255, 255, 0.45);
        font: 800 var(--tui-text-lg, 1.45rem) / 1.1 var(--tui-font, sans-serif);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        text-decoration: none;
        cursor: pointer;
        width: 100%;
        transition: transform var(--tui-dur, 180ms) var(--tui-ease, ease), box-shadow var(--tui-dur, 180ms) var(--tui-ease, ease);
      }

      :host([icon-only]) button,
      :host([icon-only]) a {
        padding: 10px;
        border-radius: 50%;
      }

      button:active,
      a:active,
      :host([current]) button,
      :host([current]) a {
        transform: translateY(5px);
        box-shadow: var(--tui-shadow-press, 0 2px 0 rgba(26, 35, 126, 0.28));
      }

      :host([current]) button,
      :host([current]) a {
        border-width: 6px;
      }

      :host([current]) .label {
        text-decoration: underline;
        text-decoration-thickness: 4px;
        text-underline-offset: 6px;
      }

      button:disabled {
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .label-toddler {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }

      .icon,
      .tui-emoji {
        font-size: 1.35em;
        line-height: 1;
        font-family: "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif;
      }
    `,
  ];

  variant = "solid";
  color = "sky";
  icon: IconName | "" = "";
  href = "";
  disabled = false;
  type: "button" | "submit" | "reset" = "button";
  block = false;
  iconOnly = false;
  label = "";
  current = false;

  constructor() {
    super();
    this.variant = "solid";
    this.color = "sky";
    this.icon = "";
    this.href = "";
    this.disabled = false;
    this.type = "button";
    this.block = false;
    this.iconOnly = false;
    this.label = "";
    this.current = false;
  }

  private colors() {
    return colorMap[this.color] ?? colorMap.sky;
  }

  private onPress() {
    playTapSound();
    if (this.type === "submit") {
      this.closest("form")?.requestSubmit();
    }
  }

  render() {
    const palette = this.colors();
    const toddler = document.documentElement.dataset.tuiMode === "toddler";
    const hideLabel = this.iconOnly || (toddler && Boolean(this.icon));
    const accessible = this.label || undefined;
    const content = html`
      ${this.icon ? html`<span class="icon">${unsafeHTML(iconSvg(this.icon as IconName))}</span>` : null}
      <span class=${hideLabel ? "label-toddler" : "label"}><slot></slot></span>
    `;

    const style = `--bg:${palette.bg};--fg:${palette.fg};`;
    const current = this.current ? "page" : nothing;

    if (this.href) {
      return html`<a href=${this.href} style=${style} aria-label=${accessible ?? ""} aria-current=${current}>${content}</a>`;
    }

    return html`
      <button
        style=${style}
        type=${this.type}
        ?disabled=${this.disabled}
        aria-label=${accessible ?? ""}
        aria-current=${current}
        @click=${this.onPress}
      >
        ${content}
      </button>
    `;
  }
}

customElements.define("tui-button", TuiButton);

export class TuiButtonGroup extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        flex-wrap: wrap;
        gap: var(--tui-gap, 12px);
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-button-group", TuiButtonGroup);

export class TuiFab extends TuiButton {
  constructor() {
    super();
    this.iconOnly = true;
    this.color = "pink";
  }
}

customElements.define("tui-fab", TuiFab);
