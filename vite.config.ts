import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base matches the GitHub Pages project path: https://shadowblade1015.github.io/HorizonForgeSystem/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/HorizonForgeSystem/',
})
