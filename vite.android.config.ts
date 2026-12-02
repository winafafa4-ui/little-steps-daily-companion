import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: resolve(projectRoot, "android-web"),
  publicDir: resolve(projectRoot, "public"),
  base: "./",
  plugins: [
    react(),
    tsconfigPaths({ projects: [resolve(projectRoot, "tsconfig.json")] }),
    tailwindcss(),
  ],
  build: {
    outDir: resolve(projectRoot, "dist/android"),
    emptyOutDir: true,
  },
});