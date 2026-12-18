// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // GitHub Pages: https://<usuario>.github.io/<repositorio>
  site: "https://brunofomena.github.io",
  base: "/portifolio",
  vite: {
    plugins: [tailwindcss()],
  },
});
