type TuiElement = Record<string, unknown>;

export type ToddlerUiJsx = {
  "tui-button": TuiElement;
  "tui-button-group": TuiElement;
  "tui-fab": TuiElement;
  "tui-icon": TuiElement;
  "tui-page": TuiElement;
  "tui-container": TuiElement;
  "tui-grid": TuiElement;
  "tui-stack": TuiElement;
  "tui-cluster": TuiElement;
  "tui-card": TuiElement;
  "tui-tile": TuiElement;
  "tui-text-field": TuiElement;
  "tui-textarea": TuiElement;
  "tui-select": TuiElement;
  "tui-checkbox": TuiElement;
  "tui-radio": TuiElement;
  "tui-switch": TuiElement;
  "tui-slider": TuiElement;
  "tui-dialog": TuiElement;
  "tui-alert": TuiElement;
  "tui-app-bar": TuiElement;
  "tui-bottom-nav": TuiElement;
  "tui-footer": TuiElement;
};

export function tuiProps<T extends Record<string, unknown>>(props: T): T {
  return props;
}
