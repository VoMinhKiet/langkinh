import { useSyncExternalStore } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'
import { introStore } from '../../models/intro.ts'
import { usePressSound } from '../../viewmodels/usePressSound.ts'
import { useRipple } from '../../viewmodels/useRipple.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { Intro } from './Intro.tsx'
import { NenDong } from './NenDong.tsx'
import { UpdateToast } from './UpdateToast.tsx'

export function Layout() {
  const { pathname } = useLocation()
  const dangChieuIntro = useSyncExternalStore(introStore.subscribe, introStore.getSnapshot)
  const nho = useManHinhNho()
  useRipple()
  usePressSound()

  return (
    <>
      <Intro />
      <UpdateToast />
      {/* inert: đang chiếu intro thì phần trang phía sau không nhận focus hay click. */}
      <div className="trang" inert={dangChieuIntro}>
        {/* Nền động nằm ngoài khung chuyển trang để không bị lệch vị trí khi đang chạy hiệu ứng. Chỉ ở trang chủ. */}
        {pathname === '/' && <NenDong />}
        {/* Điện thoại đang mở một bài: trang bài có thanh gọn riêng, nhường chỗ cho hình. */}
        {!(nho && pathname.startsWith('/bai/')) && <Header />}
        <main className="noi-dung">
          {/* key theo đường dẫn: đổi trang thì phát lại hiệu ứng chuyển trang. */}
          <div key={pathname} className="trang-vao">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
