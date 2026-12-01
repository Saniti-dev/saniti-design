import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Playground: a live specimen of the design system, served from playground/.
// It imports src/ directly, so token and component edits show up instantly.
export default defineConfig({
  root: "playground",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../dist-playground", emptyOutDir: true },
  server: { port: 5180 },
});
