import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { BUOC, chang, doKhoe, doThi, NHAN, NHAN_DO_THI, nhanCuongDo, tamTrang, type CayState, type Hat, type TamTrang } from './model.ts'

const NET: Record<TamTrang, NetMat> = { ngu: 'ngu', buon: 'ngac', vui: 'vui', cuoi: 'cuoi' }

/** Năm chiếc lá: vị trí gốc lá trên thân (0 = gốc cây, 1 = ngọn) và hướng lá, tính theo đơn vị U. */
const LA = [
  { cao: 0.34, dx: -1.95, dy: -0.75 },
  { cao: 0.46, dx: 2, dy: -0.8 },
  { cao: 0.68, dx: -1.85, dy: -0.95 },
  { cao: 0.78, dx: 1.85, dy: -1 },
  { cao: 1, dx: 0.1, dy: -1.7 },
] as const

function boCuc(w: number, h: number) {
  const U = Math.min(h, w * 0.625) / 10
  const dat = h * 0.86
  return { U, dat, cx: w * 0.54, chau: dat - 1.75 * U, than: 3.7 * U, mx: w * 0.15, rMat: 0.95 * U, mTren: Math.max(h * 0.24, 1.2 * U + 36), mDuoi: dat - U * 0.1 }
}
type BoCuc = ReturnType<typeof boCuc>

const yMatTroi = (b: BoCuc, nang: number) => b.mDuoi - ((b.mDuoi - b.mTren) * nang) / 100
export const nangTai = (d: DiemVe): number => {
  const b = boCuc(d.width, d.height)
  return Math.round(Math.min(100, Math.max(0, ((b.mDuoi - d.y) / (b.mDuoi - b.mTren)) * 100)))
}
/** Kéo được mặt trời ở bước Độ nắng và bước cuối. */
export function timMatTroi(p: Params, d: DiemVe): 'mat-troi' | null {
  if (p.buoc !== BUOC.nang && p.buoc !== BUOC.nhietDo) return null
  const b = boCuc(d.width, d.height)
  return Math.hypot(d.x - b.mx, d.y - yMatTroi(b, p.nang)) < Math.max(32, b.rMat * 1.5) ? 'mat-troi' : null
}

/** Giữa chiếc lá thứ i. */
function giuaLa(b: BoCuc, i: number): [number, number] {
  const la = LA[i]
  return [b.cx + la.dx * b.U * 0.62, b.chau - la.cao * b.than + la.dy * b.U * 0.62]
}

export function drawCay(ctx: CanvasRenderingContext2D, s: CayState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const c0 = chang(s, p)

  // Trời tối dần khi nắng yếu.
  ctx.fillStyle = phaMau(ctx, c.sky, c.ink, 0.62 * Math.max(0, 1 - p.nang / 30))
  ctx.fillRect(0, 0, w, h)
  veNang(ctx, b, p, c)
  veMatTroi(ctx, b, p, c)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, b.dat, w, h - b.dat)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.5 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.dat)
  ctx.lineTo(w, b.dat)
  ctx.stroke()

  veCay(ctx, b, p, c)
  for (const hat of s.hat) veHat(ctx, hat, b, w, fs, c)
  veChau(ctx, b, NET[tamTrang(s, p)], c)

  if (p.buoc === BUOC.cayAnGi) veTen(ctx, b, c0, w, fs, c)
  else veThanhCuongDo(ctx, s, b, w, h, fs, c)
  if (p.buoc === BUOC.nang && p.nang === 30) {
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const nua = ctx.measureText(NHAN.keoMatTroi).width / 2 + 8
    drawLabel(ctx, NHAN.keoMatTroi, Math.max(nua, b.mx), yMatTroi(b, p.nang) - b.rMat * 1.75 - fs * 0.6, c, c.accent)
  }
}

/** Vài dải nắng mờ từ mặt trời tới lá, dày theo độ nắng. */
function veNang(ctx: CanvasRenderingContext2D, b: BoCuc, p: Params, c: Palette): void {
  if (p.nang < 2) return
  const y0 = yMatTroi(b, p.nang)
  ctx.save()
  ctx.strokeStyle = c.yellow
  ctx.globalAlpha = 0.16 + 0.34 * (p.nang / 100)
  ctx.lineWidth = b.U * (0.15 + 0.5 * (p.nang / 100))
  ctx.lineCap = 'round'
  for (const i of [0, 2, 4]) {
    const [x, y] = giuaLa(b, i)
    ctx.beginPath()
    ctx.moveTo(b.mx, y0)
    ctx.lineTo(x, y)
    ctx.stroke()
  }
  ctx.restore()
}

