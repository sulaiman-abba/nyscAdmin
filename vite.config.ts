import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
 base: '/nyscAdmin/', // <-- Added this for GitHub Pages deployment
 plugins: [react()],
 resolve: {
   alias: {
     '@': path.resolve(__dirname, 'src'),
   },
 },
 build: {
   rollupOptions: {
     output: {
       manualChunks(id) {
         if (id.includes('node_modules')) {
           return 'vendor'
         }
       },
     },
   },
 },
})
