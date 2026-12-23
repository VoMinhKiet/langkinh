import { useContext, useEffect, useRef, useSyncExternalStore, type RefObject } from 'react'
import { MAU_BUT, type DiemLaser, type MucBut, type Net } from '../models/giang.ts'
import type { ButUi, ButVe } from './ButVe.ts'
import { GiangContext } from './giangContext.ts'
import { readThemeColor } from './readThemeColor.ts'

/** Vệt laser tắt sau ngần này mili giây. */
const TAT = 260

/** Hàm vẽ do View đưa vào. `don`: 1rem tính bằng pixel, để nét to theo cỡ chữ khi chiếu. */
export interface CachVe {
  net(ctx: CanvasRenderingContext2D, cac: readonly Net[], w: number, h: number, muc: MucBut, don: number): void
  laser(ctx: CanvasRenderingContext2D, vet: readonly DiemLaser[], muc: MucBut, don: number): void
}

const CAT: ButUi = { mo: false, kieu: 'tuDo', mau: 'c-red', soNet: 0, coHinh: false }
const khongNghe = () => () => {}

export function useButUi(but: ButVe | null): ButUi {
  return useSyncExternalStore(but?.subscribe ?? khongNghe, but?.getUi ?? (() => CAT))
}

const donVi = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
const docMuc = (el: Element): MucBut => ({ ...(Object.fromEntries(MAU_BUT.map((m) => [m.id, readThemeColor(m.id, el)])) as Omit<MucBut, 'vien'>), vien: readThemeColor('surface', el) })
const itChuyenDong = () => document.documentElement.classList.contains('no-fx') || matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Lớp phủ trên hình khi giảng: bút vẽ, chấm laser hoặc đèn pin. Laser và đèn pin chỉ đi theo chuột, không chặn thao tác nào nên vẫn kéo được vật trên hình.
 * Bút vẽ thì nhận hết thao tác trên hình cho tới khi cất bút. `batDauVe`: gọi khi đặt bút, để hình tạm dừng.
 */
