import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { profile } from "./src/data/profile.ts";

const META: Record<string, string> = {
  TITLE: profile.seo.title,
  DESCRIPTION: profile.seo.description,
  OG_DESCRIPTION: profile.seo.ogDescription,
};

/** Fills %TITLE%, %DESCRIPTION% and %OG_DESCRIPTION% in index.html from src/data/profile.ts. */
function htmlMeta(): Plugin {
  return {
    name: "html-meta",
    transformIndexHtml: (html) => html.replace(/%([A-Z_]+)%/g, (m, k: string) => META[k] ?? m),
  };
}

export default defineConfig({
  plugins: [react(), htmlMeta()],
});
