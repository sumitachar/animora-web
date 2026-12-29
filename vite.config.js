import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // 🔥 remove './'
    },
  },

  server: {
    host: true,
    port: 3000,
    strictPort: true,
  },

  preview: {
    port: 3000,
    strictPort: true,
  },

  build: {
    sourcemap: true,
    chunkSizeWarningLimit: 1000,

    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "ui-icons": ["lucide-react"],
        },
      },
    },
  },
});
