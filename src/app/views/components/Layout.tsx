import { Outlet } from 'react-router'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'

export function Layout() {
  return (
    <div className="trang">
      <Header />
      <main className="noi-dung">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
