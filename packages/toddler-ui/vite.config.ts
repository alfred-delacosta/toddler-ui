import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: {
        "toddler-ui": resolve(__dirname, "src/index.ts"),
        react: resolve(__dirname, "src/react.ts"),
      },
      name: "ToddlerUI",
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime"],
      treeshake: {
        moduleSideEffects: true,
      },
      output: {
        assetFileNames: "toddler-ui.[ext]",
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
