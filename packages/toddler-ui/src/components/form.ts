import { LitElement, css, html } from "lit";
import { toyReset } from "../shared";

const fieldStyles = css`
  :host {
    display: grid;
    gap: 8px;
  }
  label {
    font-weight: 800;
    font-size: var(--tui-text, 1.2rem);
  }
  input,
  textarea,
  select {
    width: 100%;
    min-height: var(--tui-control, 60px);
    border: 4px solid var(--tui-navy, #1a237e);
    border-radius: 22px;
    padding: 10px 16px;
    font: 700 1.15rem / 1.3 var(--tui-font-body, sans-serif);
    background: white;
    color: var(--tui-ink, #1b1b2f);
  }
  input::placeholder,
  textarea::placeholder {
    color: var(--tui-muted, #3d4a66);
    opacity: 1;
  }
  textarea {
    min-height: 140px;
    resize: vertical;
  }
  .hint,
  .error {
    font-weight: 700;
  }
  .error {
    color: var(--tui-error, #c62828);
  }
`;

export class TuiTextField extends LitElement {
  static properties = {
    label: { type: String },
    name: { type: String },
    type: { type: String },
    value: { type: String },
    placeholder: { type: String },
    hint: { type: String },
    error: { type: String },
    required: { type: Boolean },
    autocomplete: { type: String },
  };
  static styles = [toyReset, fieldStyles];
  label = "";
  name = "";
  type = "text";
  value = "";
  placeholder = "";
  hint = "";
  error = "";
  required = false;
  autocomplete = "";
  constructor() {
    super();
    this.label = "";
    this.name = "";
    this.type = "text";
    this.value = "";
    this.placeholder = "";
    this.hint = "";
    this.error = "";
    this.required = false;
    this.autocomplete = "";
  }
  protected onInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent("tui-input", { detail: this.value, bubbles: true, composed: true }));
  }
  render() {
    const id = this.name || "tui-field";
    return html`
      <label for=${id}>${this.label}</label>
      <input
        id=${id}
        name=${this.name}
        type=${this.type}
        .value=${this.value}
        placeholder=${this.placeholder}
        ?required=${this.required}
        autocomplete=${this.autocomplete}
        aria-invalid=${this.error ? "true" : "false"}
        aria-describedby=${this.error ? `${id}-error` : this.hint ? `${id}-hint` : ""}
        @input=${this.onInput}
      />
      ${this.hint ? html`<div class="hint" id="${id}-hint">${this.hint}</div>` : null}
      ${this.error ? html`<div class="error" id="${id}-error">${this.error}</div>` : null}
    `;
  }
}
customElements.define("tui-text-field", TuiTextField);

export class TuiTextarea extends TuiTextField {
  render() {
    const id = this.name || "tui-area";
    return html`
      <label for=${id}>${this.label}</label>
      <textarea
        id=${id}
        name=${this.name}
        .value=${this.value}
        placeholder=${this.placeholder}
        ?required=${this.required}
        aria-invalid=${this.error ? "true" : "false"}
        @input=${this.onInput}
      ></textarea>
      ${this.error ? html`<div class="error">${this.error}</div>` : null}
    `;
  }
}
customElements.define("tui-textarea", TuiTextarea);

export class TuiSelect extends LitElement {
  static properties = {
    label: { type: String },
    name: { type: String },
    value: { type: String },
  };
  static styles = [toyReset, fieldStyles];
  label = "";
  name = "";
  value = "";
  constructor() {
    super();
    this.label = "";
    this.name = "";
    this.value = "";
  }
  private onChange(event: Event) {
    this.value = (event.target as HTMLSelectElement).value;
    this.dispatchEvent(new CustomEvent("tui-change", { detail: this.value, bubbles: true, composed: true }));
  }
  render() {
    const id = this.name || "tui-select";
    return html`
      <label for=${id}>${this.label}</label>
      <select id=${id} name=${this.name} .value=${this.value} @change=${this.onChange}>
        <slot></slot>
      </select>
    `;
  }
}
customElements.define("tui-select", TuiSelect);

