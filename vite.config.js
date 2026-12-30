import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import prerenderMeta from "./vite-plugin-prerender-meta.js";

export default defineConfig({
  plugins: [react(), prerenderMeta()],
});
