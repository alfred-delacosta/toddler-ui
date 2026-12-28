# Plain HTML with a CDN or local dist

Until npm publish, copy packages/toddler-ui/dist to your site.

```html
<link rel="stylesheet" href="./toddler-ui/toddler-ui.css">
<script src="./toddler-ui/toddler-ui.iife.js"></script>
```

The IIFE build registers every component. No bundler is required.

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
