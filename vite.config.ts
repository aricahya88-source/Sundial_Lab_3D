import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths make the same build work on a project page,
  // a user page, or a custom domain without changing the repository name.
  base: './',
  build: {
    target: 'es2022',
    sourcemap: true,
  },
})
