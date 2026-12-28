# React 18 with Vite

React 18 passes unknown props as attributes. Prefer attributes for strings and listen to custom events with refs.

```jsx
import { useEffect, useRef } from "react";
import "toddler-ui/css";
import "toddler-ui";

export function NameField() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const onInput = (event) => console.log(event.detail);
    node?.addEventListener("tui-input", onInput);
    return () => node?.removeEventListener("tui-input", onInput);
  }, []);
  return <tui-text-field ref={ref} label="Name"></tui-text-field>;
}
```

## Required page setup

<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="stylesheet" href="PATH/toddler-ui.css">
<html lang="en" data-tui-mode="adult">

## Minimal example

<tui-grid>
  <tui-button color="sky" icon="save">Save</tui-button>
  <tui-text-field label="Name" name="name"></tui-text-field>
</tui-grid>

## Events and properties

Listen for native clicks on buttons. Form controls emit tui-input or tui-change. Set properties such as value, open, and color on the element.

## Grid

Use tui-grid, tui-stack, tui-cluster, and tui-container. The grid is 4 columns on phones, 8 on tablets, and 12 on desktop.

## Mobile

Use viewport-fit=cover, keep form text at 18px or larger, and pad fixed bars with safe-area insets. Test in iPhone Safari and Android Chrome.
