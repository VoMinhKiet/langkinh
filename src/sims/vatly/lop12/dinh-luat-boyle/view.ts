import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import {
  apSuat, BUOC, chuDap, chuNhiet, chuP, chuV, DAP_TAT, DAU, dienTichO, dongBang, khacNhiet, NHAN, NHAN_DO_THI, nguonNhiet, P_MAX_DONG_HO, SO_COT, V_MAX, V_MIN, viTri,
  type BoyleState, type OngKhi,
} from './model.ts'

/** Ống tiêm nằm ngang, đồng hồ áp suất ở đầu bị bịt. Đơn vị U: 10 cm³ khí dài đúng 1 U trên hình. */
function boCuc(w: number, h: number) {
  const U = Math.min(h, w * 0.625) / 10
  const trai = (w - 16 * U) / 2
  return { U, trai, y: h * 0.41, x0: trai + 4.3 * U, xDongHo: trai + 2.05 * U, rDongHo: 1.55 * U, nuaOng: 1.05 * U, ban: h * 0.9 }
}
type BoCuc = ReturnType<typeof boCuc>

const xPit = (b: BoCuc, V: number) => b.x0 + (V / 10) * b.U
/** Từ mặt pit-tông tới nút bấm ở đuôi cần (đơn vị U). */
const CAN = 5.35

/** Bắt được mặt pit-tông hoặc nút bấm ở đuôi cần. */
export function timPit(s: BoyleState, d: DiemVe): 'pit' | 'nut' | null {
  const b = boCuc(d.width, d.height)
  const cham = Math.max(26, b.U * 0.8)
  if (Math.abs(d.y - b.y) > Math.max(30, b.nuaOng * 1.3)) return null
  const x = xPit(b, s.ong.V)
  if (Math.abs(d.x - x - CAN * b.U) < cham) return 'nut'
  return Math.abs(d.x - x - 0.25 * b.U) < cham ? 'pit' : null
}
export function theTichTai(d: DiemVe, ten: string): number {
  const b = boCuc(d.width, d.height)
  const V = ((d.x - b.x0) / b.U - (ten === 'nut' ? CAN : 0.25)) * 10
  return Math.round(Math.min(V_MAX, Math.max(V_MIN, V)))
}

export function drawOngTiem(ctx: CanvasRenderingContext2D, s: BoyleState, p: Params, view: View): void {
  veCanh(ctx, s, s.ong, p, view, true)
}
/** Hình thứ hai của hai bước đầu: cùng lượng khí ấy lúc chưa kéo, để so với hình bên trái. */
export function drawLucDau(ctx: CanvasRenderingContext2D, s: BoyleState, p: Params, view: View): void {
  veCanh(ctx, s, s.mau, p, view, false)
}

function veCanh(ctx: CanvasRenderingContext2D, s: BoyleState, o: OngKhi, p: Params, view: View, chinh: boolean): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const nhiet = chinh ? p.nhietDo : DAU.nhietDo
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.45)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.35)
  ctx.fillRect(0, b.ban, w, h - b.ban)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.ban)
  ctx.lineTo(w, b.ban)
  ctx.stroke()

  veGiaDo(ctx, b, c)
  if (p.buoc === BUOC.nhietDo) veNguonNhiet(ctx, b, s, nhiet, c)
  veOng(ctx, b, o, nhiet, c)
  veHat(ctx, b, o, c)
  if (p.buoc === BUOC.hatKhi) veCuDap(ctx, b, o, c)
  vePit(ctx, b, o, c)
  veVach(ctx, b, fs, c)
  veDongHo(ctx, b, o, fs, c)

  // Chữ dưới ống.
  const y = b.y + b.nuaOng + 0.55 * b.U
  const giua = b.x0 + 3 * b.U
  const bang = (dong: string[], x: number, yb: number) => {
    const { rong } = drawBang(ctx, dong, -2 * w, 0, c, fs)
    drawBang(ctx, dong, x - rong / 2, yb, c, fs)
  }
  if (p.buoc === BUOC.nenKhi) bang([chuV(o)], giua, y)
  if (p.buoc === BUOC.hatKhi) bang([chuDap(o, nhiet), NHAN.trong10s], giua, y)
  if (p.buoc === BUOC.nhietDo) bang([chuNhiet(nhiet)], b.trai + 13.2 * b.U, y)
  if (p.buoc === BUOC.ghiSo) veBangSo(ctx, s, b, w, h, fs, c)
  if (chinh && p.buoc === BUOC.nenKhi && o.V === DAU.V) {
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const nua = ctx.measureText(NHAN.keo).width / 2 + 6
    drawLabel(ctx, NHAN.keo, Math.min(w - nua, xPit(b, o.V) + CAN * b.U), b.y + b.nuaOng + fs, c, c.accent)
  }
}

