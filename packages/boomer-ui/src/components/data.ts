import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

export class TuiList extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: 10px;
      }
    `,
  ];
  render() {
    return html`<ul style="list-style:none;padding:0;margin:0;display:grid;gap:10px"><slot></slot></ul>`;
  }
}
customElements.define("tui-list", TuiList);

export class TuiListItem extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
      }
      li {
        background: white;
        border: 4px solid var(--tui-ink, #1b1b2f);
        border-radius: 22px;
        padding: 14px 16px;
        box-shadow: var(--tui-shadow);
        font-weight: 800;
        min-height: var(--tui-control, 60px);
        display: flex;
        align-items: center;
      }
    `,
  ];
  render() {
    return html`<li><slot></slot></li>`;
  }
}
customElements.define("tui-list-item", TuiListItem);

export class TuiTable extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        overflow: auto;
        background: white;
        border-radius: 24px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        box-shadow: var(--tui-shadow);
      }
      ::slotted(table) {
        width: 100%;
        border-collapse: collapse;
        font-size: 1.1rem;
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}
customElements.define("tui-table", TuiTable);

export class TuiTooltip extends LitElement {
  static properties = { text: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: inline-flex;
        position: relative;
      }
      .tip {
        display: none;
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: var(--tui-navy);
        color: white;
        padding: 8px 12px;
        border-radius: 14px;
        white-space: nowrap;
        font-weight: 800;
      }
      :host(:hover) .tip,
      :host(:focus-within) .tip {
        display: block;
      }
    `,
  ];
  text = "";
  constructor() {
    super();
    this.text = "";
  }
  render() {
    return html`<slot></slot><span class="tip" role="tooltip">${this.text}</span>`;
  }
}
customElements.define("tui-tooltip", TuiTooltip);

export class TuiAccordion extends LitElement {
  static properties = {
    heading: { type: String },
    open: { type: Boolean, reflect: true },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        background: white;
        border-radius: 24px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        box-shadow: var(--tui-shadow);
        overflow: hidden;
      }
      button {
        width: 100%;
        min-height: var(--tui-control, 60px);
        border: 0;
        background: var(--tui-yellow);
        color: var(--tui-ink, #1b1b2f);
        font: 800 var(--tui-text, 1.2rem) var(--tui-font);
        text-align: left;
        padding: 12px 16px;
        cursor: pointer;
      }
      .panel {
        padding: 16px;
      }
    `,
  ];
  heading = "More";
  open = false;
  constructor() {
    super();
    this.heading = "More";
    this.open = false;
  }
  render() {
    return html`
      <h3 style="margin:0">
        <button type="button" aria-expanded=${this.open ? "true" : "false"} @click=${() => (this.open = !this.open)}>
          ${this.heading}
        </button>
      </h3>
      ${this.open ? html`<div class="panel"><slot></slot></div>` : null}
    `;
  }
}
customElements.define("tui-accordion", TuiAccordion);

export class TuiCarousel extends LitElement {
  static properties = { index: { type: Number } };
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: 12px;
      }
      .row {
        display: flex;
        gap: 8px;
      }
      button {
        min-height: var(--tui-control, 60px);
        min-width: var(--tui-control, 60px);
        padding: 10px 18px;
        border-radius: 22px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        background: var(--tui-sky);
        color: white;
        font: 800 var(--tui-text, 1.2rem) var(--tui-font);
        cursor: pointer;
      }
    `,
  ];
  index = 0;
  constructor() {
    super();
    this.index = 0;
  }
  render() {
    return html`
      <div><slot></slot></div>
      <div class="row">
        <button type="button" @click=${() => (this.index = Math.max(0, this.index - 1))}>Prev</button>
        <button type="button" @click=${() => (this.index += 1)}>Next</button>
      </div>
    `;
  }
}
customElements.define("tui-carousel", TuiCarousel);
