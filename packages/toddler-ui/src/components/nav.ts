import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

export class TuiAppBar extends LitElement {
  static properties = { heading: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 72px;
      }
      h1 {
        margin: 0;
        font-size: var(--tui-text-xl, 1.9rem);
      }
    `,
  ];
  heading = "Toddler UI";
  constructor() {
    super();
    this.heading = "Toddler UI";
  }
  render() {
    return html`<slot name="start"></slot><h1>${this.heading}</h1><slot name="end"></slot>`;
  }
}
customElements.define("tui-app-bar", TuiAppBar);

export class TuiBottomNav extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 30;
        padding: 8px 8px calc(8px + var(--tui-safe-bottom, 0px));
        background: white;
        border-top: 6px solid var(--tui-pink, #c2185b);
      }
      nav {
        display: grid;
        grid-auto-flow: column;
        gap: 8px;
      }
      @media (min-width: 1024px) {
        :host {
          display: none;
        }
      }
    `,
  ];
  render() {
    return html`<nav aria-label="Primary"><slot></slot></nav>`;
  }
}
customElements.define("tui-bottom-nav", TuiBottomNav);

export class TuiTabs extends LitElement {
  static properties = { selected: { type: Number } };
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: 12px;
      }
      .list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
    `,
  ];
  selected = 0;
  constructor() {
    super();
    this.selected = 0;
  }
  render() {
    return html`
      <div class="list" role="tablist"><slot name="tab"></slot></div>
      <div role="tabpanel"><slot></slot></div>
    `;
  }
}
customElements.define("tui-tabs", TuiTabs);

export class TuiDrawer extends LitElement {
  static properties = { open: { type: Boolean, reflect: true } };
  static styles = [
    toyReset,
    css`
      :host {
        display: none;
      }
      :host([open]) {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 40;
        background: rgba(26, 35, 126, 0.45);
      }
      aside {
        width: min(360px, 92vw);
        height: 100%;
        overflow-y: auto;
        overscroll-behavior: contain;
        background: var(--tui-cream, #fff8e8);
        padding: 20px 20px calc(20px + var(--tui-safe-bottom, 0px));
        box-shadow: var(--tui-shadow);
      }
    `,
  ];
  open = false;
  constructor() {
    super();
    this.open = false;
  }
  render() {
    if (!this.open) return html``;
    return html`<aside role="dialog" aria-modal="true" aria-label="Menu"><slot></slot></aside>`;
  }
}
customElements.define("tui-drawer", TuiDrawer);

export class TuiBreadcrumbs extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        font-weight: 800;
      }
      nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
    `,
  ];
  render() {
    return html`<nav aria-label="Breadcrumb"><slot></slot></nav>`;
  }
}
customElements.define("tui-breadcrumbs", TuiBreadcrumbs);

export class TuiPagination extends LitElement {
  static properties = {
    page: { type: Number },
    pages: { type: Number },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      button {
        min-width: 52px;
        min-height: 52px;
        border-radius: 16px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        background: var(--tui-sky);
        color: white;
        font-weight: 800;
        font-size: 1.2rem;
      }
      button[aria-current="page"] {
        background: var(--tui-pink);
      }
    `,
  ];
  page = 1;
  pages = 1;
  constructor() {
    super();
    this.page = 1;
    this.pages = 1;
  }
  render() {
    return html`${Array.from({ length: this.pages }, (_, i) => {
      const n = i + 1;
      return html`<button type="button" aria-current=${n === this.page ? "page" : "false"} @click=${() => {
        this.page = n;
        this.dispatchEvent(new CustomEvent("tui-change", { detail: n, bubbles: true, composed: true }));
      }}>${n}</button>`;
    })}`;
  }
}
customElements.define("tui-pagination", TuiPagination);

export class TuiStepper extends LitElement {
  static properties = {
    step: { type: Number },
    steps: { type: Number },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        gap: 8px;
      }
      span {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--tui-cream);
        color: var(--tui-ink, #1b1b2f);
        border: 4px solid var(--tui-ink, #1b1b2f);
        font-weight: 800;
      }
      span[data-on="true"] {
        background: var(--tui-lime);
      }
    `,
  ];
  step = 1;
  steps = 3;
  constructor() {
    super();
    this.step = 1;
    this.steps = 3;
  }
  render() {
    return html`${Array.from({ length: this.steps }, (_, i) => html`<span data-on=${i + 1 <= this.step ? "true" : "false"}>${i + 1}</span>`)}`;
  }
}
customElements.define("tui-stepper", TuiStepper);

export class TuiMenu extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: 8px;
        background: white;
        border-radius: 24px;
        padding: 12px;
        border: 4px solid var(--tui-navy);
      }
    `,
  ];
  render() {
    return html`<div role="menu"><slot></slot></div>`;
  }
}
customElements.define("tui-menu", TuiMenu);
