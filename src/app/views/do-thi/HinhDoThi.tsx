import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { DoThi } from '../../viewmodels/do-thi/DoThi.ts'
import { docMauVe } from './mauVe.ts'
import { veDoThi } from './veDoThi.ts'

const MUI_TEN: Record<string, readonly [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }

/** Hình đồ thị: vẽ lại khi trạng thái báo đổi, và chuyển thao tác chuột, ngón tay, bàn phím thành lệnh. `children`: nút Công cụ đè lên hình. */
export function HinhDoThi({ dt, children }: { dt: DoThi; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const mau = docMauVe(cv)
    let hen = 0
    let truoc = 0
    // Máy chiếu phóng cỡ chữ gốc: hình phóng theo cùng tỉ lệ, để số và nét vẽ cũng to lên.
    let phongTheo = 1
    const khung = (luc: number) => {
      hen = 0
      const con = dt.nhip(Math.min(50, luc - truoc))
      truoc = luc
      const { rong, cao } = dt.v2
      if (!rong || !cao) return
      const k = Math.min(devicePixelRatio || 1, 2) * phongTheo
      const [w, h] = [Math.round(rong * k), Math.round(cao * k)]
      if (cv.width !== w || cv.height !== h) {
        cv.width = w
        cv.height = h
      }
      ctx.setTransform(k, 0, 0, k, 0, 0)
      dt.thayDoThi(veDoThi(ctx, dt, mau))
      if (con) veLai()
    }
    const veLai = () => {
      if (!hen) hen = requestAnimationFrame(khung)
    }
    const boNghe = dt.ngheVe(veLai)
    const co = new ResizeObserver(() => {
      phongTheo = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16
      dt.datCo(cv.clientWidth / phongTheo, cv.clientHeight / phongTheo)
    })
    co.observe(cv)

    /* Ngón tay và chuột */
    const tay = new Map<number, readonly [number, number]>()
    let cach = 0 // khoảng cách hai ngón ở lần trước
    let quang = 0 // đã kéo bao xa, để phân biệt chạm với kéo
    const cho = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect()
      return [(e.clientX - r.left) / phongTheo, (e.clientY - r.top) / phongTheo] as const
    }
    const nhan = (e: PointerEvent) => {
      if (e.button) return
      cv.setPointerCapture(e.pointerId)
      const p = cho(e)
      tay.set(e.pointerId, p)
      quang = cach = 0
      if (tay.size === 1) dt.cam(...p, e.pointerType === 'mouse' ? 18 : 30)
      else dt.boNam()
      cv.classList.add('keo')
    }
    const dich = (e: PointerEvent) => {
      const p = cho(e)
      const cu = tay.get(e.pointerId)
      if (!cu) {
        if (e.pointerType === 'mouse') cv.classList.toggle('tren-nam', dt.re(...p))
        return
      }
      const [dx, dy] = [p[0] - cu[0], p[1] - cu[1]]
      quang += Math.hypot(dx, dy)
      tay.set(e.pointerId, p)
      if (tay.size > 1) {
        const [a, b] = [...tay.values()]
        const c = Math.hypot(a[0] - b[0], a[1] - b[1])
        if (cach) dt.phong(c / cach, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        cach = c
      } else if (dt.namDang >= 0) dt.keoNamToi(...p)
      else if (dt.che === '3' || quang > 4) dt.keoNen(dx, dy)
    }
    const tha = (e: PointerEvent) => {
      if (!tay.delete(e.pointerId)) return
      cach = 0
      if (tay.size) return
      const cham = e.type === 'pointerup' && quang <= 4 && dt.namDang < 0
      dt.tha()
      if (cham) dt.cham1(...cho(e))
      cv.classList.remove('keo')
    }
    const lan = (e: WheelEvent) => {
      e.preventDefault()
      dt.phong(Math.exp(-e.deltaY * 0.0015), ...cho(e))
    }
    const phim = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const h = MUI_TEN[e.key]
      const buoc = dt.che === '2' ? 40 : 11
      if (h) dt.keoNen(h[0] * buoc, h[1] * buoc)
      else if (e.key === '+' || e.key === '=') dt.phong(1.25)
      else if (e.key === '-') dt.phong(0.8)
      else return
      e.preventDefault()
    }
    cv.addEventListener('pointerdown', nhan)
    cv.addEventListener('pointermove', dich)
    cv.addEventListener('pointerup', tha)
    cv.addEventListener('pointercancel', tha)
    cv.addEventListener('pointerleave', dt.roiHinh)
    cv.addEventListener('wheel', lan, { passive: false })
    cv.addEventListener('dblclick', dt.veGiua)
    cv.addEventListener('keydown', phim)
    return () => {
      cancelAnimationFrame(hen)
      boNghe()
      co.disconnect()
      cv.removeEventListener('pointerdown', nhan)
      cv.removeEventListener('pointermove', dich)
      cv.removeEventListener('pointerup', tha)
      cv.removeEventListener('pointercancel', tha)
      cv.removeEventListener('pointerleave', dt.roiHinh)
      cv.removeEventListener('wheel', lan)
      cv.removeEventListener('dblclick', dt.veGiua)
      cv.removeEventListener('keydown', phim)
    }
  }, [dt])

  return (
    <div className="dt-hinh">
      <canvas ref={canvas} className="dt-canvas" tabIndex={0} role="application" aria-label={dt.moTa} />
      {dt.ngoaiKhung && (
        <button type="button" className="dt-ngoai" onClick={dt.veGiua}>
          <Icon ten="veGiua" /> Đồ thị ở ngoài khung. Bấm để đưa vào
        </button>
      )}
      {children}
      <div className="dt-nut" role="group" aria-label="Khung nhìn">
        <button type="button" aria-label="Phóng to" title="Phóng to" onClick={() => dt.phong(1.3)}><Icon ten="phongTo" /></button>
        <button type="button" aria-label="Thu nhỏ" title="Thu nhỏ" onClick={() => dt.phong(1 / 1.3)}><Icon ten="thuNho" /></button>
        <button type="button" aria-label="Vừa khung" title="Vừa khung" onClick={dt.veGiua}><Icon ten="veGiua" /></button>
      </div>
      <p className="dt-meo" data-tat={!dt.meo.hien || undefined}>{dt.meo.chu}</p>
    </div>
  )
}