/** Hai chân đỡ ống tiêm trên mặt bàn. */
function veGiaDo(ctx: CanvasRenderingContext2D, b: BoCuc, c: Palette): void {
  ctx.fillStyle = c.muted
  ctx.globalAlpha = 0.5
  for (const x of [0.45, 5.55]) {
    ctx.beginPath()
    ctx.roundRect(b.x0 + (x - 0.14) * b.U, b.y, 0.28 * b.U, b.ban - b.y, 0.1 * b.U)
    ctx.roundRect(b.x0 + (x - 0.5) * b.U, b.ban - 0.22 * b.U, b.U, 0.22 * b.U, 0.1 * b.U)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

/** Đun bằng nến hoặc ướp bằng đá, chỉ có ở bước Nhiệt độ. */
function veNguonNhiet(ctx: CanvasRenderingContext2D, b: BoCuc, s: BoyleState, t: number, c: Palette): void {
  const { kieu, muc } = nguonNhiet(t)
  if (kieu === 'khong') return
  const { U } = b
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.lineJoin = 'round'
  if (kieu === 'nen') {
    for (const dx of [2, 4]) {
      const x = b.x0 + dx * U
      const yNen = b.ban - 1.5 * U
      ctx.fillStyle = c.surface
      ctx.beginPath()
      ctx.roundRect(x - 0.32 * U, yNen, 0.64 * U, 1.5 * U, 0.1 * U)
      ctx.fill()
      ctx.stroke()
      const cao = U * (0.55 + 0.75 * muc) * (1 + 0.05 * Math.sin(s.t * 5 + dx))
      for (const [k, mau] of [[1, phaMau(ctx, c.red, c.yellow, 0.35)], [0.55, c.yellow]] as const) {
        ctx.fillStyle = mau
        ctx.beginPath()
        ctx.moveTo(x, yNen - 0.08 * U - cao * k)
        ctx.quadraticCurveTo(x + 0.42 * U * k, yNen - 0.08 * U - cao * 0.35 * k, x, yNen - 0.08 * U)
        ctx.quadraticCurveTo(x - 0.42 * U * k, yNen - 0.08 * U - cao * 0.35 * k, x, yNen - 0.08 * U - cao * k)
        ctx.fill()
        if (k === 1) ctx.stroke()
      }
    }
    return
  }
  const soVien = 1 + Math.ceil(muc * 5)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.85)
  for (let i = 0; i < soVien; i++) {
    const hang = i < 4 ? 0 : 1
    const x = b.x0 + (1.2 + (i % 4) * 1.05 + hang * 0.52) * U
    ctx.beginPath()
    ctx.roundRect(x, b.ban - (0.85 + hang * 0.88) * U, 0.92 * U, 0.85 * U, 0.16 * U)
    ctx.fill()
    ctx.stroke()
  }
}

function veOng(ctx: CanvasRenderingContext2D, b: BoCuc, o: OngKhi, t: number, c: Palette): void {
  const { U, x0, y, nuaOng } = b
  // Vỏ ống bằng nhựa trong.
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.roundRect(x0, y - nuaOng, 6.35 * U, 2 * nuaOng, [0.35 * U, 0, 0, 0.35 * U])
  ctx.fill()
  // Khí: càng bị nén, màu càng đậm; càng nóng, màu càng ngả đỏ.
  const mau = phaMau(ctx, c.blue, c.red, Math.max(0, (t - DAU.nhietDo) / (100 - DAU.nhietDo)) * 0.8)
  ctx.fillStyle = phaMau(ctx, c.surface, mau, Math.min(0.55, 0.07 + 0.11 * o.p))
  ctx.beginPath()
  ctx.roundRect(x0, y - nuaOng, xPit(b, o.V) - x0, 2 * nuaOng, [0.35 * U, 0, 0, 0.35 * U])
  ctx.fill()
}

/** Pit-tông cao su, cần đẩy, nút bấm; vẽ kèm viền vỏ ống để cần nằm trong ống. */
function vePit(ctx: CanvasRenderingContext2D, b: BoCuc, o: OngKhi, c: Palette): void {
  const { U, x0, y, nuaOng } = b
  const x = xPit(b, o.V)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.fillStyle = phaMau(ctx, c.surface, c.accent, 0.45)
  ctx.beginPath()
  ctx.roundRect(x + 0.5 * U, y - 0.26 * U, (CAN - 0.55) * U, 0.52 * U, 0.08 * U)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(x + (CAN - 0.18) * U, y - 0.95 * U, 0.36 * U, 1.9 * U, 0.14 * U)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = phaMau(ctx, c.ink, c.muted, 0.45)
  ctx.beginPath()
  ctx.roundRect(x, y - nuaOng + 1, 0.55 * U, 2 * nuaOng - 2, 0.12 * U)
  ctx.fill()
  ctx.stroke()
  // Viền ống và hai tai cầm ở miệng ống.
  ctx.beginPath()
  ctx.roundRect(x0, y - nuaOng, 6.35 * U, 2 * nuaOng, [0.35 * U, 0, 0, 0.35 * U])
  ctx.stroke()
  ctx.lineWidth = 5 * c.line
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x0 + 6.35 * U, y - nuaOng - 0.35 * U)
  ctx.lineTo(x0 + 6.35 * U, y - nuaOng)
  ctx.moveTo(x0 + 6.35 * U, y + nuaOng)
  ctx.lineTo(x0 + 6.35 * U, y + nuaOng + 0.35 * U)
  ctx.stroke()
  ctx.lineCap = 'butt'
}

