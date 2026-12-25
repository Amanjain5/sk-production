import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      tailwindcss(),
      svgr({
        svgrOptions: {
          typescript: false,
        },
      }),
      react(),
    ],
    base: '/',
    build: {
      minify: 'esbuild',
      cssMinify: true,
      sourcemap: false,
      target: 'esnext',
      rollupOptions: {
        treeshake: true,
      },
      reportCompressedSize: true,
      chunkSizeWarningLimit: 1000,
      assetsDir: '',
    },
    esbuild: {
      target: 'esnext',
    },
    optimizeDeps: {
      force: true,
      include: ['react', 'react-dom'],
    },
  }
})
