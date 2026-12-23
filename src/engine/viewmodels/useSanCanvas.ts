import { useEffect, useState, type RefObject } from 'react'
import type { DiemVe } from '../models/types.ts'
import type { SanRunner } from './SanRunner.ts'

const HUONG: Record<string, readonly [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

/**
 * Chuột, chạm và bàn phím cho sân chơi. Bàn phím: mũi tên nhảy giữa các chỗ bấm được, Enter hoặc phím cách để bấm
 * (chỗ nào kéo được thì bấm lần đầu là nhấc, tới chỗ mới bấm lần nữa là thả), Ctrl+Z hoàn tác. Trả về câu đọc cho trình đọc màn hình.
 */
export function useSanCanvas(r: SanRunner, ref: RefObject<HTMLCanvasElement | null>): string {
  const [doc, setDoc] = useState('')
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const khung = () => ({ width: canvas.clientWidth, height: canvas.clientHeight })
    const diem = (e: { clientX: number; clientY: number }): DiemVe => {
      const b = canvas.getBoundingClientRect()
      return { x: e.clientX - b.left - canvas.clientLeft, y: e.clientY - b.top - canvas.clientTop, ...khung() }
    }
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      r.tro = -1
      if (r.xuong(diem(e))) canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => r.di(diem(e))
    const onUp = (e: PointerEvent) => r.tha(diem(e))
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        r.lui()
        return
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const h = HUONG[e.key]
      if (h) {
        e.preventDefault()
        setDoc(r.diChuyen(h[0], h[1], khung()))
        const d = r.dangKeo ? r.diemTro(khung()) : null
        if (d) r.di(d)
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (e.repeat) return
        const d = r.diemTro(khung())
        if (!d) setDoc(r.diChuyen(1, 0, khung()))
        else if (r.dangKeo) {
          r.tha(d)
          setDoc('Đã thả')
        } else if (r.xuong(d)) {
          // Chỗ chỉ cần bấm thì xong luôn; chỗ kéo được thì giữ cho tới lần bấm sau.
          setDoc(r.dangKeo ? 'Đang cầm, đi tới chỗ mới rồi bấm lần nữa' : 'Đã bấm')
        }
      }
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('keydown', onKey)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('keydown', onKey)
    }
  }, [r, ref])
  return doc
}
