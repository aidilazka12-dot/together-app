import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ command, mode }) => ({
  plugins: [react(), tailwind()],
  define: { __DEMO__: JSON.stringify(command === "serve" || mode === "uat") },
  build: { outDir: mode === "uat" ? "dist-uat" : "dist" },
}));
