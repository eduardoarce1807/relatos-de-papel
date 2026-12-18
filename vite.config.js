import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // El catálogo simulado (~500 libros) va embebido en el bundle; en la Actividad 2
    // vendrá del back-end y el bundle bajará de tamaño.
    chunkSizeWarningLimit: 900,
  },
});
