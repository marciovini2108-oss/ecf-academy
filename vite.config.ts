import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import { buildSitemapXml } from "./src/data/sitemap";

function sitemapPlugin(): Plugin {
  return {
    name: "ecf-academy-sitemap",
    apply: "build",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: buildSitemapXml(),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/tests/setup.ts",
  },
});
