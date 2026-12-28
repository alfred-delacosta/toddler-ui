import { LitElement, css, html } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { iconSvg, type IconName } from "../icons";
import { toyReset } from "../shared";

export class TuiIcon extends LitElement {
  static properties = {
    name: { type: String },
    label: { type: String },
  };

  static styles = [
    toyReset,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        font-size: 1.6rem;
      }
      .tui-emoji {
        font-family: "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif;
        line-height: 1;
      }
    `,
  ];

  name: IconName = "star";
  label = "";

  constructor() {
    super();
    this.name = "star";
    this.label = "";
  }

  render() {
    return html`${unsafeHTML(iconSvg(this.name, this.label))}`;
  }
}

customElements.define("tui-icon", TuiIcon);
