import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Deploying to a subpath (e.g. GitHub Pages at username.github.io/repo/)?
// Set VITE_BASE_PATH="/repo/" when building. Root-domain deploys
// (Vercel/Netlify/most static hosts) need no change — defaults to "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
});
