import { useEffect, type RefObject } from 'react'
import type { DiemVe, KeoDef, Params } from '../models/types.ts'
import type { SimRunner } from './SimRunner.ts'

/** Con trỏ xê dịch ít hơn ngần này pixel thì coi là bấm, không phải kéo. */
const RUNG_TAY = 6

/**
 * Kéo trực tiếp vật trên hình bằng chuột hoặc cảm ứng, theo `keo` của hình đó (hình chính hoặc hình thứ hai). Kết quả kéo là giá trị tham số,
 * nên thanh trượt, ô nhập và hình luôn khớp nhau. Chạm ra ngoài vật thì trang vẫn cuộn bình thường.
 */
export function useCanvasDrag(runner: SimRunner, canvasRef: RefObject<HTMLCanvasElement | null>, keo: KeoDef<unknown> | undefined): void {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !keo) return
    let dang: string | null = null
    let tu: DiemVe | null = null // chỗ bắt đầu bấm; null khi đã thành kéo

    let dau: { d: DiemVe; p: Params } | undefined

    const diem = (e: { clientX: number; clientY: number }): DiemVe => {
      const r = canvas.getBoundingClientRect()
      // Hình vẽ nằm trong viền của canvas (xem useCanvasRenderer) nên trừ viền ra.
      return { x: e.clientX - r.left - canvas.clientLeft, y: e.clientY - r.top - canvas.clientTop, width: canvas.clientWidth, height: canvas.clientHeight }
    }
    const tim = (d: DiemVe) => keo.tim(runner.state, runner.ui.params, d)

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      tu = diem(e)
      dang = tim(tu)
      if (!dang) return
      dau = { d: tu, p: runner.ui.params }
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      const d = diem(e)
      if (dang) {
        if (tu && keo.bam && Math.hypot(d.x - tu.x, d.y - tu.y) < RUNG_TAY) return
        tu = null
        runner.keoTrenHinh = true
        runner.setParams(keo.toi(runner.state, runner.ui.params, dang, d, dau))
      } else if (e.pointerType === 'mouse') canvas.style.cursor = tim(d) ? 'grab' : ''
    }
    const onUp = (e: PointerEvent) => {
      if (dang && tu && keo.bam && e.type === 'pointerup') runner.setParams(keo.bam(runner.state, runner.ui.params, dang))
      dang = null
      runner.keoTrenHinh = false
      canvas.style.cursor = ''
    }
    // Chạm đúng vật thì chặn cuộn trang để kéo được; phải nghe touchstart không passive mới chặn được.
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (e.touches.length === 1 && tim(diem(t))) e.preventDefault()
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('touchstart', onTouch, { passive: false })
    return () => {
      runner.keoTrenHinh = false
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('touchstart', onTouch)
    }
  }, [runner, canvasRef, keo])
}
