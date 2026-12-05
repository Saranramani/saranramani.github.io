import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the build work both at https://<user>.github.io/
// and at https://<user>.github.io/<repo-name>/ without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
})
