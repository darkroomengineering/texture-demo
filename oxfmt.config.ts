import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  ignorePatterns: [
    // The darkroom-styling Vite plugin rewrites these on every dev and build run.
    "styles/css/media.css",
    "styles/css/root.css",
    "styles/css/tailwind.css",
  ],
});