export function useLopGiang(ve: CachVe, batDauVe?: () => void): { lopRef: RefObject<HTMLDivElement | null>; canvasRef: RefObject<HTMLCanvasElement | null>; denRef: RefObject<HTMLDivElement | null>; che: 'but' | 'laser' | 'denpin' | null } {
  const { conTro, but } = useContext(GiangContext)
  const { mo } = useButUi(but)
  const lopRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const denRef = useRef<HTMLDivElement>(null)
  const goi = useRef({ ve, batDauVe })
  const che = mo ? 'but' : conTro === 'thuong' ? null : conTro

  useEffect(() => {
    goi.current = { ve, batDauVe }
  })
  useEffect(() => but?.gan(), [but])

  // Bút vẽ.
  useEffect(() => {
    const [lop, canvas] = [lopRef.current, canvasRef.current]
    const ctx = canvas?.getContext('2d')
    if (che !== 'but' || !but || !lop || !canvas || !ctx) return
    let [w, h, raf] = [0, 0, 0]
    let muc = docMuc(lop)
    let don = donVi()
    const veLai = () => {
      raf = 0
      ctx.clearRect(0, 0, w, h)
      goi.current.ve.net(ctx, but.cacNet, w, h, muc, don)
    }
    const hen = () => {
      raf ||= requestAnimationFrame(veLai)
    }
    const doCo = () => {
      ;[w, h] = chinhCo(canvas, ctx, lop)
      muc = docMuc(lop)
      don = donVi()
      veLai()
    }
    const cho = (e: PointerEvent, lam: (x: number, y: number) => void) => {
      const r = lop.getBoundingClientRect()
      lam((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    }
    const xuong = (e: PointerEvent) => {
      if (e.button !== 0 || but.dangVe()) return
      lop.setPointerCapture(e.pointerId)
      goi.current.batDauVe?.()
      cho(e, (x, y) => but.batDau(x, y))
    }
    const di = (e: PointerEvent) => {
      if (!but.dangVe() || !lop.hasPointerCapture(e.pointerId)) return
      let doi = false
      // Chuột và bút cảm ứng báo dày hơn nhịp màn hình: lấy cả các điểm bị gộp để nét nhanh không bị gãy.
      const cac = e.getCoalescedEvents?.() ?? []
      for (const q of cac.length ? cac : [e]) cho(q, (x, y) => (doi = but.keo(x, y, w, h) || doi))
      if (doi) hen()
    }
    const len = (e: PointerEvent) => {
      if (but.dangVe() && lop.hasPointerCapture(e.pointerId)) but.ketThuc(w, h)
    }
    const quanSat = new ResizeObserver(doCo)
    quanSat.observe(lop)
    const giaoDien = new MutationObserver(doCo)
    giaoDien.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    const bo = but.subscribe(hen)
    lop.addEventListener('pointerdown', xuong)
    lop.addEventListener('pointermove', di)
    lop.addEventListener('pointerup', len)
    lop.addEventListener('pointercancel', len)
    return () => {
      cancelAnimationFrame(raf)
      quanSat.disconnect()
      giaoDien.disconnect()
      bo()
      lop.removeEventListener('pointerdown', xuong)
      lop.removeEventListener('pointermove', di)
      lop.removeEventListener('pointerup', len)
      lop.removeEventListener('pointercancel', len)
    }
  }, [che, but])

  // Laser và đèn pin.
  useEffect(() => {
    const lop = lopRef.current
    const khung = lop?.parentElement
    if (!lop || !khung || (che !== 'laser' && che !== 'denpin')) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    let [w, h, raf] = [0, 0, 0]
    let muc = docMuc(lop)
    let don = donVi()
    const vet: { x: number; y: number; luc: number }[] = []
    const veVet = (luc: number) => {
      raf = 0
      if (!ctx) return
      ctx.clearRect(0, 0, w, h)
      while (vet.length > 1 && luc - vet[0].luc > TAT) vet.shift()
      if (!vet.length) return
      goi.current.ve.laser(ctx, vet.map((d, i) => ({ x: d.x, y: d.y, tuoi: i === vet.length - 1 ? 0 : Math.min(1, Math.max(0, (luc - d.luc) / TAT)) })), muc, don)
      if (vet.length > 1) raf = requestAnimationFrame(veVet)
    }
    const di = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = lop.getBoundingClientRect()
      const [x, y] = [e.clientX - r.left, e.clientY - r.top]
      lop.classList.add('dang-chi')
      if (denRef.current) denRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (!ctx) return
      if (itChuyenDong()) vet.length = 0
      vet.push({ x, y, luc: performance.now() })
      raf ||= requestAnimationFrame(veVet)
    }
    const roi = () => {
      lop.classList.remove('dang-chi')
      vet.length = 0
      if (ctx) raf ||= requestAnimationFrame(veVet)
    }
    const quanSat = new ResizeObserver(() => {
      if (canvas && ctx) [w, h] = chinhCo(canvas, ctx, lop)
      muc = docMuc(lop)
      don = donVi()
    })
    quanSat.observe(lop)
    khung.addEventListener('pointermove', di)
    khung.addEventListener('pointerleave', roi)
    return () => {
      cancelAnimationFrame(raf)
      quanSat.disconnect()
      lop.classList.remove('dang-chi')
      khung.removeEventListener('pointermove', di)
      khung.removeEventListener('pointerleave', roi)
    }
  }, [che])

  return { lopRef, canvasRef, denRef, che }
}

function chinhCo(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, lop: HTMLElement): [number, number] {
  const [w, h, dpr] = [lop.clientWidth, lop.clientHeight, window.devicePixelRatio || 1]
  canvas.width = Math.max(1, Math.round(w * dpr))
  canvas.height = Math.max(1, Math.round(h * dpr))
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return [w, h]
}