/** Mười hai hạt khí. Một hạt có mặt cười để mắt theo dõi riêng nó. */
function veHat(ctx: CanvasRenderingContext2D, b: BoCuc, o: OngKhi, c: Palette): void {
  const { U, x0, y, nuaOng } = b
  const r = 0.2 * U
  const rTo = 0.34 * U
  const dai = xPit(b, o.V) - x0
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.6 * c.line
  for (let i = o.hat.length - 1; i >= 0; i--) {
    const h = o.hat[i]
    const R = i === 0 ? rTo : r
    const hx = x0 + R + viTri(h.doc) * (dai - 2 * R)
    const hy = y - nuaOng + R + 2 + viTri(h.ngang) * (2 * nuaOng - 2 * R - 4)
    ctx.fillStyle = i === 0 ? c.yellow : c.blue
    ctx.beginPath()
    ctx.arc(hx, hy, R, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    if (i === 0 && R >= 6) veMat(ctx, hx, hy, R, 'vui', c)
  }
}

/** Ba vạch nhỏ toé ra ở chỗ hạt vừa đập vào pit-tông, mờ dần. */
function veCuDap(ctx: CanvasRenderingContext2D, b: BoCuc, o: OngKhi, c: Palette): void {
  const x = xPit(b, o.V) - 0.06 * b.U
  ctx.save()
  ctx.strokeStyle = c.red
  ctx.lineWidth = 3 * c.line
  ctx.lineCap = 'round'
  for (const d of o.dap) {
    const k = d.tuoi / DAP_TAT
    const y = b.y - b.nuaOng + 0.3 * b.U + d.cho * (2 * b.nuaOng - 0.6 * b.U)
    ctx.globalAlpha = 1 - k
    const r1 = b.U * (0.16 + 0.2 * k)
    const r2 = r1 + b.U * 0.24
    ctx.beginPath()
    for (const g of [Math.PI * 0.72, Math.PI, Math.PI * 1.28]) {
      ctx.moveTo(x + Math.cos(g) * r1, y + Math.sin(g) * r1)
      ctx.lineTo(x + Math.cos(g) * r2, y + Math.sin(g) * r2)
    }
    ctx.stroke()
  }
  ctx.restore()
}

/** Vạch chia thể tích phía trên ống, 10 cm³ một vạch có số. */
function veVach(ctx: CanvasRenderingContext2D, b: BoCuc, fs: number, c: Palette): void {
  const { U, x0, y, nuaOng } = b
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  for (let i = 0; i <= 12; i++) {
    ctx.moveTo(x0 + (i * U) / 2, y - nuaOng)
    ctx.lineTo(x0 + (i * U) / 2, y - nuaOng + (i % 2 === 0 ? 0.42 : 0.24) * U)
  }
  ctx.stroke()
  const co = Math.min(fs * 0.9, U * 0.62)
  ctx.font = `${co}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  for (let i = 0; i <= 6; i++) drawLabel(ctx, `${i * 10}`, x0 + i * U, y - nuaOng - co * 0.4, c)
  ctx.textAlign = 'left'
  drawLabel(ctx, NHAN.donViV, x0 + 6.35 * U + co * 0.45, y - nuaOng - co * 0.4, c)
}

/** Đồng hồ đo áp suất nối vào đầu ống, mặt chia từ 0 tới 5 bar. */
function veDongHo(ctx: CanvasRenderingContext2D, b: BoCuc, o: OngKhi, fs: number, c: Palette): void {
  const { U, xDongHo: x, rDongHo: r, y, x0 } = b
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.fillStyle = phaMau(ctx, c.surface, c.muted, 0.4)
  ctx.beginPath()
  ctx.rect(x + r * 0.9, y - 0.2 * U, x0 - x - r * 0.9, 0.4 * U)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  const goc = (p: number) => Math.PI * (0.8 + 1.4 * (p / P_MAX_DONG_HO))
  // Cung màu cho biết áp suất đang tới đâu.
  ctx.lineWidth = r * 0.13
  ctx.strokeStyle = phaMau(ctx, c.surface, c.red, 0.75)
  ctx.beginPath()
  ctx.arc(x, y, r * 0.86, goc(0), goc(Math.min(P_MAX_DONG_HO, o.p)))
  ctx.stroke()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  const co = Math.max(8, r * 0.3)
  ctx.font = `bold ${co}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  ctx.beginPath()
  for (let i = 0; i <= P_MAX_DONG_HO; i++) {
    const g = goc(i)
    ctx.moveTo(x + Math.cos(g) * r * 0.78, y + Math.sin(g) * r * 0.78)
    ctx.lineTo(x + Math.cos(g) * r * 0.94, y + Math.sin(g) * r * 0.94)
    ctx.fillText(`${i}`, x + Math.cos(g) * r * 0.63, y + Math.sin(g) * r * 0.63)
  }
  ctx.stroke()
  const g = goc(Math.min(P_MAX_DONG_HO, o.p))
  drawArrow(ctx, x, y, x + Math.cos(g) * r * 0.46, y + Math.sin(g) * r * 0.46, c.red, Math.max(2.5, r * 0.07))
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.arc(x, y, r * 0.1, 0, Math.PI * 2)
  ctx.fill()
  const { rong } = drawBang(ctx, [chuP(o)], -4000, 0, c, fs)
  drawBang(ctx, [chuP(o)], Math.max(3, x - rong / 2), y + r * 0.82, c, fs)
}

/** Bảng số đo tự điền, mỗi cột một lần đo; dòng p × V tô nền để mắt nhìn vào. */
function veBangSo(ctx: CanvasRenderingContext2D, s: BoyleState, b: BoCuc, w: number, h: number, fs: number, c: Palette): void {
  const cao = fs * 1.55
  const cotDau = fs * 5
  const cot = fs * 3.4
  const rong = cotDau + SO_COT * cot
  const x = (w - rong) / 2
  const y = Math.min(b.y + b.rDongHo * 0.82 + fs * 2.3, h - 3 * cao - 4)
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.roundRect(x, y, rong, 3 * cao, fs * 0.45)
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.5)
  ctx.fillRect(x, y + 2 * cao, rong, cao)
  ctx.restore()
  ctx.stroke()
  ctx.lineWidth = c.line
  ctx.beginPath()
  for (const i of [1, 2]) {
    ctx.moveTo(x, y + i * cao)
    ctx.lineTo(x + rong, y + i * cao)
  }
  for (let i = 0; i < SO_COT; i++) {
    ctx.moveTo(x + cotDau + i * cot, y)
    ctx.lineTo(x + cotDau + i * cot, y + 3 * cao)
  }
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const [i, [ten, o]] of dongBang(s).entries()) {
    ctx.font = `bold ${fs * 0.95}px ${c.font}`
    ctx.fillText(ten, x + cotDau / 2, y + (i + 0.5) * cao)
    ctx.font = `${i === 2 ? 'bold ' : ''}${fs}px ${c.font}`
    o.forEach((chu, j) => ctx.fillText(chu, x + cotDau + (j + 0.5) * cot, y + (i + 0.5) * cao))
  }
}

