import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

// Đường dẫn gốc của trang. Mặc định '/langkinh/' (GitHub Pages: https://<tài khoản>.github.io/langkinh/).
// Đổi hosting thì chỉ cần đặt biến môi trường VITE_BASE (vd VITE_BASE=/ khi chạy trên tên miền riêng),
// manifest, service worker và router đều đi theo giá trị này.
const base = process.env.VITE_BASE ?? '/langkinh/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      // 'prompt': bản mới không tự thay thế giữa chừng, để người dùng bấm "Tải lại" (xem UpdateToast).
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Lăng Kính',
        short_name: 'Lăng Kính',
        description: 'Mô phỏng trực quan, sinh động các môn Khoa học tự nhiên, Toán, Tin cho học sinh lớp 6–12.',
        lang: 'vi',
        dir: 'ltr',
        id: base,
        start_url: base,
        scope: base,
        display: 'standalone',
        // Màu theo giao diện mặc định "Sinh động" (--accent và --bg trong src/styles/themes.css).
        theme_color: '#6c4cf1',
        background_color: '#eaf6ff',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Lưu sẵn toàn bộ tài nguyên để mở được khi mất mạng.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2,webmanifest}'],
        // Đường dẫn dùng HashRouter nên mọi điều hướng đều về index.html.
        navigateFallback: `${base}index.html`,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  // Test công thức và hàm thuần (model): chạy trong Node, không cần trình duyệt.
  test: { include: ['src/**/*.test.ts'] },
})
