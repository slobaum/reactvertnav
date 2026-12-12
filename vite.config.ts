import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import postcssGlobalData from '@csstools/postcss-global-data';
import postcssCustomMedia from 'postcss-custom-media';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ['lib'],
    }),
  ],
  css: {
    postcss: {
      plugins: [
        postcssGlobalData({
          files: [
            resolve(
              import.meta.dirname,
              'lib/ui/media.css'
            )
          ],
        }),
        postcssCustomMedia(),
      ],
    },
  },
  build: {
    sourcemap: true, // Generates separate .map files for debugging
    lib: {
      entry: resolve(import.meta.dirname, "lib/index.ts"),
      name: "slobaum_reactvertnav", // global var name for UMD / IIFE builds
      fileName: "reactvertnav",
    },
    rollupOptions: {
      // Externalize deps and ensure test/setup files are never bundled
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
      ],
    }
  }
})
