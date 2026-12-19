import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
// base '/langkinh/': trang chạy ở https://<tài khoản>.github.io/langkinh/ (GitHub Pages).
export default defineConfig({
  base: '/langkinh/',
  plugins: [react()],
  // Test công thức và hàm thuần (model): chạy trong Node, không cần trình duyệt.
  test: { include: ['src/**/*.test.ts'] },
})
