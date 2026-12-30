import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow previewing the dev server through ngrok tunnels (any subdomain).
    // Only affects `npm run dev`; production builds are not impacted.
    allowedHosts: ['.ngrok-free.app'],
  },
})
