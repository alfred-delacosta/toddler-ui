import { LitElement, css, html } from "lit";
import { colorMap, toyReset } from "../shared";

export class TuiCard extends LitElement {
  static properties = { color: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        background: var(--tui-surface, #fff);
        border: 5px solid var(--tui-ink, #1b1b2f);
        border-radius: var(--tui-radius-lg, 36px);
        box-shadow: var(--tui-shadow, 0 8px 0 rgba(26, 35, 126, 0.28));
        overflow: hidden;
      }
      .body {
        padding: 18px;
      }
      .banner {
        min-height: 12px;
        background: var(--banner, var(--tui-sky));
      }
    `,
  ];
  color = "sky";
  constructor() {
    super();
    this.color = "sky";
  }
  render() {
    const banner = (colorMap[this.color] ?? colorMap.sky).bg;
    return html`<div class="banner" style="--banner:${banner}"></div><div class="body"><slot></slot></div>`;
  }
}
customElements.define("tui-card", TuiCard);

export class TuiTile extends LitElement {
  static properties = {
    color: { type: String },
    href: { type: String },
    label: { type: String },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
      }
      a,
      button {
        width: 100%;
        min-height: 132px;
        border: 5px solid var(--tui-ink, #1b1b2f);
        border-radius: 28px;
        background: var(--bg);
        color: var(--fg);
        box-shadow: var(--tui-shadow);
        display: grid;
        place-items: center;
        gap: 8px;
        padding: 12px;
        text-decoration: none;
        font: 800 var(--tui-text, 1.2rem) / 1.2 var(--tui-font);
        cursor: pointer;
        overflow-wrap: anywhere;
        text-align: center;
      }
      a:active,
      button:active {
        transform: translateY(4px);
        box-shadow: var(--tui-shadow-press);
      }
      .pic {
        font-size: 2.4rem;
      }
    `,
  ];
  color = "yellow";
  href = "";
  label = "";
  constructor() {
    super();
    this.color = "yellow";
    this.href = "";
    this.label = "";
  }
  render() {
    const palette = colorMap[this.color] ?? colorMap.yellow;
    const style = `--bg:${palette.bg};--fg:${palette.fg}`;
    const inner = html`<div class="pic"><slot name="picture"></slot></div><div><slot>${this.label}</slot></div>`;
    if (this.href) return html`<a href=${this.href} style=${style}>${inner}</a>`;
    return html`<button type="button" style=${style}>${inner}</button>`;
  }
}
customElements.define("tui-tile", TuiTile);

export class TuiBadge extends LitElement {
  static properties = { color: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        min-height: 36px;
        padding: 4px 12px;
        border-radius: 999px;
        background: var(--bg, var(--tui-pink));
        color: var(--fg, white);
        font-weight: 800;
        border: 3px solid var(--tui-ink, #1b1b2f);
      }
    `,
  ];
  color = "pink";
  constructor() {
    super();
    this.color = "pink";
  }
  render() {
    const palette = colorMap[this.color] ?? colorMap.pink;
    this.style.setProperty("--bg", palette.bg);
    this.style.setProperty("--fg", palette.fg);
    return html`<slot></slot>`;
  }
}
customElements.define("tui-badge", TuiBadge);

export class TuiChip extends TuiBadge {}
customElements.define("tui-chip", TuiChip);

export class TuiAvatar extends LitElement {
  static properties = {
    name: { type: String },
    src: { type: String },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: inline-grid;
        place-items: center;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: var(--tui-yellow);
        color: var(--tui-ink, #1b1b2f);
        border: 4px solid var(--tui-ink, #1b1b2f);
        font-weight: 800;
        overflow: hidden;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    `,
  ];
  name = "";
  src = "";
  constructor() {
    super();
    this.name = "";
    this.src = "";
  }
  render() {
    if (this.src) return html`<img src=${this.src} alt=${this.name} />`;
    return html`<span aria-hidden="true">${(this.name || "?").slice(0, 1).toUpperCase()}</span>`;
  }
}
customElements.define("tui-avatar", TuiAvatar);
