import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base = nom du dépôt GitHub, car le site est servi sur
// https://kevinperstner16-ui.github.io/portofolio-kevin/
export default defineConfig({
  base: "/portofolio-kevin/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    // La 3D (three.js) est importée dynamiquement dans Hero.tsx :
    // elle forme son propre fichier, téléchargé seulement sur ordinateur.
    chunkSizeWarningLimit: 1000,
  },
});