function khungDoThi(w: number, h: number, fs: number) {
  const trai = w * 0.1
  const phai = w * 0.95
  const tren = Math.max(h * 0.2, fs * 3.8)
  const duoi = h - fs * 2.9
  return { trai, phai, tren, duoi, x: (V: number) => trai + ((phai - trai) * V) / 65, y: (p: number) => duoi - ((duoi - tren) * p) / 5.2 }
}
/** Kéo ngang trên đồ thị cũng đổi thể tích. */
export function theTichTrenDoThi(d: DiemVe): number {
  const k = khungDoThi(d.width, d.height, 16)
  return Math.round(Math.min(V_MAX, Math.max(V_MIN, ((d.x - k.trai) / (k.phai - k.trai)) * 65)))
}

/** Hình thứ hai của hai bước sau: đường đẳng nhiệt trong hệ tọa độ p–V. */
export function drawDoThiPV(ctx: CanvasRenderingContext2D, s: BoyleState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const k = khungDoThi(w, h, fs)
  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = c.grid
  ctx.lineWidth = c.line
  ctx.beginPath()
  for (let V = 10; V <= 60; V += 10) {
    ctx.moveTo(k.x(V), k.tren)
    ctx.lineTo(k.x(V), k.duoi)
  }
  for (let q = 1; q <= 5; q++) {
    ctx.moveTo(k.trai, k.y(q))
    ctx.lineTo(k.phai, k.y(q))
  }
  ctx.stroke()
  // Ô chữ nhật có hai cạnh p và V: diện tích chính là p × V.
  const X = k.x(s.ong.V)
  const Y = k.y(s.ong.p)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.45)
  ctx.fillRect(k.trai, Y, X - k.trai, k.duoi - Y)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(k.trai, k.tren - fs * 0.4)
  ctx.lineTo(k.trai, k.duoi)
  ctx.lineTo(k.phai, k.duoi)
  ctx.stroke()
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textBaseline = 'top'
  ctx.textAlign = 'center'
  for (let V = 0; V <= 60; V += 10) drawLabel(ctx, `${V}`, k.x(V), k.duoi + fs * 0.35, c)
  ctx.textAlign = 'right'
  drawLabel(ctx, NHAN_DO_THI.V, k.phai, k.duoi + fs * 1.55, c)
  ctx.textBaseline = 'middle'
  for (let q = 1; q <= 5; q++) drawLabel(ctx, `${q}`, k.trai - fs * 0.5, k.y(q), c)
  ctx.textAlign = 'left'
  drawLabel(ctx, NHAN_DO_THI.p, k.trai + fs * 0.5, k.tren - fs * 0.2, c)

  const duong = (t: number, mau: string, net: number[]) => {
    ctx.save()
    ctx.strokeStyle = mau
    ctx.lineWidth = 4 * c.line
    ctx.lineJoin = 'round'
    ctx.setLineDash(net)
    ctx.beginPath()
    for (let V = V_MIN; V <= V_MAX; V += 0.5) ctx.lineTo(k.x(V), k.y(apSuat(V, t)))
    ctx.stroke()
    ctx.restore()
  }
  const khac = p.buoc === BUOC.nhietDo && khacNhiet(p.nhietDo)
  if (khac) duong(DAU.nhietDo, c.muted, [8 * c.line, 7 * c.line])
  duong(p.nhietDo, khac && p.nhietDo > DAU.nhietDo ? c.red : c.blue, [])

  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  ctx.fillStyle = c.surface
  for (const d of s.bang) {
    ctx.beginPath()
    ctx.arc(k.x(d.V), k.y(d.p), Math.max(4, fs * 0.32), 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  ctx.font = `bold ${fs * 0.95}px ${c.font}`
  if (khac) {
    // Tên nhiệt độ đặt ở hai phía để hai đường không lẫn: đường nóng hơn có tên ở trên, bên phải.
    const nong = Math.max(p.nhietDo, DAU.nhietDo)
    const lanh = Math.min(p.nhietDo, DAU.nhietDo)
    ctx.textAlign = 'left'
    drawLabel(ctx, chuNhiet(nong), k.x(16.5) + fs * 0.5, k.y(apSuat(16.5, nong)) - fs * 0.7, c, nong === p.nhietDo ? c.red : c.text)
    ctx.textAlign = 'right'
    drawLabel(ctx, chuNhiet(lanh), k.x(15) - fs * 0.35, k.y(apSuat(15, lanh)) + fs * 0.7, c, lanh === p.nhietDo ? c.blue : c.text)
  } else {
    ctx.textAlign = 'left'
    drawLabel(ctx, NHAN_DO_THI.dangNhiet, k.x(15) + fs * 0.6, k.y(apSuat(15, p.nhietDo)) - fs * 0.6, c, c.blue)
  }
  // Tên của ô: nằm trong ô nếu đủ chỗ, không thì đặt phía trên bên phải điểm đang xét, chỗ đường cong không đi qua.
  const chu = dienTichO(s)
  const rong = ctx.measureText(chu).width
  const vua = X - k.trai > rong + fs && k.duoi - Y > fs * 1.6
  ctx.textAlign = vua ? 'center' : 'left'
  drawLabel(ctx, chu, vua ? (k.trai + X) / 2 : Math.min(X + fs * 0.5, k.phai - rong), vua ? k.duoi - fs * 0.9 : Y - fs * 1.3, c)

  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(X, Y, Math.max(7, fs * 0.55), 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}
