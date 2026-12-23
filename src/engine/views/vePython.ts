// Cảnh chung của các bài Python: bộ nhớ (các hộp biến), màn hình kết quả và chú trăn; hình thứ hai là chương trình.
import { buocDang, dongDang, manHinh, type BaiPython } from '../models/python/baiPython.ts'
import type { KhungHien } from '../models/python/chay.ts'
import { vaoBuoc } from '../models/tungDong.ts'
import type { Palette, View } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { veMat, type NetMat } from './nhanVat.ts'
import { chuaNut, chuaNutPhu, coChu, coVuaBoNho, nenPhang, nuaManDT, veBoNho, veChuongTrinh, veManHinh, type Khung } from './veTin.ts'

/** Chú trăn cuộn tròn, người bạn chạy chương trình. (x, y) là giữa đáy, r là nửa bề ngang; cao chừng 2,3r. */
export function veTran(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, net: NetMat, c: Palette): void {
  const vien = Math.max(1.5, r * 0.06) * c.line
  const dam = phaMau(ctx, c.green, c.surface, 0.2)
  const dom = phaMau(ctx, c.yellow, c.surface, 0.15)
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  // Một khúc thân: nét to màu viền, đè nét nhỏ hơn màu xanh.
  const khuc = (day: number, ve: () => void) => {
    for (const [w, mau] of [[day + 2 * vien, c.ink], [day, dam]] as const) {
      ctx.strokeStyle = mau
      ctx.lineWidth = w
      ctx.beginPath()
      ve()
      ctx.stroke()
    }
  }
  const dot = (px: number, py: number, s: number) => {
    ctx.fillStyle = dom
    ctx.beginPath()
    ctx.ellipse(px, py, s * 1.35, s, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  // Đuôi thò ra bên phải.
  khuc(r * 0.16, () => {
    ctx.moveTo(x + r * 0.6, y - r * 0.16)
    ctx.quadraticCurveTo(x + r * 1.05, y - r * 0.1, x + r * 1.12, y - r * 0.44)
  })
  // Hai vòng thân.
  khuc(r * 0.4, () => ctx.ellipse(x, y - r * 0.32, r * 0.76, r * 0.1, 0, 0, Math.PI * 2))
  for (const k of [-0.62, -0.2, 0.22, 0.64]) dot(x + r * k, y - r * (0.22 + 0.06 * (1 - Math.abs(k))), r * 0.075)
  khuc(r * 0.36, () => ctx.ellipse(x - r * 0.04, y - r * 0.68, r * 0.5, r * 0.08, 0, 0, Math.PI * 2))
  for (const k of [-0.4, 0, 0.36]) dot(x + r * k, y - r * 0.6, r * 0.065)
  // Cổ uốn chữ S lên đầu.
  khuc(r * 0.34, () => {
    ctx.moveTo(x + r * 0.34, y - r * 0.78)
    ctx.bezierCurveTo(x + r * 0.62, y - r * 1.18, x - r * 0.3, y - r * 1.12, x - r * 0.06, y - r * 1.62)
  })
  // Lưỡi chẻ đôi, thò ra bên trái.
  ctx.strokeStyle = c.red
  ctx.lineWidth = Math.max(1.5, r * 0.07)
  ctx.beginPath()
  ctx.moveTo(x - r * 0.5, y - r * 1.62)
  ctx.lineTo(x - r * 0.8, y - r * 1.54)
  ctx.lineTo(x - r * 0.98, y - r * 1.62)
  ctx.moveTo(x - r * 0.8, y - r * 1.54)
  ctx.lineTo(x - r * 0.95, y - r * 1.42)
  ctx.stroke()
  // Đầu.
  ctx.fillStyle = dam
  ctx.strokeStyle = c.ink
  ctx.lineWidth = vien
  ctx.beginPath()
  ctx.ellipse(x - r * 0.06, y - r * 1.76, r * 0.6, r * 0.44, -0.08, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x - r * 0.08, y - r * 1.78, r * 0.5, net, c)
  ctx.restore()
}

export const netTheoBuoc = (s: BaiPython): NetMat => {
  const l = buocDang(s).loai
  return l === 'loi' ? 'ngac' : l === 'in' || l === 'xong' ? 'cuoi' : s.i === 0 ? 'ngu' : 'vui'
}

export interface CanhPython {
  /** Các biến dùng làm chỉ số, theo tên danh sách: { A: ['i', 'j'] }. */
  conTro?: Readonly<Record<string, readonly string[]>>
  /** Chữ hiện khi chưa có biến nào. */
  trong?: string
  /** Luôn ghi tên vùng (chương trình chính, hàm...). */
  hienTen?: boolean
  /** Vẽ thêm cảnh riêng của bài ở phần trên, chiếm `phan` chiều cao. */
  canh?: { phan: number; ve(k: Khung, co: number): void }
  /** Phần chiều cao dành cho màn hình kết quả. 0: chương trình không in gì nên không vẽ màn hình. */
  phanManHinh?: number
  /** Đặt bộ nhớ và màn hình cạnh nhau (dành cho bài có cảnh riêng): phần bề ngang của bộ nhớ. Lúc đó không vẽ chú trăn. */
  ngang?: number
  /** Những biến đã có trong cảnh riêng nên không vẽ lại ở bộ nhớ. */
  an?: readonly string[]
  /** Không vẽ bộ nhớ: cảnh riêng đã thay cho nó. */
  boNho?: false
}

/** Chia khung: cảnh riêng ở trên, bộ nhớ ở giữa, màn hình ở dưới. Chừa hàng nút ở góc trên. */
export function boCucPython(view: View, cc: CanhPython): { canh: Khung | null; nho: Khung; man: Khung; co: number; le: number } {
  const { width: w, height: h } = view
  const co = coChu(view, 25)
  const le = Math.max(8, co * 0.8)
  const tren = chuaNut(view)
  const hMan = h * (cc.phanManHinh ?? 0.3)
  if (!cc.canh && !cc.ngang && (cc.phanManHinh ?? 0.3) < 0.5 && nuaManDT(view)) {
    const [wNho, hO] = [(w - 3 * le) * 0.6, h - tren - le]
    return { canh: null, nho: { x: le, y: tren, w: wNho, h: hO }, man: { x: 2 * le + wNho, y: tren, w: w - 3 * le - wNho, h: hO }, co, le }
  }
  if (hMan === 0 && cc.canh) return { canh: { x: le, y: tren, w: w - 2 * le, h: h - tren - le }, nho: { x: 0, y: 0, w: 1, h: 1 }, man: { x: 0, y: 0, w: 1, h: 0 }, co, le }
  const hCanh = cc.canh ? h * cc.canh.phan : 0
  const yNho = tren + hCanh
  if (cc.boNho === false && cc.canh)
    return { canh: { x: le, y: tren, w: w - 2 * le, h: h - hMan - le * 1.5 - tren }, nho: { x: le, y: tren, w: w - 2 * le, h: 1 }, man: { x: le, y: h - hMan - le * 0.8, w: w - 2 * le - co * 5.4, h: hMan }, co, le }
  // Khung đứng (hai hình đặt cạnh nhau, điện thoại): xếp cảnh, bộ nhớ, màn hình thành ba tầng cho đủ bề ngang.
  if (cc.ngang && cc.canh && w < h * 1.12) {
    const hC = h * Math.min(0.42, cc.canh.phan)
    const hM = h * 0.24
    return {
      canh: { x: le, y: tren, w: w - 2 * le, h: hC - le * 0.5 },
      nho: { x: le, y: tren + hC, w: w - 2 * le, h: h - tren - hC - hM - le * 1.6 },
      man: { x: le, y: h - hM - le * 0.8, w: w - 2 * le, h: hM },
      co,
      le,
    }
  }
  if (cc.ngang) {
    const wNho = (w - 3 * le) * cc.ngang
    const hDuoi = h - yNho - le * 0.8
    return {
      canh: cc.canh ? { x: le, y: tren, w: w - 2 * le, h: hCanh - le * 0.5 } : null,
      nho: { x: le, y: yNho, w: wNho, h: hDuoi },
      man: { x: 2 * le + wNho, y: yNho + co * 0.5, w: w - 3 * le - wNho, h: hDuoi - co * 0.5 },
      co,
      le,
    }
  }
  return {
    canh: cc.canh ? { x: le, y: tren, w: w - 2 * le, h: hCanh - le * 0.5 } : null,
    nho: { x: le, y: yNho, w: w - 2 * le, h: h - hMan - le * 1.6 - yNho },
    man: { x: le, y: h - hMan - le * 0.8, w: w - 2 * le - co * 5.4, h: hMan },
    co,
    le,
  }
}

/** Cỡ chữ của bộ nhớ, tính một lần cho cả lượt chạy (theo lúc nhiều biến nhất) để các hộp không co lại giữa chừng. */
const nhoCo = new WeakMap<object, { khoa: string; co: number }>()
const locBien = (khung: readonly KhungHien[], an?: readonly string[]): readonly KhungHien[] => (an ? khung.map((f) => ({ ten: f.ten, bien: f.bien.filter((b) => !an.includes(b.ten)) })) : khung)
export function coBoNhoCaBai(ctx: CanvasRenderingContext2D, s: BaiPython, k: Khung, co: number, hienTen?: boolean, an?: readonly string[]): number {
  const khoa = [k.w, k.h, co].map(Math.round).join()
  const cu = nhoCo.get(s.vet)
  if (cu?.khoa === khoa) return cu.co
  let kq = co * 1.5
  const daXem = new Set<string>()
  for (const v of s.vet.buoc) {
    const b = { khung: locBien(v.khung, an) }
    // Các bước có cùng tên biến và cùng độ dài giá trị thì xếp chỗ như nhau, khỏi tính lại.
    const dau = b.khung.map((f) => f.bien.map((v) => v.ten + (v.muc ? `[${v.muc.length}]` : v.giaTri.length)).join()).join('|')
    if (daXem.has(dau)) continue
    daXem.add(dau)
    kq = Math.min(kq, coVuaBoNho(ctx, k, b.khung, co, hienTen ?? b.khung.length > 1))
  }
  nhoCo.set(s.vet, { khoa, co: kq })
  return kq
}

export function vePython(ctx: CanvasRenderingContext2D, s: BaiPython, view: View, cc: CanhPython = {}): void {
  const { palette: c } = view
  nenPhang(ctx, view)
  const b = boCucPython(view, cc)
  if (cc.canh && b.canh) cc.canh.ve(b.canh, b.co)
  const bd = buocDang(s)
  if (cc.boNho !== false) veBoNho(ctx, b.nho, locBien(bd.khung, cc.an), bd.doi, c, b.co, { trong: cc.trong ?? 'Chưa có biến nào', hienTen: cc.hienTen, conTro: cc.conTro, u: vaoBuoc(s), co: coBoNhoCaBai(ctx, s, b.nho, b.co, cc.hienTen, cc.an) })
  if (cc.phanManHinh === 0) return
  const m = manHinh(s)
  veManHinh(ctx, b.man, m.dong, c, b.co, { loi: m.loi, moi: m.moi || m.loi !== undefined })
  if (cc.ngang || b.man.x > b.le) return // màn hình nằm cạnh bộ nhớ thì hết chỗ cho chú trăn
  const r = Math.min(b.co * 2.2, b.man.h * 0.42)
  veTran(ctx, view.width - b.le - b.co * 2.75, b.man.y + b.man.h - r * 0.05, r, netTheoBuoc(s), c)
}

/** Hình thứ hai: chương trình, dòng đang chạy được tô. */
export function veMaPython(ctx: CanvasRenderingContext2D, s: BaiPython, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coChu(view, 24)
  const le = Math.max(8, co * 0.8)
  const tren = chuaNutPhu(view)
  veChuongTrinh(ctx, { x: le, y: tren, w: w - 2 * le, h: h - tren - le }, { dong: s.dong, dang: dongDang(s), loi: buocDang(s).loai === 'loi' }, c, co * 1.1)
}
