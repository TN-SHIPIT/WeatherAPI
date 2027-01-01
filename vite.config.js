import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, '.', '')
  const unsplashAccessKey = env.UNSPLASH_ACCESS_KEY

  if (command === 'serve' && !unsplashAccessKey) {
    throw new Error(
      'UNSPLASH_ACCESS_KEY is missing. Add it to .env.local and restart Vite.'
    )
  }

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/unsplash': {
          target: 'https://api.unsplash.com',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/unsplash/, ''),
          configure(proxy) {
            proxy.on('proxyReq', request => {
              request.setHeader(
                'Authorization',
                `Client-ID ${unsplashAccessKey}`
              )
            })
          },
        },
      },
    },
  }
})