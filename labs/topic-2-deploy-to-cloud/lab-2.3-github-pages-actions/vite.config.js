import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
//
// `base` is the URL path your assets are served from.
//  - Vercel and local dev serve at the domain root, so base is '/'.
//  - GitHub Pages serves at https://<user>.github.io/<repo>/, so its assets
//    must be requested from '/<repo>/' — otherwise you get a blank page and
//    404s for the JS/CSS bundle.
// One config serves both hosts: we read the base from the VITE_BASE env var.
// The Pages workflow (.github/workflows/deploy.yml) sets VITE_BASE=/skillforge/;
// everywhere else it is unset and falls back to '/'.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
