import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ['lib'],
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "lib/index.ts"),
      name: "slobaum_reactvertnav", // global var name for UMD / IIFE builds
      fileName: "reactvertnav",
    },
    rollupOptions: {
      // externalize deps we don't want bundled
      external: [],
    }
  }
})
