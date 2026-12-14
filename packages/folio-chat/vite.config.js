import { defineConfig } from 'vite'

// Two outputs: ESM (for bundlers / npm) and a single IIFE file (for a plain <script> tag).
export default defineConfig({
  build: {
    lib: { entry: 'src/index.js', name: 'FolioChat', formats: ['es', 'iife'], fileName: (f) => (f === 'es' ? 'folio-chat.js' : 'folio-chat.iife.js') },
    minify: true,
    sourcemap: false,
  },
})
