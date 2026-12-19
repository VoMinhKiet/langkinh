import { useEffect, useState } from 'react'
import { cacBuocSapXepNoiBot, type BuocSapXep } from '../models/sapXep.ts'

const DAY_MAU = [3, 5, 2, 4, 1]
const BUOC = cacBuocSapXepNoiBot(DAY_MAU)
const CHO_BAT_DAU_MS = 900
const MOI_BUOC_MS = 230

/**
 * Dãy đang được sắp xếp (nổi bọt) cho phần minh họa ở intro.
 * `chay` false: dừng ở dãy ban đầu. `coChuyenDong` false (giao diện Cổ điển, tắt hiệu ứng, giảm chuyển động):
 * khi `chay` thì hiện luôn kết quả đã sắp, không chạy từng bước.
 */
export function useSapXepDemo(chay: boolean, coChuyenDong: boolean): BuocSapXep {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!chay || !coChuyenDong) return
    let k = 0
    let timer = 0
    const batDau = window.setTimeout(() => {
      timer = window.setInterval(() => {
        k += 1
        setI(k)
        if (k >= BUOC.length - 1) window.clearInterval(timer)
      }, MOI_BUOC_MS)
    }, CHO_BAT_DAU_MS)
    return () => {
      window.clearTimeout(batDau)
      window.clearInterval(timer)
    }
  }, [chay, coChuyenDong])

  if (!chay) return BUOC[0]
  return BUOC[coChuyenDong ? i : BUOC.length - 1]
}
