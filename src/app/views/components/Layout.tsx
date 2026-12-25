import { useSyncExternalStore } from 'react'
import { Outlet, useLocation } from 'react-router'
import { duLieuStore } from '../../models/duLieuMay.ts'
import { introStore } from '../../models/intro.ts'
import { useChuyenTrang } from '../../viewmodels/useChuyenTrang.ts'
import { usePressSound } from '../../viewmodels/usePressSound.ts'
import { useRipple } from '../../viewmodels/useRipple.ts'
import { BangPhimTat } from './BangPhimTat.tsx'
import { BongBongCongCu } from './BongBongCongCu.tsx'
import { CapSach } from './CapSach.tsx'
import { ChanLoi } from './ChanLoi.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { Intro } from './Intro.tsx'
import { NenDong } from './NenDong.tsx'
import { phaoMau } from './phaoMau.ts'
import { ThongBaoLuuTru } from './ThongBaoLuuTru.tsx'
import { UpdateToast } from './UpdateToast.tsx'

export function Layout() {
  const { pathname } = useLocation()
  const dangChieuIntro = useSyncExternalStore(introStore.subscribe, introStore.getSnapshot)
  // Đổi số mỗi lần xóa dữ liệu trên máy: dùng làm key để Header và thông báo đọc lại tùy chọn từ đầu.
  const lanXoa = useSyncExternalStore(duLieuStore.subscribe, duLieuStore.getSnapshot)
  const { noiDungRef, toiNoiDung } = useChuyenTrang()
  // Trang chạy bài: thông báo nằm dưới nội dung để không đẩy mô phỏng xuống. Trang khác: ngay dưới Header.
  const dangXemBai = /^\/(bai|lap-trinh\/[^/]+)\/./.test(pathname)
  const thongBao = !dangChieuIntro && <ThongBaoLuuTru key={`thong-bao-${lanXoa}`} sauKhiDong={toiNoiDung} />
  useRipple()
  usePressSound(phaoMau)

  return (
    <>
      <Intro />
      <UpdateToast />
      <BangPhimTat />
      {/* inert: đang chiếu intro thì phần trang phía sau không nhận focus hay click. */}
      <div className="trang" inert={dangChieuIntro}>
        {/* Nền động nằm ngoài khung chuyển trang để không bị lệch vị trí khi đang chạy hiệu ứng. Chỉ ở trang chủ. */}
        {pathname === '/' && <NenDong />}
        <button type="button" className="nut toi-noi-dung" onClick={toiNoiDung}>
          Bỏ qua tới nội dung chính
        </button>
        {/* Trang bài có thanh gọn riêng (SimPage), nhường chỗ cho hình. */}
        {!dangXemBai && <Header key={`header-${lanXoa}`} />}
        {!dangXemBai && thongBao}
        <main ref={noiDungRef} className="noi-dung" tabIndex={-1}>
          {/* key theo đường dẫn: đổi trang thì phát lại hiệu ứng chuyển trang. */}
          <div key={pathname} className="trang-vao">
            <ChanLoi>
              <Outlet />
            </ChanLoi>
          </div>
        </main>
        {dangXemBai && thongBao}
        <Footer />
        {pathname === '/' && <CapSach />}
        {pathname === '/' && <BongBongCongCu />}
      </div>
    </>
  )
}
