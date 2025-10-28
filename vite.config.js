import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',  // Ensures correct asset paths
  server: {
    host: true, // Allows external access if needed
    port: 5173, // Default Vite port
  },
  build: {
    outDir: 'dist', // Ensures build output is in 'dist'
  },
});