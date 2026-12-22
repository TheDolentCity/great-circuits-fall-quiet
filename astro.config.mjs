import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://greatcircuitsfallquiet.com",
  output: "static",
  adapter: vercel({
    imageService: true,
  }),
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Neco",
      cssVariable: "--font-neco",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Neco-Variable.woff2"],
            weight: "normal",
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/Neco-VariableItalic.woff2"],
            weight: "normal",
            style: "italic",
          },
        ],
      },
    },
  ],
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
