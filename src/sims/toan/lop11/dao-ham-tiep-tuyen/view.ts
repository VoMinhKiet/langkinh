import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { meta } from './meta.ts'
import { bienDaoHam, BUOC, doiCua, doPhong, huongDoc, loiKinhLup, MIEN, NHAN_DAU, nhanTrenHinh, type DocState } from './model.ts'

/** Khung nhìn tối thiểu, tính theo đơn vị trên trục: đủ cả ngọn đồi và bạn nhỏ đứng trên đỉnh. */
const KHUNG = { rong: 10.4, cao: 6.5, duoiTruc: 0.9, giuaX: 4 }

/** Đổi tọa độ trên trục ↔ pixel. Hai trục cùng tỉ lệ nên độ nghiêng của tấm ván đúng bằng độ dốc thật. */
export function boCuc(width: number, height: number) {
  const k = Math.min(width / KHUNG.rong, height / KHUNG.cao)
  const cx = width / 2
  const oy = height - KHUNG.duoiTruc * k - (height - KHUNG.cao * k) * 0.35
  return {
    k,
    oy,
    px: (x: number) => cx + (x - KHUNG.giuaX) * k,
    py: (y: number) => oy - y * k,
    x: (px: number) => KHUNG.giuaX + (px - cx) / k,
  }
}
type BoCuc = ReturnType<typeof boCuc>

/** Bán kính nút P, Q và chỗ đặt nút: Q ở phía trên đồi, P ở phía dưới, để khi hai điểm trùng nhau vẫn thấy cả hai nút. */
const nutDiem = (b: BoCuc) => ({ r: Math.max(12, b.k * 0.24), cach: Math.max(24, b.k * 0.52) })

/** Vật kéo được nằm dưới con trỏ. Vùng chạm rộng hơn hình để ngón tay dễ trúng. */
export function timVat(s: DocState, p: Params, d: DiemVe): 'P' | 'Q' | null {
  const b = boCuc(d.width, d.height)
  const xP = b.px(s.x0)
  const yP = b.py(s.y0)
  if (p.buoc === BUOC.truotVan || p.buoc === BUOC.daoHam) return Math.hypot(d.x - xP, d.y - (yP - b.k * 0.6)) < Math.max(34, b.k * 0.95) ? 'P' : null
  const { cach } = nutDiem(b)
  const cham = Math.max(28, b.k * 0.5)
  if (Math.hypot(d.x - b.px(s.x), d.y - (b.py(s.y) - cach * 0.7)) < cham) return 'Q'
  return Math.hypot(d.x - xP, d.y - (yP + cach * 0.7)) < cham ? 'P' : null
}

const NET: Record<ReturnType<typeof huongDoc>, NetMat> = { len: 'vui', xuong: 'ngac', ngang: 'cuoi' }

