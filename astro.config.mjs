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
      fallbacks: ["serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Neco-Variable.woff2"],
            weight: "300 400 500 600 700",
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/Neco-VariableItalic.woff2"],
            weight: "300 400 500 600 700",
            style: "italic",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Polymath",
      cssVariable: "--font-polymath",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Polymath-Bold.otf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
    },
  ],
  integrations: [sitemap(), svelte(), mdx()],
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
