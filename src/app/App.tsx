import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './views/components/Layout.tsx'
import { HomePage } from './views/pages/HomePage.tsx'
import { NotFoundPage } from './views/pages/NotFoundPage.tsx'
import { SimPage } from './views/pages/SimPage.tsx'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="bai/:id" element={<SimPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