/** Hình chính. Trượt ván: chỉ có đồi và bạn nhỏ. Các bước sau: thêm lưới ô, điểm P, Q, cát tuyến, tiếp tuyến. */
export function drawNgonDoi(ctx: CanvasRenderingContext2D, s: DocState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const chu = nhanTrenHinh(s, p)
  const P = { x: b.px(s.x0), y: b.py(s.y0) }
  const Q = { x: b.px(s.x), y: b.py(s.y) }

  ctx.fillStyle = c.sky
  ctx.fillRect(0, 0, w, h)
  if (p.buoc === BUOC.truotVan) veMatTroi(ctx, b.px(-0.1), b.py(4.7), b.k * 0.5, c)
  veDoi(ctx, doiCua(p).f, b, w, h, c)

  if (p.buoc === BUOC.truotVan) {
    veBanNho(ctx, P.x, P.y, s.k0, b, NET[huongDoc(s.k0)], c)
    if (s.x0 === meta.cacBuoc?.[BUOC.truotVan].dat?.x0) {
      ctx.font = `bold ${fs}px ${c.font}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      drawLabel(ctx, chu.nhacKeo, b.px(4), b.py(1.6), c, c.accent)
    }
    return
  }
  veLuoi(ctx, b, w, h, c, fs)

  if (p.buoc === BUOC.daoHam) {
    veDuongThang(ctx, P.x, P.y, s.k0, w, c.accent, 3.5 * c.line, [])
    veBanNho(ctx, P.x, P.y, s.k0, b, NET[huongDoc(s.k0)], c)
    veBangSo(ctx, [chu.daoHam, chu.tiepTuyen, chu.congThuc], P.x, w, c, fs)
    return
  }

  // Bậc thang luôn đi từ điểm bên trái: đi ngang rồi lên (hoặc xuống) tới điểm bên phải.
  const [T, F] = Q.x >= P.x ? [P, Q] : [Q, P]
  const coBac = p.buoc === BUOC.doDoDoc && s.kPQ !== null
  if (coBac) {
    ctx.fillStyle = c.yellow
    ctx.globalAlpha = 0.45
    ctx.beginPath()
    ctx.moveTo(T.x, T.y)
    ctx.lineTo(F.x, T.y)
    ctx.lineTo(F.x, F.y)
    ctx.closePath()
    ctx.fill()
    ctx.globalAlpha = 1
    drawArrow(ctx, T.x, T.y, F.x, T.y, c.blue, 4 * c.line)
    drawArrow(ctx, F.x, T.y, F.x, F.y, c.red, 4 * c.line)
  }
  if (p.buoc === BUOC.keoQ) veDuongThang(ctx, P.x, P.y, s.k0, w, c.ink, 2.2 * c.line, [8 * c.line, 7 * c.line])
  if (s.kPQ !== null) veDuongThang(ctx, P.x, P.y, s.kPQ, w, c.accent, 3.5 * c.line, [])

  const { r, cach } = nutDiem(b)
  veNut(ctx, P.x, P.y, cach, r, 'P', c.yellow, c)
  veNut(ctx, Q.x, Q.y, -cach, r, 'Q', c.surface, c)
  if (coBac) {
    ctx.font = `bold ${fs}px ${c.font}`
    const len = F.y <= T.y
    if (F.x - T.x > r * 2) {
      ctx.textAlign = 'center'
      ctx.textBaseline = len ? 'top' : 'bottom'
      // Chữ nằm ngoài tam giác; dời về bên phải một chút để tránh nút tròn của điểm bên trái.
      drawLabel(ctx, chu.ngang, (T.x + F.x) / 2 + r, T.y + (len ? 1 : -1) * fs * 0.5, c, c.blue)
    }
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, chu.cao, F.x + (len ? fs * 0.6 : r * 1.4), (T.y + F.y) / 2, c, c.red) // xuống dốc thì nút Q nằm ngay trên mũi tên, chữ né ra
  }
  // Ở bước Đo độ dốc, dải lời kể đã đọc nguyên phép chia nên không cần thêm bảng. Lòng đồi luôn trống nên bảng nằm yên một chỗ.
  if (p.buoc === BUOC.keoQ && chu.doDocPQ) {
    const { rong } = drawBang(ctx, [chu.doDocPQ], -2 * w, 0, c, fs)
    drawBang(ctx, [chu.doDocPQ], b.px(4) - rong / 2, b.py(1.2), c, fs)
  }
}

/** Bảng số ở góc trên, bên phía trống (đối diện chỗ `xVat` có bạn nhỏ), dưới hàng nút của khung hình. */
function veBangSo(ctx: CanvasRenderingContext2D, dong: readonly string[], xVat: number, w: number, c: Palette, fs: number): void {
  const rong = drawBang(ctx, dong, -2 * w, 0, c, fs).rong // đo trước ở ngoài khung
  drawBang(ctx, dong, xVat > w / 2 ? fs * 0.8 : w - rong - fs * 0.8, Math.max(fs * 3.4, 62), c, fs)
}

/** Ngọn đồi: phần đất dưới đồ thị hàm số, vẽ hết bề ngang khung. */
function veDoi(ctx: CanvasRenderingContext2D, f: (x: number) => number, b: BoCuc, w: number, h: number, c: Palette): void {
  const duong = new Path2D()
  for (let px = -6; px <= w + 6; px += 4) duong.lineTo(px, Math.max(-h, Math.min(2 * h, b.py(f(b.x(px))))))
  const dat = new Path2D(duong)
  dat.lineTo(w + 6, h + 6)
  dat.lineTo(-6, h + 6)
  dat.closePath()
  ctx.fillStyle = c.ground
  ctx.fill(dat)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke(duong)
}

/** Lưới ô vuông 1 đơn vị (để đếm ô), hai trục và số trên trục. */
function veLuoi(ctx: CanvasRenderingContext2D, b: BoCuc, w: number, h: number, c: Palette, fs: number): void {
  ctx.save()
  ctx.strokeStyle = c.surface
  ctx.lineWidth = c.line
  ctx.globalAlpha = 0.75
  ctx.beginPath()
  for (let x = Math.ceil(b.x(0)); x <= b.x(w); x++) {
    ctx.moveTo(b.px(x), 0)
    ctx.lineTo(b.px(x), h)
  }
  for (let y = Math.ceil((b.oy - h) / b.k); b.py(y) > 0; y++) {
    ctx.moveTo(0, b.py(y))
    ctx.lineTo(w, b.py(y))
  }
  ctx.stroke()
  ctx.restore()
  drawArrow(ctx, 0, b.oy, w - 6, b.oy, c.ink, 1.8 * c.line)
  drawArrow(ctx, b.px(0), h, b.px(0), 6, c.ink, 1.8 * c.line)
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let x = 2; x <= MIEN.max; x += 2) drawLabel(ctx, String(x), b.px(x), b.oy + fs * 0.25, c)
  drawLabel(ctx, 'x', w - fs * 0.8, b.oy + fs * 0.25, c)
  ctx.textAlign = 'right'
  drawLabel(ctx, 'O', b.px(0) - fs * 0.35, b.oy + fs * 0.25, c)
}

/** Đường thẳng qua (x, y) với độ dốc k, kéo hết khung hình. Trục y trên màn hình hướng xuống nên đổi dấu k. */
function veDuongThang(ctx: CanvasRenderingContext2D, x: number, y: number, k: number, w: number, mau: string, rong: number, dut: number[]): void {
  ctx.save()
  ctx.strokeStyle = mau
  ctx.lineWidth = rong
  ctx.setLineDash(dut)
  ctx.beginPath()
  ctx.moveTo(0, y + k * x)
  ctx.lineTo(w, y - k * (w - x))
  ctx.stroke()
  ctx.restore()
}

/** Điểm trên đồi và nút tròn có tên, nối nhau bằng một cọng ngắn. `cach` âm thì nút ở phía trên. */
function veNut(ctx: CanvasRenderingContext2D, x: number, y: number, cach: number, r: number, ten: string, nen: string, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x, y + cach)
  ctx.stroke()
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.arc(x, y, r * 0.32, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = nen
  ctx.beginPath()
  ctx.arc(x, y + cach, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.font = `bold ${r * 1.15}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(ten, x, y + cach + r * 0.06)
}

function veMatTroi(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: Palette): void {
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.5, r * 0.08)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y, r, 'vui', c)
}

