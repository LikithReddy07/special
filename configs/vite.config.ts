import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import site from "./site.json";

export default defineConfig({
  plugins: [react()],
  base: site.base,
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "./../index.html"),
      },
    },
  },
});
