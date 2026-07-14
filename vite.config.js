import { defineConfig } from "vite";

export default defineConfig({
  base: "/not-fight-club/",

  server: {
    open: true,
    port: 3000,
  },
  build: {
    outDir: "dist",
  },
});
