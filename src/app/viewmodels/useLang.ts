import { useCallback, useEffect, useRef, useState } from 'react'
import { chamLang, conChoMac, dipCuaNgay, loiLang, NHO_CHAM, PHAN_UNG_LANG, type PhanUngLang } from '../models/lang.ts'
import { PREF_TU_DO } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Lăng ở lời chào: đang diễn phản ứng nào, nói gì, và hôm nay mặc đồ dịp nào. `lan` tăng mỗi lần chạm để diễn lại từ đầu. */
export function useLang() {
  const [mac] = usePersistentState(PREF_TU_DO)
  const [dip] = useState(() => dipCuaNgay(new Date()))
  const [dien, setDien] = useState<{ ve: PhanUngLang | null; lan: number }>({ ve: null, lan: 0 })
  const nho = useRef(NHO_CHAM)
  const dang = useRef<PhanUngLang | null>(null)
  const hen = useRef(0)

  const cham = useCallback(() => {
    const kq = chamLang(nho.current, performance.now(), dang.current)
    nho.current = kq.nho
    const { ve } = kq
    if (!ve) return
    dang.current = ve
    setDien((d) => ({ ve, lan: d.lan + 1 }))
    window.clearTimeout(hen.current)
    hen.current = window.setTimeout(() => {
      dang.current = null
      setDien((d) => ({ ...d, ve: null }))
    }, PHAN_UNG_LANG[ve].dai)
  }, [])
  useEffect(() => () => window.clearTimeout(hen.current), [])

  return { dip, macDoDip: dip !== null && conChoMac(dip, mac), ve: dien.ve, lan: dien.lan, loi: dien.ve ? loiLang(dien.ve, dip) : '', cham }
}