/** Bạn nhỏ đội mũ đứng trên ván trượt. Hai bánh xe chạm đồi ở (x, y), tấm ván song song với tiếp tuyến. */
function veBanNho(ctx: CanvasRenderingContext2D, x: number, y: number, k: number, b: BoCuc, net: NetMat, c: Palette): void {
  const u = Math.max(46, b.k * 1.25) // cỡ bạn nhỏ, có mức tối thiểu cho màn hình điện thoại
  const goc = -Math.atan(k)
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(goc)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.5, u * 0.035)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  // Bánh xe và ván.
  ctx.fillStyle = c.surface
  for (const bx of [-0.42, 0.42]) {
    ctx.beginPath()
    ctx.arc(bx * u, -0.1 * u, 0.1 * u, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  ctx.fillStyle = c.red
  ctx.beginPath()
  ctx.moveTo(-0.78 * u, -0.36 * u)
  ctx.quadraticCurveTo(-0.66 * u, -0.2 * u, -0.5 * u, -0.2 * u)
  ctx.lineTo(0.5 * u, -0.2 * u)
  ctx.quadraticCurveTo(0.66 * u, -0.2 * u, 0.78 * u, -0.36 * u)
  ctx.quadraticCurveTo(0.68 * u, -0.29 * u, 0.5 * u, -0.29 * u)
  ctx.lineTo(-0.5 * u, -0.29 * u)
  ctx.quadraticCurveTo(-0.68 * u, -0.29 * u, -0.78 * u, -0.36 * u)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // Thân: đứng ngả theo ván một nửa để trông như đang giữ thăng bằng.
  ctx.translate(0, -0.29 * u)
  ctx.rotate(-goc * 0.55)
  ctx.beginPath()
  ctx.moveTo(-0.13 * u, 0)
  ctx.lineTo(-0.1 * u, -0.2 * u)
  ctx.moveTo(0.13 * u, 0)
  ctx.lineTo(0.1 * u, -0.2 * u)
  ctx.moveTo(-0.28 * u, -0.42 * u)
  ctx.lineTo(-0.56 * u, -0.56 * u)
  ctx.moveTo(0.28 * u, -0.42 * u)
  ctx.lineTo(0.56 * u, -0.56 * u)
  ctx.stroke()
  const R = 0.33 * u
  const tam = -0.47 * u
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(0, tam, R, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.blue
  ctx.beginPath()
  ctx.arc(0, tam, R * 1.08, Math.PI * 1.06, Math.PI * 1.94)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  veMat(ctx, 0, tam + R * 0.2, R * 0.95, net, c)
  ctx.restore()
}

/** Hình thứ hai ở bước Kéo Q về P: kính lúp đặt ở P. */
export function drawKinhLup(ctx: CanvasRenderingContext2D, s: DocState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const R = Math.min(w * 0.42, h * 0.38)
  const cx = w / 2
  const cy = h * 0.45
  const K = b.k * doPhong(s)
  const f = doiCua(p).f
  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  // Cán kính.
  ctx.lineCap = 'round'
  for (const [mau, rong] of [[c.ink, 0.17], [phaMau(ctx, c.yellow, c.red, 0.5), 0.11]] as const) {
    ctx.strokeStyle = mau
    ctx.lineWidth = R * rong
    ctx.beginPath()
    ctx.moveTo(cx + R * 0.76, cy + R * 0.76)
    ctx.lineTo(cx + R * 1.18, cy + R * 1.18)
    ctx.stroke()
  }
  ctx.lineCap = 'butt'
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()
  ctx.fillStyle = c.sky
  ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R)
  const trongKinh: BoCuc = { k: K, oy: 0, px: (x) => cx + (x - s.x0) * K, py: (y) => cy - (y - s.y0) * K, x: (px) => s.x0 + (px - cx) / K }
  veDoi(ctx, f, trongKinh, w, h, c)
  veDoanQuaTam(ctx, cx, cy, R, s.k0, c.ink, 2.2 * c.line, [8 * c.line, 7 * c.line])
  if (s.kPQ !== null) veDoanQuaTam(ctx, cx, cy, R, s.kPQ, c.accent, 3.5 * c.line, [])
  const r = Math.max(11, R * 0.085)
  veNut(ctx, cx, cy, r * 2.1, r, 'P', c.yellow, c)
  if (s.kPQ !== null) veNut(ctx, trongKinh.px(s.x), trongKinh.py(s.y), -r * 2.1, r, 'Q', c.surface, c)
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = R * 0.05
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.stroke()
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, loiKinhLup(s), cx, h - fs * 1.1, c)
}

