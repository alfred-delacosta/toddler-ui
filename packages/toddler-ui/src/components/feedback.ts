import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

export class TuiAlert extends LitElement {
  static properties = { tone: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        padding: 16px;
        border-radius: 24px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        font-weight: 800;
        background: var(--bg, #fff3c4);
        color: var(--tui-ink);
      }
    `,
  ];
  tone = "info";
  constructor() {
    super();
    this.tone = "info";
  }
  render() {
    const bg = this.tone === "error" ? "#ffcdd2" : this.tone === "success" ? "#c8e6c9" : this.tone === "warning" ? "#ffe0b2" : "#bbdefb";
    return html`<div role=${this.tone === "error" ? "alert" : "status"} style="--bg:${bg}"><slot></slot></div>`;
  }
}
customElements.define("tui-alert", TuiAlert);

export class TuiToast extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    message: { type: String },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: none;
      }
      :host([open]) {
        display: block;
        position: fixed;
        left: 50%;
        bottom: calc(96px + var(--tui-safe-bottom, 0px));
        transform: translateX(-50%);
        z-index: 50;
        background: var(--tui-navy);
        color: white;
        padding: 14px 20px;
        border-radius: 999px;
        font-weight: 800;
        box-shadow: var(--tui-shadow);
      }
    `,
  ];
  open = false;
  message = "";
  constructor() {
    super();
    this.open = false;
    this.message = "";
  }
  render() {
    return html`<div role="status">${this.message}<slot></slot></div>`;
  }
}
customElements.define("tui-toast", TuiToast);

export class TuiDialog extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    heading: { type: String },
  };
  static styles = [
    toyReset,
    css`
      dialog {
        border: 6px solid var(--tui-ink, #1b1b2f);
        border-radius: 32px;
        padding: 20px;
        width: min(520px, calc(100% - 24px));
        box-shadow: var(--tui-shadow);
        background: var(--tui-cream);
      }
      dialog::backdrop {
        background: rgba(26, 35, 126, 0.45);
      }
      h2 {
        margin-top: 0;
      }
    `,
  ];
  open = false;
  heading = "Hello";
  constructor() {
    super();
    this.open = false;
    this.heading = "Hello";
  }
  updated() {
    const dialog = this.renderRoot.querySelector("dialog");
    if (!dialog) return;
    if (this.open && !dialog.open) dialog.showModal();
    if (!this.open && dialog.open) dialog.close();
  }
  render() {
    return html`
      <dialog @close=${() => {
        this.open = false;
        this.dispatchEvent(new CustomEvent("tui-close", { bubbles: true, composed: true }));
      }}>
        <h2>${this.heading}</h2>
        <slot></slot>
      </dialog>
    `;
  }
}
customElements.define("tui-dialog", TuiDialog);

export class TuiSheet extends TuiDialog {}
customElements.define("tui-sheet", TuiSheet);

export class TuiProgress extends LitElement {
  static properties = { value: { type: Number } };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
      }
      .bar {
        height: 28px;
        border-radius: 999px;
        background: white;
        border: 4px solid var(--tui-navy);
        overflow: hidden;
      }
      .fill {
        height: 100%;
        background: linear-gradient(90deg, var(--tui-green), var(--tui-sky));
      }
    `,
  ];
  value = 0;
  constructor() {
    super();
    this.value = 0;
  }
  render() {
    return html`<div class="bar" role="progressbar" aria-valuenow=${this.value} aria-valuemin="0" aria-valuemax="100"><div class="fill" style="width:${this.value}%"></div></div>`;
  }
}
customElements.define("tui-progress", TuiProgress);

export class TuiSpinner extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: inline-block;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 8px solid var(--tui-ink, #1b1b2f);
        border-top-color: var(--tui-pink);
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ];
  render() {
    return html`<span class="sr">Loading</span>`;
  }
}
customElements.define("tui-spinner", TuiSpinner);

export class TuiSkeleton extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        height: 28px;
        border-radius: 16px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        background: linear-gradient(90deg, #fff, #ffe082, #fff);
        background-size: 200% 100%;
        animation: shine 1.2s linear infinite;
      }
      @keyframes shine {
        to {
          background-position: -200% 0;
        }
      }
    `,
  ];
  render() {
    return html``;
  }
}
customElements.define("tui-skeleton", TuiSkeleton);

export class TuiEmpty extends LitElement {
  static properties = { heading: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: 12px;
        justify-items: center;
        text-align: center;
        padding: 24px;
        background: white;
        border: 4px solid var(--tui-ink, #1b1b2f);
        border-radius: 28px;
      }
    `,
  ];
  heading = "Nothing here yet";
  constructor() {
    super();
    this.heading = "Nothing here yet";
  }
  render() {
    return html`<h2>${this.heading}</h2><slot></slot>`;
  }
}
customElements.define("tui-empty", TuiEmpty);

export class TuiToggle extends LitElement {
  static properties = {
    pressed: { type: Boolean, reflect: true },
  };
  static styles = [
    toyReset,
    css`
      button {
        min-height: var(--tui-control, 60px);
        min-width: var(--tui-control, 60px);
        border-radius: 22px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        background: var(--tui-cream);
        color: var(--tui-ink, #1b1b2f);
        font: 800 1.2rem var(--tui-font);
        cursor: pointer;
      }
      button[aria-pressed="true"] {
        background: var(--tui-lime);
      }
    `,
  ];
  pressed = false;
  constructor() {
    super();
    this.pressed = false;
  }
  render() {
    return html`<button type="button" aria-pressed=${this.pressed ? "true" : "false"} @click=${() => {
      this.pressed = !this.pressed;
      this.dispatchEvent(new CustomEvent("tui-change", { detail: this.pressed, bubbles: true, composed: true }));
    }}><slot></slot></button>`;
  }
}
customElements.define("tui-toggle", TuiToggle);
