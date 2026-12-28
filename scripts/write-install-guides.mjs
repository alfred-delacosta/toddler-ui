import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const dir = resolve("docs/install");
mkdirSync(dir, { recursive: true });

const head = `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="stylesheet" href="PATH/toddler-ui.css">
<html lang="en" data-tui-mode="adult">`;

const sample = `<tui-grid>
  <tui-button color="sky" icon="save">Save</tui-button>
  <tui-text-field label="Name" name="name"></tui-text-field>
</tui-grid>`;

const mobile = `Use viewport-fit=cover, keep form text at 18px or larger, and pad fixed bars with safe-area insets. Test in iPhone Safari and Android Chrome.`;

function guide(title, body) {
  return `# ${title}

${body}

## Required page setup

${head}

## Minimal example

${sample}

## Events and properties

Listen for native clicks on buttons. Form controls emit tui-input or tui-change. Set properties such as value, open, and color on the element.

## Grid

Use tui-grid, tui-stack, tui-cluster, and tui-container. The grid is 4 columns on phones, 8 on tablets, and 12 on desktop.

## Mobile

${mobile}
`;
}

const files = {
  "plain-html-cdn.md": guide(
    "Plain HTML with a CDN or local dist",
    `Until npm publish, copy packages/toddler-ui/dist to your site.

\`\`\`html
<link rel="stylesheet" href="./toddler-ui/toddler-ui.css">
<script src="./toddler-ui/toddler-ui.iife.js"></script>
\`\`\`

The IIFE build registers every component. No bundler is required.`,
  ),
  "plain-html-self-hosted.md": guide(
    "Self-hosted HTML files",
    `Copy dist CSS, IIFE JS, and the fonts folder onto the same host as the HTML. This works offline and on a LAN.

\`\`\`html
<link rel="stylesheet" href="/vendor/toddler-ui/toddler-ui.css">
<script src="/vendor/toddler-ui/toddler-ui.iife.js"></script>
\`\`\``,
  ),
  "plain-html-local-server.md": guide(
    "Plain HTML with a local static server",
    `Serve the folder so module and font paths resolve.

\`\`\`bash
npx serve .
\`\`\`

Then load the CSS and IIFE script from the served dist files.`,
  ),
  "plain-html-multipage.md": guide(
    "Multi-page static sites",
    `Include the same CSS and script tags on every HTML page. Set data-tui-mode on each html element.`,
  ),
  "vite-vanilla.md": guide(
    "Vite vanilla JS or TypeScript",
    `\`\`\`bash
npm install toddler-ui
\`\`\`

Until publish:

\`\`\`bash
npm install ../toddler-ui/packages/toddler-ui
\`\`\`

\`\`\`js
import "toddler-ui/css";
import "toddler-ui";
\`\`\``,
  ),
  "webpack.md": guide(
    "Webpack",
    `Install the package, then import CSS and JS in the entry file.

\`\`\`js
import "toddler-ui/css";
import "toddler-ui";
\`\`\`

Make sure CSS and font files are handled by your Webpack asset rules.`,
  ),
  "parcel.md": guide(
    "Parcel",
    `\`\`\`bash
npm install toddler-ui
\`\`\`

\`\`\`js
import "toddler-ui/css";
import "toddler-ui";
\`\`\``,
  ),
  "esbuild.md": guide(
    "esbuild",
    `Bundle the app entry that imports toddler-ui and toddler-ui/css. Copy the fonts folder next to the emitted CSS.`,
  ),
  "rollup.md": guide(
    "Rollup",
    `Import toddler-ui from the app entry. Use a CSS plugin for toddler-ui/css and copy dist/fonts.`,
  ),
  "import-maps.md": guide(
    "Import maps with no bundler",
    `\`\`\`html
<script type="importmap">
{
  "imports": {
    "toddler-ui": "./toddler-ui/toddler-ui.js",
    "lit": "https://cdn.jsdelivr.net/npm/lit@3/+esm"
  }
}
</script>
<script type="module">
  import "toddler-ui";
</script>
\`\`\`

The ESM build currently bundles Lit, so a plain script type=module src to toddler-ui.js also works after CSS is linked.`,
  ),
  "react-19-vite.md": guide(
    "React 19 with Vite",
    `\`\`\`bash
npm install toddler-ui
\`\`\`

\`\`\`jsx
import "toddler-ui/css";
import "toddler-ui";

export function App() {
  return (
    <tui-stack>
      <tui-button color="sky" icon="save">Save</tui-button>
      <tui-text-field label="Name" name="name"></tui-text-field>
    </tui-stack>
  );
}
\`\`\`

React 19 can render custom elements directly. Import toddler-ui/react for JSX typing help.`,
  ),
  "react-18-vite.md": guide(
    "React 18 with Vite",
    `React 18 passes unknown props as attributes. Prefer attributes for strings and listen to custom events with refs.

\`\`\`jsx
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
\`\`\``,
  ),
  "create-react-app.md": guide(
    "Create React App",
    `Install the package and import CSS plus JS in src/index.js. Custom elements work as unknown tags. Use refs for properties and custom events.`,
  ),
  "nextjs-app-router.md": guide(
    "Next.js App Router",
    `Custom elements need the browser. Load the library in a client component.

\`\`\`tsx
"use client";
import { useEffect } from "react";
import "toddler-ui/css";

export function ToddlerProvider({ children }) {
  useEffect(() => {
    import("toddler-ui");
  }, []);
  return children;
}
\`\`\`

Import ToddlerProvider from app/layout.tsx. Do not call customElements during SSR.`,
  ),
  "nextjs-pages-router.md": guide(
    "Next.js Pages Router",
    `Import CSS in pages/_app.tsx. Dynamically import toddler-ui with ssr: false, or import it inside useEffect.`,
  ),
  "nextjs-static-export.md": guide(
    "Next.js static export",
    `Use the App Router client-only import pattern, then next export or output: export. The generated HTML still hydrates the custom elements in the browser.`,
  ),
  "remix.md": guide(
    "Remix or React Router framework mode",
    `Import CSS in the root route. Register components in a client effect or client-only module so the server render does not touch customElements.`,
  ),
  "gatsby.md": guide(
    "Gatsby",
    `Import CSS in gatsby-browser.js and register toddler-ui there. Avoid importing the custom element registry in gatsby-ssr.js.`,
  ),
  "vue-vite.md": guide(
    "Vue 3 with Vite",
    `Tell Vue that tui tags are custom elements.

\`\`\`js
import { createApp } from "vue";
import "toddler-ui/css";
import "toddler-ui";
import App from "./App.vue";

const app = createApp(App);
app.config.compilerOptions.isCustomElement = (tag) => tag.startsWith("tui-");
app.mount("#app");
\`\`\``,
  ),
  "nuxt.md": guide(
    "Nuxt",
    `Add a client plugin that imports toddler-ui. Configure vue.compilerOptions.isCustomElement for tui- tags. Import CSS in nuxt.config css array.`,
  ),
  "svelte.md": guide(
    "Svelte and SvelteKit",
    `Import CSS and toddler-ui in the root layout or main.js. Use tui tags directly in markup. In SvelteKit, register the library in a browser-only block or onMount.`,
  ),
  "angular.md": guide(
    "Angular",
    `Add CUSTOM_ELEMENTS_SCHEMA to the module or standalone component. Import toddler-ui/css in styles and import "toddler-ui" in main.ts.`,
  ),
  "astro.md": guide(
    "Astro",
    `Import CSS in a layout. Load toddler-ui in a client script. Interactive islands should use client:load for pages that need the components immediately.`,
  ),
  "eleventy.md": guide(
    "Eleventy and static HTML generators",
    `Copy dist into the output folder and include the CSS and IIFE tags in the base layout.`,
  ),
  "solid-preact-qwik.md": guide(
    "Solid, Preact, and Qwik",
    `All three can render custom elements. Import CSS globally. Register toddler-ui on the client. In Qwik, load the library from a visible task or client module.`,
  ),
  "node-html.md": guide(
    "Node, Express, or Fastify HTML",
    `Serve the CSS, IIFE script, and fonts as static files. Render tui tags in the HTML templates. Add the script before the closing body tag.`,
  ),
  "mui-apps.md": guide(
    "Apps that currently use MUI",
    `Do not mix MUI and Toddler UI on the same control. Replace a screen at a time. Keep MUI only on screens that have not moved yet. Toddler UI supplies its own buttons, fields, and dialogs.`,
  ),
  "pwa.md": guide(
    "PWA shells",
    `Cache toddler-ui.css, toddler-ui.iife.js, and the fonts folder in the service worker. Keep viewport-fit=cover and safe-area padding so the home-screen app clears the notch and home indicator.`,
  ),
  "local-dev.md": guide(
    "Local library development",
    `From an app next to this repo:

\`\`\`bash
npm install C:/Users/AJ/repos/toddler-ui/packages/toddler-ui
\`\`\`

Or use npm link after building the library. Rebuild toddler-ui when components change.`,
  ),
  "github-install.md": guide(
    "Install from GitHub before npm publish",
    `Build the library first, then install the package folder or a GitHub tarball that includes dist.

\`\`\`bash
npm install github:alfred-delacosta/toddler-ui
\`\`\`

The published package root is packages/toddler-ui, so a local path install is more reliable until the package is published.`,
  ),
  "package-managers.md": guide(
    "Package managers",
    `\`\`\`bash
npm install toddler-ui
pnpm add toddler-ui
yarn add toddler-ui
bun add toddler-ui
\`\`\``,
  ),
  "typescript.md": guide(
    "TypeScript",
    `Import toddler-ui/react in a React TypeScript app for JSX tag types. For plain TypeScript, query elements as HTMLElement and set known properties such as value and open.`,
  ),
  "css-only.md": guide(
    "CSS-only tokens and grid",
    `You can use the stylesheet without registering components.

\`\`\`html
<link rel="stylesheet" href="toddler-ui.css">
<div class="tui-grid">...</div>
\`\`\`

Buttons and fields still need the JS components for the toy behavior.`,
  ),
  "imports.md": guide(
    "Full bundle and imports",
    `The main entry registers every component. Import toddler-ui once at startup. CSS is a separate import: toddler-ui/css.`,
  ),
  "theming.md": guide(
    "Theming and modes",
    `\`\`\`html
<html lang="en" data-tui-mode="adult">
\`\`\`

Set data-tui-mode to toddler for larger controls. Set data-tui-contrast to high for high contrast. Set data-tui-sound to on for optional tap sounds.`,
  ),
  "troubleshooting.md": guide(
    "Troubleshooting",
    `- Custom elements not defined: import toddler-ui before using the tags.
- Missing toy look: import toddler-ui/css.
- Next.js customElements error: import the library only in the browser.
- React 18 events: listen with a ref for tui-input and tui-change.
- Vue unknown element: mark tui- tags as custom elements.
- Angular template error: add CUSTOM_ELEMENTS_SCHEMA.
- iOS zoom: keep input text at 18px or larger.
- Fonts missing: keep the fonts folder next to toddler-ui.css.`,
  ),
};

for (const [name, contents] of Object.entries(files)) {
  writeFileSync(resolve(dir, name), contents);
}
