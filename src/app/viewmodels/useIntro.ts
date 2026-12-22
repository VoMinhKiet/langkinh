import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { INTRO_SCENES_MS, introStore } from '../models/intro.ts'
import { playTick } from '../models/sound.ts'

/** Thời gian chờ cho hiệu ứng mờ dần ở cuối (ms). */
const RA_MS = 350

/** Tiếng nhẹ ở đầu mỗi cảnh (chỉ khi người dùng đã bật âm thanh): [độ trễ ms, tần số Hz]. */
const TIENG_THEO_CANH: readonly (readonly [number, number][])[] = [
  [],
  [[0, 520]],
  [[200, 660], [750, 880]],
  [[0, 659], [350, 784], [700, 880], [1050, 1047], [1400, 1319]], // 5 bong bóng = 5 nốt đi lên
]

/** Có được dùng chuyển động không: không nếu giao diện Cổ điển (đứng yên), đã tắt hiệu ứng, hoặc máy bật "giảm chuyển động". */
export function choPhepChuyenDong(): boolean {
  const html = document.documentElement
  if (html.classList.contains('no-fx') || html.dataset.theme === 'codien') return false
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Diễn tiến phần giới thiệu: tự chuyển cảnh theo INTRO_SCENES_MS rồi dừng ở màn hình cuối (không tự đóng),
 * phát tiếng nhẹ, nhận Esc để bỏ qua (ở màn hình cuối thì Enter, Space hoặc bấm vào màn hình cũng vào app),
 * và dọn hết bộ hẹn giờ khi kết thúc hoặc khi component bị gỡ.
 */
export function useIntro(): {
  scene: number
  leaving: boolean
  skip: () => void
  skipRef: RefObject<HTMLButtonElement | null>
} {
  const [scene, setScene] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const skipRef = useRef<HTMLButtonElement | null>(null)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    setLeaving(true)
    window.setTimeout(() => introStore.finish(), RA_MS)
  }, [])

  // Chuyển cảnh theo giờ.
  useEffect(() => {
    let t = 0
    const timers: number[] = []
    INTRO_SCENES_MS.forEach((ms, i) => {
      t += ms
      timers.push(window.setTimeout(() => setScene(i + 1), t))
    })
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [finish])

  // Tiếng đầu mỗi cảnh.
  useEffect(() => {
    if (document.documentElement.dataset.sound !== 'on') return
    const timers = TIENG_THEO_CANH[scene].map(([delay, freq]) => window.setTimeout(() => playTick(freq), delay))
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [scene])

  // Esc bỏ qua; focus vào nút Bỏ qua ngay khi mở để Enter/Space cũng bỏ qua được.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish()
    }
    document.addEventListener('keydown', onKeyDown)
    skipRef.current?.focus({ preventScroll: true })
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [finish])

  return { scene, leaving, skip: finish, skipRef }
}
