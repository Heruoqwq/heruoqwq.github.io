import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { themeBootstrap } from "./src/theme";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "blog-theme",
      transformIndexHtml: () => [{ tag: "script", children: themeBootstrap, injectTo: "head-prepend" }],
    },
  ],
});
