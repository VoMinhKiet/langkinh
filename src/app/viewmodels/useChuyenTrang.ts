import { useCallback, useEffect, useRef, type RefObject } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * Khi bấm liên kết sang trang khác: cuộn lên đầu và đưa focus vào nội dung chính, để người dùng bàn phím và trình đọc
 * màn hình bắt đầu từ trang mới thay vì kẹt ở chỗ cũ. Bấm Quay lại thì để trình duyệt tự khôi phục vị trí cuộn.
 * `toiNoiDung` dùng cho nút "Bỏ qua tới nội dung chính" và khi đóng thông báo.
 */
export function useChuyenTrang(): { noiDungRef: RefObject<HTMLElement | null>; toiNoiDung: () => void } {
  const { pathname } = useLocation()
  const kieu = useNavigationType()
  const noiDungRef = useRef<HTMLElement | null>(null)
  const trangCu = useRef(pathname)

  const toiNoiDung = useCallback(() => noiDungRef.current?.focus(), [])

  useEffect(() => {
    if (trangCu.current === pathname) return
    trangCu.current = pathname
    if (kieu !== 'PUSH') return
    window.scrollTo(0, 0)
    noiDungRef.current?.focus({ preventScroll: true })
  }, [pathname, kieu])

  return { noiDungRef, toiNoiDung }
}
