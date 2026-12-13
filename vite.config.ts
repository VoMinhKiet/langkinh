import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base '/langkinh/': trang chạy ở https://<tài khoản>.github.io/langkinh/ (GitHub Pages).
export default defineConfig({
  base: '/langkinh/',
  plugins: [react()],
})
