import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './views/components/Layout.tsx'
import { HomePage } from './views/pages/HomePage.tsx'
import { NotFoundPage } from './views/pages/NotFoundPage.tsx'
import { PhapLyPage } from './views/pages/PhapLyPage.tsx'
import { SimPage } from './views/pages/SimPage.tsx'

/** Tải khi mở, vì bảng hóa chất chỉ trang này dùng. */
const PhanUngPage = lazy(() => import('./views/pages/PhanUngPage.tsx'))

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="bai/:id" element={<SimPage />} />
          <Route path="phan-ung" element={<Suspense fallback={<p role="status">Đang mở phòng thí nghiệm…</p>}><PhanUngPage /></Suspense>} />
          <Route path="chinh-sach/:slug" element={<PhapLyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
