// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    "process.env": {},
    global: "globalThis",
  },
  build: {
    lib: {
      entry: "src/index.tsx",
      name: "OramaWidget",
      fileName: (format) => `orama-widget.${format}.js`,
      formats: ["umd"], // single drop-in file
    },
    rollupOptions: {
      external: [], // Bundle everything including React
      output: {
        // Provide fallbacks for Node.js globals
        intro:
          'if (typeof global === "undefined") { var global = globalThis; }',
      },
    },
    target: "es2019",
    minify: false, // Disable minification for easier debugging
  },
});
