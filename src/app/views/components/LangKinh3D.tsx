import { useEffect, useRef } from 'react'
import { docMauLangKinh, veLangKinh } from './veLangKinh.ts'

const NHIP = 30 // ms giữa hai khung: khối xoay chậm, không cần 60 hình mỗi giây
const LUC_VONG = 900 // ms để xoay hết một vòng khi bấm

/** Lăng kính 3D lắc nhẹ; mỗi lần `vong` tăng thì xoay thêm một vòng. Cổ điển, tắt hiệu ứng hoặc giảm chuyển động thì đứng yên. */
export function LangKinh3D({ vong }: { vong: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const batDauVong = useRef(-Infinity)

  useEffect(() => {
    if (vong) batDauVong.current = performance.now()
  }, [vong])

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const goc = document.documentElement
    const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)')
    let mau = docMauLangKinh(cv)
    let dung = true
    let hen = 0
    let truoc = -Infinity
    const khung = (luc: number) => {
      hen = dung ? 0 : requestAnimationFrame(khung)
      if (!dung && luc - truoc < NHIP) return
      truoc = luc
      const S = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1))
      if (!S) return
      if (cv.width !== S) cv.width = cv.height = S
      const u = Math.max(0, Math.min(1, (luc - batDauVong.current) / LUC_VONG))
      veLangKinh(ctx, S, dung ? 0.55 : 0.42 + 0.22 * Math.sin(luc / 1250) + 2 * Math.PI * (1 - (1 - u) ** 3), mau)
    }
    const lamLai = () => {
      mau = docMauLangKinh(cv)
      dung = mau.phan || itChuyenDong.matches || goc.classList.contains('no-fx')
      truoc = -Infinity
      cancelAnimationFrame(hen)
      hen = requestAnimationFrame(khung)
    }
    lamLai()
    const doiGiaoDien = new MutationObserver(lamLai)
    doiGiaoDien.observe(goc, { attributes: true, attributeFilter: ['class', 'data-theme'] })
    const doiCo = new ResizeObserver(lamLai)
    doiCo.observe(cv)
    itChuyenDong.addEventListener('change', lamLai)
    return () => {
      cancelAnimationFrame(hen)
      doiGiaoDien.disconnect()
      doiCo.disconnect()
      itChuyenDong.removeEventListener('change', lamLai)
    }
  }, [])

  return <canvas ref={canvas} className="lang-kinh-3d" aria-hidden="true" />
}
