import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/friend-construction/', // <--- ДОБАВИТЬ ЭТУ СТРОКУ
  plugins: [react(), tailwindcss()],
})