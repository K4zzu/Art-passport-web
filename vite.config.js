import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // rutas relativas: sirve igual en usuario.github.io/repo/, en un dominio propio o al renombrar el repo
  base: './',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: 'docs', // GitHub Pages: rama main, carpeta /docs
    emptyOutDir: true,
    chunkSizeWarningLimit: 700, // three.js
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon-48.png'],
      manifest: {
        name: 'Pasaporte para colorear',
        short_name: 'Pasaporte',
        description: 'Fauna y flora de Colombia para colorear por números.',
        lang: 'es-CO',
        display: 'standalone',
        background_color: '#4b0b21',
        theme_color: '#14251a',
        categories: ['games', 'education', 'entertainment'],
        icons: [
          { src: 'icono-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icono-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icono-adaptable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5e6, // las láminas pesan 3 MB sin comprimir
        globPatterns: ['**/*.{js,css,html,json,webp}', '**/*-latin-*.woff2'],
        globIgnores: ['**/*-latin-ext-*'],
        runtimeCaching: [
          // la música se guarda la primera vez que suena, no al instalar
          {
            urlPattern: /\.(?:mp3|woff2)$/,
            handler: 'CacheFirst',
            options: { cacheName: 'medios', expiration: { maxEntries: 20 } },
          },
        ],
      },
    }),
  ],
  test: { environment: 'node', include: ['tests/**/*.test.js'], setupFiles: './tests/preparar.js' },
});
