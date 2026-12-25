import { useEffect, useState } from 'react'
import { PREF_LT_PHIM } from '../../models/preferences.ts'
import { usePersistentState } from '../usePersistentState.ts'

const CAM_UNG = '(hover: none) and (pointer: coarse)'

/** Máy cảm ứng thì hiện bàn phím code của app, người dùng đổi được sang bàn phím của máy. Máy tính thì không cần. */
export function useBanPhim() {
  const [cham, datCham] = useState(() => matchMedia(CAM_UNG).matches)
  const [kieu, datKieu] = usePersistentState(PREF_LT_PHIM)
  useEffect(() => {
    const m = matchMedia(CAM_UNG)
    const doi = () => datCham(m.matches)
    // Safari 13 trở về trước chỉ có addListener, nhưng app chỉ hỗ trợ từ iOS 15.
    m.addEventListener('change', doi)
    return () => m.removeEventListener('change', doi)
  }, [])
  return { cham, rieng: cham && kieu === 'lang', kieu, doiKieu: () => datKieu((k) => (k === 'lang' ? 'may' : 'lang')) }
}
export type BanPhimCode = ReturnType<typeof useBanPhim>
