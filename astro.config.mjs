import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://greatcircuitsfallquiet.com",
  output: "static",
  adapter: vercel({
    imageService: true,
  }),
  integrations: [sitemap(), mdx(), svelte()],
  markdown: {
    shikiConfig: {
      theme: "monokai",
    },
  },
  prefetch: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
