# Toddler UI

A Web Components library that makes web apps look and feel like chunky toddler toys: bright plastic colors, oversized buttons, big type, and simple icon-led actions.

## Start here

1. Build the library: `npm install` then `npm run build:lib`
2. Run the docs and examples: `npm run dev`
3. Follow the install guide for your stack in [docs/install](docs/install/README.md)
4. Optional working samples live in `samples/plain-html`, `samples/react-vite`, `samples/vue-vite`, and `samples/next-app`

## Use it

```html
<link rel="stylesheet" href="./toddler-ui/toddler-ui.css" />
<script src="./toddler-ui/toddler-ui.iife.js"></script>
<tui-button color="sky" icon="save">Save</tui-button>
```

```js
import "toddler-ui/css";
import "toddler-ui";
```

## Modes

- `data-tui-mode="adult"` is the default.
- `data-tui-mode="toddler"` makes controls larger and simpler.
- `data-tui-contrast="high"` turns on high contrast.

## License

MIT
