import { fileURLToPath } from 'node:url'
import tailwind from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  plugins: [
    tailwind(),
    
tanstackStart(command === 'build' ? { prerender: { enabled: true, concurrency: 1, crawlLinks: false } } : undefined),

    react(),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
}))
