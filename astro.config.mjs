// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pradnyaprameswara.github.io",
  base: "/kabinet-merah-putih",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
