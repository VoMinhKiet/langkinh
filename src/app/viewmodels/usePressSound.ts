import { useEffect } from 'react'
import { phatNot, TIENG_NUT, TIENG_THE_BAI } from '../models/sound.ts'

const SELECTOR = '.nut, .the-mon, .the-bai'

/** Phát tiếng kalimba khẽ khi bấm nút hoặc thẻ nếu người dùng đã bật âm thanh (html[data-sound="on"]). */
export function usePressSound(): void {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (document.documentElement.dataset.sound !== 'on') return
      if (!(e.target instanceof Element)) return
      const el = e.target.closest<HTMLElement>(SELECTOR)
      if (!el || (el instanceof HTMLButtonElement && el.disabled)) return
      phatNot(el.matches('.the-bai') ? TIENG_THE_BAI : TIENG_NUT)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
