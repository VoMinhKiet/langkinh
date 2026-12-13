import { Outlet, useLocation } from 'react-router'
import { usePressSound } from '../../viewmodels/usePressSound.ts'
import { useRipple } from '../../viewmodels/useRipple.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { NenDong } from './NenDong.tsx'

export function Layout() {
  const { pathname } = useLocation()
  useRipple()
  usePressSound()

  return (
    <div className="trang">
      {/* Nền động nằm ngoài khung chuyển trang để không bị lệch vị trí khi đang chạy hiệu ứng. Chỉ ở trang chủ. */}
      {pathname === '/' && <NenDong />}
      <Header />
      <main className="noi-dung">
        {/* key theo đường dẫn: đổi trang thì phát lại hiệu ứng chuyển trang. */}
        <div key={pathname} className="trang-vao">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
