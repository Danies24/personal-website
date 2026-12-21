import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  // The dev server listens on this computer only, so nobody else on the network can reach it.
  server: {
    host: "localhost",
    port: 8080,
  },
  // No source maps in the production build: visitors do not get the original source.
  build: {
    sourcemap: false,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
