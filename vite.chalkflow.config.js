import { defineConfig } from "vite";

export default defineConfig({
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "vendor",
    emptyOutDir: false,
    sourcemap: false,
    lib: {
      entry: "src/chalkflow-cta.jsx",
      formats: ["iife"],
      name: "EurekaChalkflow",
    },
    rollupOptions: {
      output: {
        entryFileNames: "chalkflow-geometry.js",
      },
    },
  },
});
