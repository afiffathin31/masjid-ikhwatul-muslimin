import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
// import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // penting agar asset paths menjadi "/assets/..." di production
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
