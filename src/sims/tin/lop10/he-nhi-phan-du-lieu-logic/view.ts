import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { DiemVe, KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { veBangNho } from '../../../../engine/views/veBangNho.ts'
import { veDau, veRobot } from '../../../../engine/views/veDoVat.ts'
import { chuVua, coChu, khungPhu, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { bangBen, BUOC, CHU, doiBit, KY_HIEU, lanChia, NHIP, PHEP, SO_BIT, SO_COT, tachLuyThua, type Bit, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D

/** Vị trí các cột và các hàng đèn, chỉ dựa vào cỡ khung để bấm chuột tính lại được. */
function boCuc(w: number, h: number, p: Params) {
  const xep = p.buoc === BUOC.cong || p.buoc === BUOC.logic
  const n = p.buoc === BUOC.cong ? SO_COT : SO_BIT
  const trai = w * (xep ? 0.13 : 0.03)
  const o = (w - trai - w * (xep ? 0.12 : 0.03)) / n
  const x = (i: number) => trai + (n - 1 - i + 0.5) * o
  if (!xep) return { x, o, n, r: Math.min(o * 0.34, h * (p.buoc === BUOC.dayDen ? 0.13 : 0.095)), yA: h * (p.buoc === BUOC.dayDen ? 0.36 : 0.34), yB: -1, yKq: -1, yGia: h * (p.buoc === BUOC.dayDen ? 0.63 : 0.53), yNho: -1 }
  const r = Math.min(o * 0.42, h * 0.075)
  if (p.buoc === BUOC.cong) return { x, o, n, r, yA: h * 0.47, yB: h * 0.64, yKq: h * 0.86, yGia: h * 0.24, yNho: h * 0.345 }
  if (p.phep === PHEP.NOT) return { x, o, n, r, yA: h * 0.45, yB: -1, yKq: h * 0.78, yGia: h * 0.27, yNho: -1 }
  return { x, o, n, r, yA: h * 0.41, yB: h * 0.6, yKq: h * 0.84, yGia: h * 0.25, yNho: -1 }
}

/** Bóng đèn: đèn thức (1) màu vàng có tia sáng, đèn ngủ (0) màu nhạt. Có mặt thì chữ số nằm ở đuôi đèn. */
function veDen(ctx: Ctx, x: number, y: number, r: number, bit: Bit, c: Palette, coMat: boolean): void {
  ctx.save()
  ctx.lineWidth = 2.2 * c.line
  ctx.strokeStyle = c.ink
  if (bit && coMat) {
    ctx.strokeStyle = c.yellow
    ctx.lineWidth = 3 * c.line
    ctx.beginPath()
    for (let k = 0; k < 7; k++) {
      const g = Math.PI * (1 + k / 6)
      ctx.moveTo(x + Math.cos(g) * r * 1.2, y + Math.sin(g) * r * 1.2)
      ctx.lineTo(x + Math.cos(g) * r * 1.42, y + Math.sin(g) * r * 1.42)
    }
    ctx.stroke()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.2 * c.line
  }
  if (coMat) veKhung(ctx, x - r * 0.45, y + r * 0.72, r * 0.9, r * 1.05, r * 0.18, phaMau(ctx, c.surface, c.muted, 0.3), c.ink, 2 * c.line)
  ctx.fillStyle = bit ? phaMau(ctx, c.yellow, c.surface, 0.15) : phaMau(ctx, c.surface, c.muted, 0.18)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  if (coMat) {
    veMat(ctx, x, y, r * 0.9, bit ? 'vui' : 'ngu', c)
    phongChu(ctx, c, r * 0.8, true)
    ctx.fillText(String(bit), x, y + r * 1.36)
  } else {
    phongChu(ctx, c, r * 1.15, bit === 1)
    ctx.fillText(String(bit), x, y + r * 0.06)
  }
  ctx.restore()
}
/** Chỗ chưa có kết quả: vòng nét đứt. */
function veCho(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  ctx.save()
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1.8 * c.line
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  ctx.textBaseline = 'middle'
  const b = boCuc(w, h, p)
  const cd = s.canh[s.i]
  const ke = s.canh[Math.min(s.i + 1, s.canh.length - 1)]
  const u = sangBuocSau(s, NHIP, 0.35)
  const co = coChu(view, 28)
  // Cột đang làm.
  if (cd.dang >= 0) {
    const [tren, duoi] = p.buoc === BUOC.doi ? [b.yA - b.r * 1.45, b.yGia + co] : [b.yGia - co * 1.1, b.yKq + b.r * 1.25]
    veKhung(ctx, b.x(cd.dang) - b.o * 0.49, tren, b.o * 0.98, duoi - tren, 8, phaMau(ctx, c.surface, c.accent, 0.2), c.accent, 2 * c.line)
  }
  if (p.buoc === BUOC.dayDen || p.buoc === BUOC.doi) {
    veDayDen(ctx, s, p, view, b, co, ke.xong > cd.xong ? u : 0)
    return
  }
  const cong = p.buoc === BUOC.cong
  const hang = (y: number, bit: readonly Bit[], so: number) => {
    for (let i = 0; i < SO_BIT; i++) veDen(ctx, b.x(i), y, b.r, bit[i], c, false)
    ctx.fillStyle = c.text
    ctx.textAlign = 'right'
    chuVua(ctx, `= ${so}`, w - co * 0.5, y, w * 0.115 - co * 0.5, co * 1.1, c.font, true)
  }
  ctx.textAlign = 'center'
  for (let i = 0; i < b.n; i++) {
    ctx.fillStyle = c.muted
    chuVua(ctx, String(2 ** i), b.x(i), b.yGia, b.o * 0.95, co, c.font, true)
  }
  hang(b.yA, s.bitA, s.A)
  if (b.yB > 0) hang(b.yB, s.bitB, s.B)
  // Vạch ngang như khi đặt tính.
  const yVach = ((b.yB > 0 ? b.yB : b.yA) + b.yKq) / 2
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.5 * c.line
  ctx.beginPath()
  ctx.moveTo(w * 0.02, yVach)
  ctx.lineTo(w * 0.98, yVach)
  ctx.stroke()
  // Hàng kết quả; bit sắp tính lớn dần ở cuối nhịp.
  const soCot = cong ? SO_COT : SO_BIT
  for (let i = 0; i < soCot; i++) {
    if (i < cd.xong) veDen(ctx, b.x(i), b.yKq, b.r, s.kq[i], c, false)
    else if (i < ke.xong && u > 0) veDen(ctx, b.x(i), b.yKq, b.r * u, s.kq[i], c, false)
    else veCho(ctx, b.x(i), b.yKq, b.r, c)
  }
  // Số nhớ: nằm trên cột sẽ được cộng thêm; số nhớ mới bay từ hàng kết quả lên.
  if (cong) {
    ctx.fillStyle = mauChu(ctx, c.red, c)
    ctx.textAlign = 'center'
    phongChu(ctx, c, co, true)
    for (let i = 1; i <= Math.min(SO_COT - 1, ke.xong); i++) {
      if (!s.nho[i]) continue
      const v = i <= cd.xong ? 1 : u
      if (v <= 0) continue
      const x = b.x(i - 1) + (b.x(i) - b.x(i - 1)) * v
      const y = b.yKq + (b.yNho - b.yKq) * v
      veKhung(ctx, x - co * 0.62, y - co * 0.66, co * 1.24, co * 1.32, co * 0.4, phaMau(ctx, c.surface, c.red, 0.18), c.red, 2 * c.line)
      ctx.fillStyle = mauChu(ctx, c.red, c)
      ctx.fillText('1', x, y + co * 0.04)
    }
    ctx.textAlign = 'left'
    chuVua(ctx, CHU.nho, w * 0.02, b.yNho, w * 0.1, co, c.font, true)
  }
  // Ba nhân vật đầu hàng: bạn A, bạn B và robot tính.
  const rMat = Math.min(w * 0.03, h * 0.046)
  const xMat = w * 0.02 + rMat * 1.2
  const xChu = xMat + rMat * 1.35
  veDau(ctx, xMat, b.yA, rMat, 'vui', c, 1)
  if (b.yB > 0) veDau(ctx, xMat, b.yB, rMat, 'vui', c, 0)
  veRobot(ctx, xMat, b.yKq, rMat * 1.05, s.i === s.canh.length - 1 ? 'cuoi' : 'vui', c)
  ctx.fillStyle = c.text
  ctx.textAlign = 'left'
  const rChu = b.x(b.n - 1) - b.o / 2 - xChu
  chuVua(ctx, 'A', xChu, b.yA, rChu, co * 1.1, c.font, true)
  if (b.yB > 0) chuVua(ctx, 'B', xChu, b.yB, rChu, co * 1.1, c.font, true)
  ctx.fillStyle = mauChu(ctx, c.accent, c)
  chuVua(ctx, cong ? '+' : KY_HIEU[p.phep], w * 0.02, b.yB > 0 ? (b.yA + b.yB) / 2 : (b.yA + b.yKq) / 2 - co, w * 0.1, b.yB > 0 ? Math.min(co * 1.2, b.yB - b.yA - rMat * 2.6) : co * 1.2, c.font, true)
  if (s.i === s.canh.length - 1) {
    ctx.fillStyle = c.text
    ctx.textAlign = 'right'
    chuVua(ctx, `= ${s.kq.reduce<number>((t, x, i) => t + x * 2 ** i, 0)}`, w - co * 0.5, b.yKq, w * 0.115 - co * 0.5, co * 1.1, c.font, true)
  }
}

/** Bước 1 và 2: một dây đèn có mặt, bảng giá trị ở dưới; bước 2 thêm cảnh chia kẹo. */
function veDayDen(ctx: Ctx, s: TrangThai, p: Params, view: View, b: ReturnType<typeof boCuc>, co: number, u: number): void {
  const { width: w, height: h, palette: c } = view
  const doi = p.buoc === BUOC.doi
  const xong = s.canh[s.i].xong
  const yDay = b.yA - b.r * 1.9
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.5 * c.line
  ctx.beginPath()
  ctx.moveTo(0, yDay)
  ctx.lineTo(w, yDay)
  for (let i = 0; i < SO_BIT; i++) {
    ctx.moveTo(b.x(i), yDay)
    ctx.lineTo(b.x(i), b.yA - b.r)
  }
  ctx.stroke()
  for (let i = 0; i < SO_BIT; i++) {
    const x = b.x(i)
    if (i < xong) veDen(ctx, x, b.yA, b.r, s.bitA[i], c, true)
    else if (doi && s.i < s.canh.length - 1) veCho(ctx, x, b.yA, b.r, c)
    else veDen(ctx, x, b.yA, b.r, 0, c, true)
    const sang = i < xong && s.bitA[i] === 1
    const cw = Math.min(b.o * 0.86, co * 3)
    veKhung(ctx, x - cw / 2, b.yGia - co * 0.75, cw, co * 1.5, co * 0.35, sang ? phaMau(ctx, c.surface, c.yellow, 0.6) : c.surface, c.ink, (sang ? 2.4 : 1.4) * c.line)
    ctx.fillStyle = sang ? c.text : c.muted
    ctx.textAlign = 'center'
    chuVua(ctx, String(2 ** i), x, b.yGia + co * 0.04, cw * 0.9, co * 1.05, c.font, sang)
  }
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  if (!doi) {
    chuVua(ctx, s.A === 0 || s.bitA.filter(Boolean).length === 1 ? String(s.A) : `${tachLuyThua(s.A)} = ${s.A}`, w / 2, h * 0.785, w * 0.94, co * 1.7, c.font, true)
    chuVua(ctx, `${CHU.nhiPhan}: ${s.A.toString(2)}`, w / 2, h * 0.915, w * 0.9, co * 1.4, c.font)
    return
  }
  // Cảnh chia kẹo: túi kẹo tách thành hai hũ bằng nhau, thừa một viên hoặc không.
  const lan = lanChia(s)
  const cu = u > 0.5 ? s.chia[s.canh[s.i].xong] : null // giữa nhịp chuyển thì đã là phép chia kế
  const d = cu ?? lan
  const y = h * 0.79
  const cao = h * 0.25
  const hu = (x: number, chu: string, mau: string, net: 'vui' | 'cuoi') => {
    const r = Math.min(cao * 0.62, w * 0.085)
    veKhung(ctx, x - r, y - cao / 2, r * 2, cao, r * 0.4, phaMau(ctx, c.surface, mau, 0.4), c.ink, 2.2 * c.line)
    veKhung(ctx, x - r * 0.8, y - cao / 2 - cao * 0.12, r * 1.6, cao * 0.16, r * 0.1, mau, c.ink, 2 * c.line)
    veMat(ctx, x, y - cao * 0.12, Math.min(r * 0.62, cao * 0.3), net, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    chuVua(ctx, chu, x, y + cao * 0.28, r * 1.8, Math.min(co * 1.35, cao * 0.34), c.font, true)
  }
  const dau = (x: number, chu: string) => {
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    phongChu(ctx, c, co * 1.7, true)
    ctx.fillText(chu, x, y)
  }
  if (!d) {
    hu(w / 2, String(s.A), c.accent, 'vui')
    ctx.fillStyle = c.muted
    ctx.textAlign = 'left'
    if (s.i === 0) chuVua(ctx, CHU.keo, w / 2 + Math.min(cao * 0.62, w * 0.085) + co * 0.5, y, w * 0.3, co * 1.1, c.font)
    return
  }
  hu(w * 0.14, String(d.n), c.accent, 'vui')
  dau(w * 0.27, '=')
  hu(w * 0.4, String(d.thuong), c.blue, 'cuoi')
  dau(w * 0.525, '+')
  hu(w * 0.65, String(d.thuong), c.blue, 'cuoi')
  dau(w * 0.77, '+')
  const [xk, r] = [w * 0.88, Math.min(cao * 0.32, w * 0.05)]
  if (d.du) {
    ctx.fillStyle = c.red
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    for (const k of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(xk + k * r * 0.8, y)
      ctx.lineTo(xk + k * r * 1.7, y - r * 0.6)
      ctx.lineTo(xk + k * r * 1.7, y + r * 0.6)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.35)
    ctx.beginPath()
    ctx.arc(xk, y, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  } else veCho(ctx, xk, y, r, c)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  phongChu(ctx, c, Math.min(co * 1.5, r * 1.4), true)
  ctx.fillText(String(d.du), xk, y + r * 0.05)
}

/** Hình thứ hai: bảng chia, quy tắc cộng hoặc bảng chân lí, hàng đang dùng được tô. */
export function drawPhu(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  nenPhang(ctx, view)
  veBangNho(ctx, khungPhu(view), bangBen(s, p), view.palette, view.palette.fontPx * 1.35)
}
export const drawPhu1 = drawPhu

/** Bấm một bóng đèn ở hàng A hoặc hàng B để bật, tắt. */
export const keo: KeoDef<TrangThai> = {
  tim(_s, p, d: DiemVe) {
    const b = boCuc(d.width, d.height, p)
    for (const [ten, y] of [['A', b.yA], ['B', b.yB]] as const) {
      if (y < 0 || Math.abs(d.y - y) > Math.max(b.r * 1.5, 14)) continue
      for (let i = 0; i < SO_BIT; i++) if (Math.abs(d.x - b.x(i)) < b.o / 2) return ten + i
    }
    return null
  },
  toi: (_s, p) => p,
  bam: (_s, p, ten) => ({ ...p, [ten[0]]: doiBit(p[ten[0]], Number(ten.slice(1))) }),
}
