import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
mkdirSync(dist, { recursive: true });
mkdirSync(resolve(dist, "fonts"), { recursive: true });

const fredoka = resolve(root, "../../node_modules/@fontsource/fredoka");
const nunito = resolve(root, "../../node_modules/@fontsource/nunito");
cpSync(resolve(fredoka, "files"), resolve(dist, "fonts/fredoka"), { recursive: true });
cpSync(resolve(nunito, "files"), resolve(dist, "fonts/nunito"), { recursive: true });

const fontCss = `
@font-face{font-family:"Fredoka";font-style:normal;font-weight:600;font-display:swap;src:url("./fonts/fredoka/fredoka-latin-600-normal.woff2") format("woff2");}
@font-face{font-family:"Fredoka";font-style:normal;font-weight:700;font-display:swap;src:url("./fonts/fredoka/fredoka-latin-700-normal.woff2") format("woff2");}
@font-face{font-family:"Nunito";font-style:normal;font-weight:700;font-display:swap;src:url("./fonts/nunito/nunito-latin-700-normal.woff2") format("woff2");}
@font-face{font-family:"Nunito";font-style:normal;font-weight:800;font-display:swap;src:url("./fonts/nunito/nunito-latin-800-normal.woff2") format("woff2");}
`;

const css = fontCss + readFileSync(resolve(root, "src/css/toddler-ui.css"), "utf8");
writeFileSync(resolve(dist, "toddler-ui.css"), css);
copyFileSync(resolve(root, "../../LICENSE"), resolve(root, "LICENSE"));

await build({
  configFile: false,
  build: {
    lib: {
      entry: resolve(root, "src/index.ts"),
      name: "ToddlerUI",
      formats: ["iife"],
      fileName: () => "toddler-ui.iife.js",
    },
    outDir: dist,
    emptyOutDir: false,
    sourcemap: true,
  },
});
