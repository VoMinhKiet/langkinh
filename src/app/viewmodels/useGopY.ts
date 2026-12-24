import { useEffect, useRef, useState } from 'react'
import { cauGoi, doiY, dongGoi, LINK_GUI, TRA_LOI_TRONG, type MucThich } from '../models/gopY.ts'
import { useSettingsMenu } from './useSettingsMenu.ts'

/** viet: đang điền · thieu: bấm gửi mà chưa chọn nét mặt · gui: đang gửi · loi: không gửi được · xong: đã gửi. */
export type TinhTrangGopY = 'viet' | 'thieu' | 'gui' | 'loi' | 'xong'

const TU_DONG_MS = 3800
const CHO_GUI_MS = 15000

/**
 * Bảng Góp ý ở đầu trang. Đóng, mở như bảng Cài đặt; đóng giữa chừng thì câu trả lời vẫn còn.
 * Đây là chỗ duy nhất trong app gửi dữ liệu ra ngoài, và chỉ khi người dùng bấm gửi (trang Bảo mật ghi đúng như vậy).
 */
export function useGopY() {
  const { open, toggle, wrapRef, triggerRef, onBlur } = useSettingsMenu()
  const [traLoi, setTraLoi] = useState(TRA_LOI_TRONG)
  const [tinhTrang, setTinhTrang] = useState<TinhTrangGopY>('viet')
  const bangRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || tinhTrang !== 'xong') return
    const hen = window.setTimeout(toggle, TU_DONG_MS)
    return () => window.clearTimeout(hen)
  }, [open, tinhTrang, toggle])

  const bamNut = () => {
    if (!open && tinhTrang === 'xong') setTinhTrang('viet')
    toggle()
  }

  const gui = async () => {
    const goi = dongGoi(traLoi)
    if (tinhTrang === 'gui') return
    if (!goi) {
      setTinhTrang('thieu')
      bangRef.current?.scrollTo({ top: 0 })
      return
    }
    setTinhTrang('gui')
    try {
      // no-cors: Google Form không cho trang khác đọc phần trả lời, nên app chỉ biết là đã gửi đi được hay chưa.
      await fetch(LINK_GUI, { method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', body: goi, signal: AbortSignal.timeout?.(CHO_GUI_MS) })
      setTraLoi(TRA_LOI_TRONG)
      setTinhTrang('xong')
      triggerRef.current?.focus({ preventScroll: true }) // nút Gửi vừa biến mất
      bangRef.current?.scrollTo({ top: 0 })
    } catch {
      setTinhTrang('loi')
    }
  }

  return {
    open,
    bamNut,
    wrapRef,
    triggerRef,
    onBlur,
    bangRef,
    traLoi,
    tinhTrang,
    cauGoi: cauGoi(traLoi),
    chonMuc: (muc: MucThich) => {
      setTraLoi((t) => ({ ...t, muc }))
      if (tinhTrang === 'thieu') setTinhTrang('viet')
    },
    bamY: (y: string) => setTraLoi((t) => doiY(t, y)),
    viet: (nhan: string) => setTraLoi((t) => ({ ...t, nhan })),
    gui,
  }
}
