import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

export class TuiText extends LitElement {
  static properties = { variant: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        font-family: var(--tui-font-body, sans-serif);
        font-size: var(--tui-text, 1.2rem);
        line-height: 1.5;
      }
      :host([variant="title"]) {
        font-family: var(--tui-font, sans-serif);
        font-size: var(--tui-text-2xl, 2.5rem);
        font-weight: 800;
        line-height: 1.15;
      }
      :host([variant="heading"]) {
        font-size: var(--tui-text-xl, 1.9rem);
        font-weight: 800;
      }
    `,
  ];
  variant = "body";
  constructor() {
    super();
    this.variant = "body";
  }
  render() {
    return html`<slot></slot>`;
  }
}
customElements.define("tui-text", TuiText);
