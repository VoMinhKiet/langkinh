import { useEffect } from 'react'
import { phatNot, TIENG_THE_BAI } from '../models/sound.ts'
import { NOT_THUONG, ThangAm } from '../models/thangAm.ts'

const SELECTOR = 'button, .nut, .the-bai'

/**
 * Tiếng kalimba khẽ khi bấm nút hoặc thẻ, nếu người dùng đã bật âm thanh (html[data-sound="on"]). Bấm liên tục thì tiếng đi lên theo thang Đô trưởng;
 * tới Đô cao thì có chuỗi nốt thưởng và gọi `thuong` (view tung pháo màu quanh nút vừa bấm). Thẻ bài mở sang trang khác nên giữ một tiếng riêng.
 */
export function usePressSound(thuong: (nut: HTMLElement) => void): void {
  useEffect(() => {
    const thang = new ThangAm()
    const onClick = (e: MouseEvent) => {
      if (document.documentElement.dataset.sound !== 'on') return
      if (!(e.target instanceof Element)) return
      const el = e.target.closest<HTMLElement>(SELECTOR)
      if (!el || (el instanceof HTMLButtonElement && el.disabled)) return
      if (el.closest('.ban-phim')) return // gõ code thì phím bấm liên tục, kêu theo từng phím là ồn
      if (el.matches('.the-bai')) {
        phatNot(TIENG_THE_BAI)
        return
      }
      const lan = thang.bam(performance.now())
      phatNot(lan.not)
      if (!lan.thuong) return
      for (const [tre, not] of NOT_THUONG) window.setTimeout(() => phatNot(not), tre)
      thuong(el)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [thuong])
}