function veMatTroi(ctx: CanvasRenderingContext2D, b: BoCuc, p: Params, c: Palette): void {
  const y = yMatTroi(b, p.nang)
  const r = b.rMat
  ctx.strokeStyle = c.yellow
  ctx.lineWidth = r * 0.16
  ctx.lineCap = 'round'
  ctx.beginPath()
  const dai = r * (1.25 + 0.35 * (p.nang / 100))
  for (let i = 0; i < 10; i++) {
    const g = (i / 10) * Math.PI * 2
    ctx.moveTo(b.mx + Math.cos(g) * r * 1.2, y + Math.sin(g) * r * 1.2)
    ctx.lineTo(b.mx + Math.cos(g) * dai, y + Math.sin(g) * dai)
  }
  ctx.stroke()
  ctx.lineCap = 'butt'
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.arc(b.mx, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, b.mx, y, r, p.nang < 10 ? 'ngu' : p.nang > 70 ? 'cuoi' : 'vui', c)
}

function veCay(ctx: CanvasRenderingContext2D, b: BoCuc, p: Params, c: Palette): void {
  const { cx, chau, than, U } = b
  const khoe = doKhoe(p)
  const mauLa = phaMau(ctx, phaMau(ctx, c.green, c.ground, 0.35), c.yellow, (1 - khoe) * 0.85)
  ctx.lineCap = 'round'
  for (const [mau, rong] of [[c.ink, 0.42], [phaMau(ctx, c.green, c.ink, 0.25), 0.26]] as const) {
    ctx.strokeStyle = mau
    ctx.lineWidth = U * rong
    ctx.beginPath()
    ctx.moveTo(cx, chau + U * 0.3)
    ctx.lineTo(cx, chau - than)
    ctx.stroke()
  }
  ctx.lineCap = 'butt'
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.lineJoin = 'round'
  for (const la of LA) {
    const gx = cx
    const gy = chau - la.cao * than
    const dx = la.dx * U
    const dy = la.dy * U
    const nx = -dy * 0.42
    const ny = dx * 0.42
    ctx.fillStyle = mauLa
    ctx.beginPath()
    ctx.moveTo(gx, gy)
    ctx.quadraticCurveTo(gx + dx * 0.45 + nx, gy + dy * 0.45 + ny, gx + dx, gy + dy)
    ctx.quadraticCurveTo(gx + dx * 0.45 - nx, gy + dy * 0.45 - ny, gx, gy)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(gx, gy)
    ctx.lineTo(gx + dx * 0.78, gy + dy * 0.78)
    ctx.stroke()
  }
}

function veChau(ctx: CanvasRenderingContext2D, b: BoCuc, net: NetMat, c: Palette): void {
  const { cx, chau, dat, U } = b
  ctx.fillStyle = phaMau(ctx, c.red, c.yellow, 0.35)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.5 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(cx - 1.1 * U, chau + 0.4 * U)
  ctx.lineTo(cx + 1.1 * U, chau + 0.4 * U)
  ctx.lineTo(cx + 0.82 * U, dat)
  ctx.lineTo(cx - 0.82 * U, dat)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(cx - 1.28 * U, chau, 2.56 * U, 0.45 * U, 0.12 * U)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, cx, chau + 1.08 * U, 0.72 * U, net, c)
}

/** Vị trí của hạt trên đường bay. Chuyển động chậm dần ở hai đầu cho êm mắt. */
function viTriHat(hat: Hat, b: BoCuc, w: number): [number, number] {
  const [lx, ly] = giuaLa(b, hat.la)
  const e = hat.tien * hat.tien * (3 - 2 * hat.tien)
  const { U, cx, chau } = b
  if (hat.loai === 'nuoc' || hat.loai === 'duong') {
    // Đi trong thân cây: nước từ chậu lên lá, đường từ lá xuống rễ.
    const k = hat.loai === 'nuoc' ? e : 1 - e
    const gocLa = chau - LA[hat.la].cao * b.than
    const day = chau + 0.2 * U
    const doan = 0.72 // phần đường đi trong thân, phần còn lại đi trong cuống lá
    if (k < doan) return [cx, day + ((gocLa - day) * k) / doan]
    const m = (k - doan) / (1 - doan)
    return [cx + (lx - cx) * m, gocLa + (ly - gocLa) * m]
  }
  if (hat.ra) return [lx + Math.sin(hat.tien * 5 + hat.la) * U * 0.35, ly - hat.tien * U * 4.2]
  // Khí đi vào lá thì bay từ bên phải.
  const x0 = w + U * 0.6
  const y0 = Math.min(ly, chau - U * 3.1) - U * (hat.la % 2 === 0 ? 0 : 0.6)
  return [x0 + (lx - x0) * e, y0 + (ly - y0) * e]
}