/** Đường thẳng qua (cx, cy) có độ dốc k, dài vừa hết vòng tròn bán kính R. */
function veDoanQuaTam(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number, k: number, mau: string, rong: number, dut: number[]): void {
  const dx = R / Math.hypot(1, k)
  ctx.save()
  ctx.strokeStyle = mau
  ctx.lineWidth = rong
  ctx.setLineDash(dut)
  ctx.beginPath()
  ctx.moveTo(cx - dx, cy + k * dx)
  ctx.lineTo(cx + dx, cy - k * dx)
  ctx.stroke()
  ctx.restore()
}

/** Khung đồ thị f′: trục hoành thẳng hàng với hình chính, trục tung co theo giá trị lớn nhất và nhỏ nhất của f′. */
function khungDaoHam(p: Params, w: number, h: number) {
  const b = boCuc(w, h)
  const { min, max } = bienDaoHam(p)
  const tren = h * 0.24
  const duoi = h * 0.86
  const k = (duoi - tren) / (max - min)
  const oy = tren + max * k
  return { ...b, oy, py: (y: number) => oy - y * k }
}

/** Hình thứ hai ở bước Đạo hàm: đồ thị của f′, có cột nối từ trục hoành tới giá trị f′(x₀). */
export function drawDoThiDaoHam(ctx: CanvasRenderingContext2D, s: DocState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = khungDaoHam(p, w, h)
  const fs = Math.min(c.fontPx, w / 26)
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.14)
  ctx.fillRect(0, 0, w, b.oy)
  ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.14)
  ctx.fillRect(0, b.oy, w, h - b.oy)
  drawArrow(ctx, 0, b.oy, w - 6, b.oy, c.ink, 1.8 * c.line)
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let x = 2; x <= MIEN.max; x += 2) drawLabel(ctx, String(x), b.px(x), b.oy + fs * 0.25, c)
  drawLabel(ctx, 'x', w - fs * 0.8, b.oy + fs * 0.25, c)

  ctx.strokeStyle = c.accent
  ctx.lineWidth = 3.5 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  const { dh } = doiCua(p)
  for (let px = 0; px <= w; px += 4) ctx.lineTo(px, b.py(dh(b.x(px))))
  ctx.stroke()

  const x = b.px(s.x0)
  const y = b.py(s.k0)
  const mau = huongDoc(s.k0) === 'xuong' ? c.red : c.green
  drawArrow(ctx, x, b.oy, x, y, mau, 5 * c.line)
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  const r = Math.max(7, b.k * 0.13)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.font = `bold ${fs}px ${c.font}`
  const trai = x > w / 2
  ctx.textAlign = trai ? 'right' : 'left'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, nhanTrenHinh(s, p).daoHam, x + (trai ? -1 : 1) * r * 2.2, y, c)
  ctx.textAlign = 'center'
  ctx.font = `bold ${fs * 0.9}px ${c.font}`
  drawLabel(ctx, NHAN_DAU.duong, w / 2, h * 0.07, c, c.green)
  drawLabel(ctx, NHAN_DAU.am, w / 2, h * 0.95, c, c.red)
}
