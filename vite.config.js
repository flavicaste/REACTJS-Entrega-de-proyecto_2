import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' garantiza que los assets funcionen en cualquier subruta de GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: './',
});
