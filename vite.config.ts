/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { allowedHosts: ['.trycloudflare.com'] },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          calendar: ['@fullcalendar/core', '@fullcalendar/react', '@fullcalendar/daygrid', '@fullcalendar/timegrid', '@fullcalendar/list', '@fullcalendar/interaction'],
          supabase: ['@supabase/supabase-js'],
        },
      },
    },
  },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', env: { VITE_SUPABASE_URL: '', VITE_SUPABASE_ANON_KEY: '' } },
})