function veHat(ctx: CanvasRenderingContext2D, hat: Hat, b: BoCuc, w: number, fs: number, c: Palette): void {
  const [x, y] = viTriHat(hat, b, w)
  const { U } = b
  ctx.save()
  // Hiện dần lúc xuất phát, mờ dần lúc tới nơi.
  ctx.globalAlpha = Math.min(1, hat.tien * 8, (1 - hat.tien) * 6)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  if (hat.loai === 'nuoc') {
    const r = Math.max(4, U * 0.17)
    ctx.fillStyle = c.blue
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  } else if (hat.loai === 'duong') {
    const r = Math.max(6, U * 0.27)
    ctx.fillStyle = c.yellow
    ctx.beginPath()
    for (let i = 0; i < 6; i++) ctx.lineTo(x + Math.cos((i / 6) * Math.PI * 2) * r, y + Math.sin((i / 6) * Math.PI * 2) * r)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  } else {
    // Khí: O₂ là bọt tròn sáng, CO₂ là đám mây xám. Tên viết ngay trên hạt.
    const co = Math.max(9, Math.min(fs * 0.82, U * 0.34))
    const r = co * 1.25
    ctx.fillStyle = hat.loai === 'o2' ? c.surface : phaMau(ctx, c.surface, c.muted, 0.38)
    ctx.beginPath()
    if (hat.loai === 'o2') ctx.arc(x, y, r, 0, Math.PI * 2)
    else {
      ctx.arc(x - r * 0.75, y + r * 0.15, r * 0.7, Math.PI * 0.5, Math.PI * 1.5)
      ctx.arc(x, y - r * 0.3, r * 0.85, Math.PI * 1.08, Math.PI * 1.92)
      ctx.arc(x + r * 0.75, y + r * 0.15, r * 0.7, Math.PI * 1.5, Math.PI * 0.5)
      ctx.closePath()
    }
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = c.text
    ctx.font = `bold ${co}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(hat.loai === 'o2' ? NHAN.o2 : NHAN.co2, x, y + co * 0.08)
  }
  ctx.restore()
}

/** Bước đầu: tên từng thứ, hiện dần theo lời kể. */
function veTen(ctx: CanvasRenderingContext2D, b: BoCuc, c0: number, w: number, fs: number, c: Palette): void {
  const { U, cx, chau, mx } = b
  ctx.font = `bold ${fs * 1.05}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  drawLabel(ctx, NHAN.anhSang, mx + U * 1.9, yMatTroi(b, 80) + U * 1.7, c)
  if (c0 >= 1) {
    ctx.textAlign = 'right'
    drawLabel(ctx, NHAN.nuoc, cx - U * 1.9, chau - U * 0.1, c, c.blue)
    drawArrow(ctx, cx - U * 1.7, chau - U * 0.1, cx - U * 0.4, chau - U * 0.55, c.blue, 3 * c.line)
  }
  if (c0 >= 2) {
    ctx.textAlign = 'right'
    const y = chau - U * 0.9
    drawLabel(ctx, NHAN.co2, w - fs * 0.8, y, c)
    drawArrow(ctx, w - fs * 0.8, y + fs, w - fs * 0.8 - U * 1.3, y + fs, c.ink, 3 * c.line)
  }
  if (c0 >= 3) {
    ctx.textAlign = 'left'
    drawLabel(ctx, NHAN.duong, cx + U * 1.75, chau + U * 0.35, c)
    drawArrow(ctx, cx + U * 0.5, chau - U * 0.75, cx + U * 1.6, chau + U * 0.1, c.yellow, 3.5 * c.line)
    ctx.textAlign = 'right'
    drawLabel(ctx, NHAN.o2, cx - U * 2.55 - fs * 0.6, chau - U * 5.2, c)
    drawArrow(ctx, cx - U * 2.55, chau - U * 4.6, cx - U * 2.55, chau - U * 5.8, c.ink, 3 * c.line)
  }
}

/** Thanh cường độ quang hợp nằm trên mặt đất, chia 10 ô. */
function veThanhCuongDo(ctx: CanvasRenderingContext2D, s: CayState, b: BoCuc, w: number, h: number, fs: number, c: Palette): void {
  const y = b.dat + (h - b.dat) * 0.54
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'right'
  const x = w * 0.46
  drawLabel(ctx, nhanCuongDo(s), x - fs * 0.6, y, c)
  const rong = Math.min(w * 0.42, fs * 16)
  const cao = Math.min((h - b.dat) * 0.5, fs * 1.1)
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.roundRect(x, y - cao / 2, rong, cao, cao / 3)
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.fillStyle = c.yellow
  ctx.fillRect(x, y - cao / 2, (rong * s.quangHop) / 100, cao)
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.stroke()
  ctx.lineWidth = c.line
  ctx.beginPath()
  for (let i = 1; i < 10; i++) {
    ctx.moveTo(x + (rong * i) / 10, y - cao / 2)
    ctx.lineTo(x + (rong * i) / 10, y + cao / 2)
  }
  ctx.stroke()
}

/** Hình thứ hai của bước đầu: bên trong lục lạp có hai "phòng bếp", pha sáng và pha tối. */
export function drawTrongLa(ctx: CanvasRenderingContext2D, s: CayState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const U = Math.min(h, w * 0.625) / 10
  const c0 = chang(s, p)
  const la = phaMau(ctx, c.green, c.ground, 0.35)
  ctx.fillStyle = phaMau(ctx, c.surface, la, 0.35)
  ctx.fillRect(0, 0, w, h)
  // Vỏ lục lạp.
  const X = w / 2
  const Y = h * 0.565
  const RX = Math.min(w * 0.345, U * 5.6)
  const RY = U * 2.6
  ctx.fillStyle = phaMau(ctx, c.surface, la, 0.7)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.ellipse(X, Y, RX, RY, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  const xS = X - RX * 0.5
  const xT = X + RX * 0.5
  // Pha sáng: chồng đĩa xanh.
  ctx.lineWidth = 2 * c.line
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? c.green : phaMau(ctx, c.green, c.yellow, 0.3)
    ctx.beginPath()
    ctx.roundRect(xS - U * 1.15, Y - U * 1.6 + i * U * 0.68, U * 2.3, U * 0.6, U * 0.3)
    ctx.fill()
    ctx.stroke()
  }
  veMat(ctx, xS, Y - U * 0.25, U * 0.85, 'cuoi', c)
  // Pha tối: cái nồi nấu đường.
  if (c0 >= 2) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.particle2, 0.45)
    ctx.beginPath()
    ctx.arc(xT, Y - U * 0.25, U * 1.25, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    veMat(ctx, xT, Y - U * 0.25, U * 1.1, c0 >= 3 ? 'cuoi' : 'vui', c)
  }

  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${fs}px ${c.font}`
  const nhan = (chu: string, x: number, y: number) => drawLabel(ctx, chu, x, y, c)
  nhan(NHAN.phaSang, xS, Y + U * 1.55)
  if (c0 >= 2) nhan(NHAN.phaToi, xT, Y + U * 1.55)

  // Mũi tên vào, ra; mỗi mũi tên có một chấm chạy chậm cho biết chiều.
  const k = (s.t / 4) % 1
  const ten = (x1: number, y1: number, x2: number, y2: number, mau: string) => {
    drawArrow(ctx, x1, y1, x2, y2, mau, 3.5 * c.line)
    ctx.fillStyle = c.surface
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.6 * c.line
    ctx.beginPath()
    ctx.arc(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, Math.max(3.5, U * 0.14), 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  const yTren = Y - RY - U * 0.5
  const yDuoi = Y + RY + U * 0.55
  ten(xS - U * 1.1, yTren + fs * 0.4, xS - U * 0.35, Y - U * 1.75, phaMau(ctx, c.yellow, c.red, 0.25))
  nhan(NHAN.anhSang, xS - U * 1.1, yTren - fs * 0.4)
  if (c0 >= 1) {
    const x0 = X - RX - U * 0.55
    ten(x0, yDuoi - fs, xS - U * 1.3, Y + U * 0.55, c.blue)
    nhan(NHAN.nuoc, x0, yDuoi)
  }
  if (c0 >= 2) {
    ten(xT + U * 1.1, yTren + fs * 0.4, xT + U * 0.4, Y - U * 1.6, c.ink)
    nhan(NHAN.co2, xT + U * 1.1, yTren - fs * 0.4)
    ten(xS + U * 1.3, Y - U * 0.7, xT - U * 1.4, Y - U * 0.7, c.accent)
    ten(xT - U * 1.4, Y + U * 0.2, xS + U * 1.3, Y + U * 0.2, c.muted)
    ctx.font = `bold ${fs * 0.85}px ${c.font}`
    nhan(NHAN.nangLuong, X, Y - U * 0.7 - fs * 0.95)
    nhan(NHAN.traLai, X, Y + U * 0.2 + fs)
    ctx.font = `bold ${fs}px ${c.font}`
  }
  if (c0 >= 3) {
    ten(xS + U * 0.5, Y - U * 1.75, xS + U * 1.25, yTren + fs * 0.4, c.ink)
    nhan(NHAN.o2, xS + U * 1.3, yTren - fs * 0.4)
    const x1 = X + RX + U * 0.55
    ten(xT + U * 1.15, Y + U * 0.7, x1, yDuoi - fs, c.yellow)
    nhan(NHAN.duong, x1 - U * 0.1, yDuoi)
  }
}

/** Hình thứ hai của các bước sau: đường cong O₂ cây nhả ra khi chỉ đổi một yếu tố. */
export function drawDuongCong(ctx: CanvasRenderingContext2D, s: CayState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const d = doThi(p)
  const trai = fs * 1.4
  const phai = w - fs * 1.4
  const tren = Math.max(h * 0.2, fs * 3.8)
  const duoi = h - fs * 2.9
  const Y_MIN = -14
  const x = (v: number) => trai + ((phai - trai) * v) / d.max
  const y = (v: number) => duoi - ((duoi - tren) * (v - Y_MIN)) / (100 - Y_MIN)

  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.12)
  ctx.fillRect(trai, y(0), phai - trai, duoi - y(0))
  for (const m of d.moc) {
    if (m.den === undefined) continue
    ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.22)
    ctx.fillRect(x(m.x), tren, x(m.den) - x(m.x), y(0) - tren)
  }
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let i = 0; i * d.vach <= d.max + 1e-9; i++) drawLabel(ctx, String(Number((i * d.vach).toFixed(2))).replace('.', ','), x(i * d.vach), duoi + fs * 0.35, c)
  ctx.textAlign = 'right'
  drawLabel(ctx, d.truc, phai, duoi + fs * 1.55, c)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(trai, tren - fs * 0.5)
  ctx.lineTo(trai, duoi)
  ctx.moveTo(trai, y(0))
  ctx.lineTo(phai, y(0))
  ctx.stroke()

  ctx.strokeStyle = c.green
  ctx.lineWidth = 4 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let i = 0; i <= 100; i++) ctx.lineTo(x((d.max * i) / 100), y(d.f((d.max * i) / 100)))
  ctx.stroke()

  // Các mốc: vạch đứt thả xuống trục, tên đặt so le để không đè nhau.
  ctx.font = `bold ${fs * 0.95}px ${c.font}`
  ctx.textBaseline = 'middle'
  for (const [i, m] of d.moc.entries()) {
    const giua = m.den === undefined ? m.x : (m.x + m.den) / 2
    if (m.den === undefined) {
      ctx.save()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.6 * c.line
      ctx.setLineDash([5 * c.line, 5 * c.line])
      ctx.beginPath()
      ctx.moveTo(x(m.x), y(Math.max(d.f(m.x), 0)))
      ctx.lineTo(x(m.x), y(0))
      ctx.stroke()
      ctx.restore()
      ctx.fillStyle = c.ink
      ctx.beginPath()
      ctx.arc(x(m.x), y(0), Math.max(3.5, fs * 0.25), 0, Math.PI * 2)
      ctx.fill()
    }
    const phaiMep = x(giua) > phai - fs * 6
    ctx.textAlign = m.den !== undefined ? 'center' : phaiMep ? 'right' : 'left'
    drawLabel(ctx, m.ten, x(giua) + (m.den !== undefined ? 0 : phaiMep ? -fs * 0.5 : fs * 0.5), y(m.den !== undefined ? 8 : i === 0 && d.moc.length > 1 ? Y_MIN / 2 : 22), c)
  }
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, NHAN_DO_THI.tren, trai + fs * 0.5, tren, c)
  // Chữ ở nửa dưới né đường cong: đồ thị nhiệt độ xuống âm ở cả hai đầu nên chữ nằm giữa.
  const giua = d.moc.some((m) => m.den !== undefined)
  ctx.textAlign = giua ? 'center' : 'right'
  drawLabel(ctx, NHAN_DO_THI.duoi, giua ? (trai + phai) / 2 : phai - fs * 0.4, y(Y_MIN / 2), c)

  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x(Math.min(d.max, d.hienTai)), y(s.o2Nha), Math.max(7, fs * 0.55), 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}
