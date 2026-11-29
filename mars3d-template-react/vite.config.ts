import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mars3dPlugin } from "vite-plugin-mars3d";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 5174
  },
  plugins: [
    react(),
    mars3dPlugin(),
  ],
});
