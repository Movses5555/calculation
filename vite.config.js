import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['a94272a4b777.ngrok-free.app'] // replace with your ngrok URL host
  }
})