export class TuiCheckbox extends LitElement {
  static properties = {
    label: { type: String },
    checked: { type: Boolean, reflect: true },
    name: { type: String },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--tui-control, 60px);
        font-weight: 800;
      }
      input {
        width: 40px;
        height: 40px;
        accent-color: var(--tui-green, #2e7d32);
      }
    `,
  ];
  label = "";
  checked = false;
  name = "";
  constructor() {
    super();
    this.label = "";
    this.checked = false;
    this.name = "";
  }
  render() {
    return html`
      <input
        id="box"
        type="checkbox"
        name=${this.name}
        .checked=${this.checked}
        @change=${(event: Event) => {
          this.checked = (event.target as HTMLInputElement).checked;
          this.dispatchEvent(new CustomEvent("tui-change", { detail: this.checked, bubbles: true, composed: true }));
        }}
      />
      <label for="box">${this.label}<slot></slot></label>
    `;
  }
}
customElements.define("tui-checkbox", TuiCheckbox);

export class TuiRadio extends LitElement {
  static properties = {
    label: { type: String },
    name: { type: String },
    value: { type: String },
    checked: { type: Boolean, reflect: true },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--tui-control, 60px);
        font-weight: 800;
      }
      input {
        width: 32px;
        height: 32px;
        accent-color: var(--tui-pink, #c2185b);
      }
    `,
  ];
  label = "";
  name = "";
  value = "";
  checked = false;
  constructor() {
    super();
    this.label = "";
    this.name = "";
    this.value = "";
    this.checked = false;
  }
  render() {
    return html`
      <input
        id="radio"
        type="radio"
        name=${this.name}
        value=${this.value}
        .checked=${this.checked}
        @change=${() => {
          this.checked = true;
          this.dispatchEvent(new CustomEvent("tui-change", { detail: this.value, bubbles: true, composed: true }));
        }}
      />
      <label for="radio">${this.label}<slot></slot></label>
    `;
  }
}
customElements.define("tui-radio", TuiRadio);

export class TuiSwitch extends LitElement {
  static properties = {
    label: { type: String },
    checked: { type: Boolean, reflect: true },
  };
  static styles = [
    toyReset,
    css`
      :host {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--tui-control, 60px);
        font-weight: 800;
      }
      button {
        width: 84px;
        height: 48px;
        border-radius: 999px;
        border: 4px solid var(--tui-ink, #1b1b2f);
        background: var(--tui-muted, #3d4a66);
        position: relative;
        cursor: pointer;
      }
      button[aria-checked="true"] {
        background: var(--tui-green, #2e7d32);
      }
      span {
        position: absolute;
        top: 4px;
        left: 4px;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: white;
        transition: transform 180ms ease;
      }
      button[aria-checked="true"] span {
        transform: translateX(36px);
      }
    `,
  ];
  label = "";
  checked = false;
  constructor() {
    super();
    this.label = "";
    this.checked = false;
  }
  render() {
    return html`
      <button
        type="button"
        role="switch"
        aria-label=${this.label}
        aria-checked=${this.checked ? "true" : "false"}
        @click=${() => {
          this.checked = !this.checked;
          this.dispatchEvent(new CustomEvent("tui-change", { detail: this.checked, bubbles: true, composed: true }));
        }}
      >
        <span></span>
      </button>
      <span>${this.label}<slot></slot></span>
    `;
  }
}
customElements.define("tui-switch", TuiSwitch);

export class TuiSlider extends LitElement {
  static properties = {
    label: { type: String },
    min: { type: Number },
    max: { type: Number },
    value: { type: Number },
  };
  static styles = [toyReset, fieldStyles];
  label = "";
  min = 0;
  max = 100;
  value = 50;
  constructor() {
    super();
    this.label = "";
    this.min = 0;
    this.max = 100;
    this.value = 50;
  }
  render() {
    return html`
      <label for="slider">${this.label}: ${this.value}</label>
      <input
        id="slider"
        type="range"
        min=${this.min}
        max=${this.max}
        .value=${String(this.value)}
        style="accent-color: var(--tui-sky, #0277bd); width: 100%; min-height: 44px;"
        @input=${(event: Event) => {
          this.value = Number((event.target as HTMLInputElement).value);
          this.dispatchEvent(new CustomEvent("tui-input", { detail: this.value, bubbles: true, composed: true }));
        }}
      />
    `;
  }
}
customElements.define("tui-slider", TuiSlider);

export class TuiSearch extends TuiTextField {
  constructor() {
    super();
    this.type = "search";
    this.label = "Search";
  }
}
customElements.define("tui-search", TuiSearch);

export class TuiDate extends TuiTextField {
  constructor() {
    super();
    this.type = "date";
    this.label = "Date";
  }
}
customElements.define("tui-date", TuiDate);

export class TuiFile extends TuiTextField {
  constructor() {
    super();
    this.type = "file";
    this.label = "File";
  }
}
customElements.define("tui-file", TuiFile);
