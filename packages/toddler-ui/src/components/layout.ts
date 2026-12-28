import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

export class TuiPage extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        min-height: 100dvh;
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-page", TuiPage);

export class TuiContainer extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        width: min(1120px, calc(100% - 24px));
        margin-inline: auto;
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-container", TuiContainer);

export class TuiGrid extends LitElement {
  static properties = {
    cols: { type: Number },
  };

  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--tui-gap, 12px);
      }

      ::slotted(*) {
        grid-column: span 2;
      }

      @media (min-width: 600px) {
        :host {
          grid-template-columns: repeat(8, minmax(0, 1fr));
        }
      }

      @media (min-width: 840px) {
        :host {
          grid-template-columns: repeat(12, minmax(0, 1fr));
        }

        ::slotted(*) {
          grid-column: span 4;
        }
      }
    `,
  ];

  cols = 0;

  constructor() {
    super();
    this.cols = 0;
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-grid", TuiGrid);

export class TuiStack extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: grid;
        gap: var(--tui-gap, 12px);
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-stack", TuiStack);

export class TuiCluster extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        flex-wrap: wrap;
        gap: var(--tui-gap, 12px);
        align-items: center;
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define("tui-cluster", TuiCluster);

export class TuiDivider extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        height: 8px;
        border-radius: 999px;
        background: repeating-linear-gradient(90deg, var(--tui-pink), var(--tui-pink) 18px, var(--tui-yellow) 18px, var(--tui-yellow) 36px, var(--tui-sky) 36px, var(--tui-sky) 54px);
      }
    `,
  ];

  render() {
    return html``;
  }
}

customElements.define("tui-divider", TuiDivider);

export class TuiSpacer extends LitElement {
  static properties = { size: { type: String } };
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
      }
    `,
  ];
  size = "24px";
  constructor() {
    super();
    this.size = "24px";
  }
  render() {
    return html`<div style="height:${this.size}"></div>`;
  }
}

customElements.define("tui-spacer", TuiSpacer);

export class TuiHeader extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: 20;
        padding: calc(10px + var(--tui-safe-top, 0px)) 12px 10px;
        background: rgba(255, 255, 255, 0.92);
        border-bottom: 6px solid var(--tui-sky, #0288d1);
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}
customElements.define("tui-header", TuiHeader);

export class TuiMain extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        flex: 1;
        padding: 16px 0 96px;
      }
    `,
  ];
  render() {
    return html`<main id="main"><slot></slot></main>`;
  }
}
customElements.define("tui-main", TuiMain);

export class TuiFooter extends LitElement {
  static styles = [
    toyReset,
    css`
      :host {
        display: block;
        padding: 20px 12px calc(20px + var(--tui-safe-bottom, 0px));
        text-align: center;
        font-weight: 800;
        background: var(--tui-navy, #1a237e);
        color: white;
      }
    `,
  ];
  render() {
    const year = new Date().getFullYear();
    return html`<slot>Copyright (c) ${year} Advanced Software and AI Solutions LLC</slot>`;
  }
}
customElements.define("tui-footer", TuiFooter);
