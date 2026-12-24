import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: path.resolve(import.meta.dirname, "../../sites/town-shelf/assets"),
    emptyOutDir: true,
    target: "es2022",
    lib: {
      entry: path.resolve(import.meta.dirname, "src/main.tsx"),
      formats: ["es"],
      fileName: () => "planner-ui.js",
    },
    rollupOptions: {
      external: ["@town-shelf/page"],
      output: {
        inlineDynamicImports: true,
        paths: {
          "@town-shelf/page": "../js/town-page.js",
        },
      },
    },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});
