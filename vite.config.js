import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Note the change here

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: "/notes-web-app/",
})