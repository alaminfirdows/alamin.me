// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import cloudflare from "@astrojs/cloudflare"

// https://astro.build/config
export default defineConfig({
  output: "hybrid",
  adapter: cloudflare(),
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes("node_modules")) {
              if (id.includes("react")) return "react"
              if (id.includes("@base-ui")) return "base-ui"
              if (id.includes("lucide-react")) return "lucide"
              return "vendor"
            }
          },
        },
      },
      chunkSizeWarningLimit: 1000,
    },
  },
  integrations: [react()],
})
