import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { content } from './src/content.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'html-content',
      transformIndexHtml: (html) =>
        html.replace(/%meta\.(\w+)%/g, (_, key: string) => (content.meta as Record<string, string>)[key] ?? ''),
    },
  ],
})
