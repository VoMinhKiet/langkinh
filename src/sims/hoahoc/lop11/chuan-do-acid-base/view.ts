import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import {
  BUOC, BURETTE, diDuongPH, doHong, KHOA, NHAC_MO_KHOA, nhacMoKhoa, NHAN_DO_THI, NHAN_PH, nhanTrenHinh, PH_HONG, PHUONG_TRINH, soHat, trangThai, vLonNhat, vTuongDuong,
  type ChuanDoState,
} from './model.ts'

const NET: Record<ReturnType<typeof trangThai>, NetMat> = { 'con-acid': 'vui', 'vua-het': 'cuoi', 'qua-tay': 'ngac' }

/** Vị trí các vật: burette ở trên, bình tam giác ở dưới. Từ bước Thước pH thì dời sang trái, nhường bên phải cho thước. */
function boCuc(w: number, h: number, p: Params) {
  const coThuoc = p.buoc >= BUOC.thuocPH
  const B = Math.min(h * 0.2, w * 0.17)
  return {
    coThuoc,
    cx: w * (coThuoc ? (w < 700 ? 0.4 : 0.36) : 0.5),
    B, // nửa đáy bình
    co: B * 0.3, // nửa cổ bình
    ban: h * 0.9,
    mieng: h * 0.56,
    vai: h * 0.64, // chỗ cổ bình bắt đầu loe ra
    rB: Math.max(7, h * 0.024),
    ongTren: h * 0.05,
    ongDuoi: h * 0.38,
    khoa: h * 0.435,
    voi: h * 0.5,
  }
}
type BoCuc = ReturnType<typeof boCuc>

export function timKhoa(p: Params, d: DiemVe): 'khoa' | null {
  const b = boCuc(d.width, d.height, p)
  return Math.hypot(d.x - b.cx, d.y - b.khoa) < Math.max(30, d.height * 0.085) ? 'khoa' : null
}

/** Pha các màu dùng trong bài từ bảng màu của giao diện. */
const mauHong = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.red, c.particle2, 0.38)
const mauNuoc = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.surface, c.sky, 0.75)
const mauDungDich = (ctx: CanvasRenderingContext2D, s: ChuanDoState, c: Palette) => {
  const hong = doHong(s.pH)
  return hong === 0 ? mauNuoc(ctx, c) : phaMau(ctx, mauNuoc(ctx, c), mauHong(ctx, c), 0.25 + 0.7 * hong)
}

export function drawChuanDo(ctx: CanvasRenderingContext2D, s: ChuanDoState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h, p)
  const fs = Math.min(c.fontPx, w / 26)
  const chu = nhanTrenHinh(s, p)

  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.28)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.35)
  ctx.fillRect(0, b.ban, w, h - b.ban)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.ban)
  ctx.lineTo(w, b.ban)
  ctx.stroke()

  veGia(ctx, b, h, c)
  const mucNuoc = veBinh(ctx, s, p, b, h, c)
  veGiot(ctx, s, p, b, h, mucNuoc, c)
  const yMuc = veBurette(ctx, s, b, h, c)
  veKhoa(ctx, p, b, h, c)

  // Chữ.
  // Bảng số đọc nằm bên trái burette (bên phải dành cho nút của khung hình và thước pH). Khung hẹp thì dùng bản ngắn.
  const xBang = b.cx - b.rB - Math.max(24, fs * 1.9)
  const daDung = chu.daDung.find((d) => drawBang(ctx, [d, chu.burette], -2 * w, 0, c, fs).rong < xBang - 4) ?? chu.daDung[1]
  const { rong, cao } = drawBang(ctx, [daDung, chu.burette], -2 * w, 0, c, fs)
  const yBang = Math.max(Math.min(yMuc - cao / 2, b.ongDuoi - cao / 2), view.haiHinh ? Math.max(fs * 3.4, 40) : fs * 0.4)
  drawArrow(ctx, xBang - 4, yBang + cao / 2, b.cx - b.rB - 1, yMuc, c.ink, 2 * c.line)
  drawBang(ctx, [daDung, chu.burette], xBang - rong, yBang, c, fs)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  const xBinh = b.cx - b.B - fs * 0.6
  chu.binh.forEach((d, i) => drawLabel(ctx, d, xBinh, b.ban - fs * (2.6 - 1.3 * i), c))
  if (nhacMoKhoa(s, p)) {
    ctx.textAlign = 'left'
    drawLabel(ctx, NHAC_MO_KHOA, b.cx + Math.max(20, h * 0.07), b.khoa, c, c.accent)
  }

  if (b.coThuoc) veThuocPH(ctx, s, chu.pH, w, h, fs, c)
}

/** Giá đỡ: một thanh đứng và cái kẹp giữ burette. */
function veGia(ctx: CanvasRenderingContext2D, b: BoCuc, h: number, c: Palette): void {
  const x = b.cx + b.B * 1.45
  const day = h * 0.016
  ctx.fillStyle = c.muted
  ctx.globalAlpha = 0.55
  ctx.beginPath()
  ctx.roundRect(x - day / 2, h * 0.04, day, b.ban - h * 0.04, day / 2)
  ctx.roundRect(b.cx, h * 0.3, x - b.cx, day * 0.8, day / 2)
  ctx.roundRect(x - b.B * 0.45, b.ban - day * 1.2, b.B * 0.9, day * 1.2, day / 2)
  ctx.fill()
  ctx.globalAlpha = 1
}

/** Bình tam giác và dung dịch bên trong. Trả về độ cao mặt dung dịch. */
function veBinh(ctx: CanvasRenderingContext2D, s: ChuanDoState, p: Params, b: BoCuc, h: number, c: Palette): number {
  const { cx, B, co, ban, mieng, vai } = b
  const bo = B * 0.22
  const binh = new Path2D()
  binh.moveTo(cx - co, mieng)
  binh.lineTo(cx - co, vai)
  binh.lineTo(cx - B + bo * 0.4, ban - bo)
  binh.quadraticCurveTo(cx - B, ban - 1, cx - B + bo, ban - 1)
  binh.lineTo(cx + B - bo, ban - 1)
  binh.quadraticCurveTo(cx + B, ban - 1, cx + B - bo * 0.4, ban - bo)
  binh.lineTo(cx + co, vai)
  binh.lineTo(cx + co, mieng)
  ctx.save()
  ctx.fillStyle = c.surface
  ctx.fill(binh)
  ctx.clip(binh)
  // Mực dung dịch dâng nhẹ khi thêm NaOH (hình minh họa, không theo đúng tỉ lệ thể tích).
  const muc = ban - (ban - vai) * (0.42 + 0.5 * Math.min(1, (p.vA + s.V) / 50))
  ctx.fillStyle = mauDungDich(ctx, s, c)
  ctx.fillRect(cx - B, muc, 2 * B, ban - muc)
  if (s.vet > 0 && doHong(s.pH) < 0.2) {
    // Vệt hồng chỗ giọt vừa rơi, loang ra rồi nhạt đi.
    const r = B * (0.62 - 0.3 * s.vet)
    ctx.globalAlpha = Math.min(1, s.vet * 1.4) * 0.85
    ctx.fillStyle = mauHong(ctx, c)
    ctx.beginPath()
    ctx.ellipse(cx, muc + r * 0.28, r, r * 0.42, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.fillStyle = c.surface
    ctx.fillRect(cx - B, muc - h * 0.2, 2 * B, h * 0.2)
  }
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(cx - B, muc)
  ctx.lineTo(cx + B, muc)
  ctx.stroke()
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.stroke(binh)
  ctx.beginPath()
  ctx.moveTo(cx - co * 1.35, mieng)
  ctx.lineTo(cx - co, mieng)
  ctx.moveTo(cx + co, mieng)
  ctx.lineTo(cx + co * 1.35, mieng)
  ctx.stroke()
  ctx.lineCap = 'butt'
  veMat(ctx, cx, ban - B * 0.42, B * 0.4, NET[trangThai(s)], c)
  return muc
}

/** Giọt đang lớn dần rồi rơi, hoặc dòng chảy khi mở khóa cho chảy nhanh. */
function veGiot(ctx: CanvasRenderingContext2D, s: ChuanDoState, p: Params, b: BoCuc, h: number, muc: number, c: Palette): void {
  const mau = phaMau(ctx, c.sky, c.blue, 0.45)
  if (p.khoa === KHOA.nhanh && s.V < BURETTE && s.t > 0) {
    ctx.strokeStyle = mau
    ctx.lineWidth = Math.max(2.5, h * 0.009)
    ctx.beginPath()
    ctx.moveTo(b.cx, b.voi)
    ctx.lineTo(b.cx, muc)
    ctx.stroke()
    return
  }
  if (s.giot <= 0) return
  const LON = 0.62 // phần đầu của nhịp: giọt phình ra ở đầu vòi; phần sau: rơi nhanh dần
  const r = Math.max(4, h * 0.0155) * Math.min(1, 0.35 + s.giot / LON)
  const roi = Math.max(0, (s.giot - LON) / (1 - LON))
  const y = b.voi + r * 1.3 + (muc - b.voi - r * 2) * roi * roi
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  ctx.moveTo(b.cx, y - r * 1.9)
  ctx.quadraticCurveTo(b.cx + r * 1.15, y - r * 0.4, b.cx + r, y + r * 0.15)
  ctx.arc(b.cx, y + r * 0.1, r, 0, Math.PI)
  ctx.quadraticCurveTo(b.cx - r * 1.15, y - r * 0.4, b.cx, y - r * 1.9)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

/** Burette: ống có vạch từ 0 (trên) đến 25 mL (dưới). Trả về độ cao mặt NaOH. */
function veBurette(ctx: CanvasRenderingContext2D, s: ChuanDoState, b: BoCuc, h: number, c: Palette): number {
  const { cx, rB, ongTren, ongDuoi, voi } = b
  const y = (mL: number) => ongTren + h * 0.025 + ((ongDuoi - ongTren - h * 0.035) * mL) / BURETTE
  const muc = y(s.V)
  ctx.fillStyle = c.surface
  ctx.fillRect(cx - rB, ongTren, 2 * rB, ongDuoi - ongTren)
  ctx.fillStyle = phaMau(ctx, c.sky, c.blue, 0.3)
  ctx.fillRect(cx - rB, muc, 2 * rB, ongDuoi - muc)
  ctx.beginPath()
  ctx.moveTo(cx - rB, ongDuoi)
  ctx.lineTo(cx - rB * 0.35, ongDuoi + h * 0.03)
  ctx.lineTo(cx - rB * 0.25, voi)
  ctx.lineTo(cx + rB * 0.25, voi)
  ctx.lineTo(cx + rB * 0.35, ongDuoi + h * 0.03)
  ctx.lineTo(cx + rB, ongDuoi)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(cx - rB, ongTren)
  ctx.lineTo(cx - rB, ongDuoi)
  ctx.lineTo(cx - rB * 0.35, ongDuoi + h * 0.03)
  ctx.lineTo(cx - rB * 0.25, voi)
  ctx.lineTo(cx + rB * 0.25, voi)
  ctx.lineTo(cx + rB * 0.35, ongDuoi + h * 0.03)
  ctx.lineTo(cx + rB, ongDuoi)
  ctx.lineTo(cx + rB, ongTren)
  ctx.stroke()
  // Vạch chia: mỗi 5 mL một vạch dài có số, khung đủ cao thì thêm vạch 1 mL.
  const cao1 = y(1) - y(0)
  const fs = Math.min(c.fontPx * 0.75, cao1 * 4.4)
  ctx.font = `${fs}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.lineWidth = c.line
  ctx.beginPath()
  for (let mL = 0; mL <= BURETTE; mL += cao1 > 4 ? 1 : 5) {
    ctx.moveTo(cx + rB, y(mL))
    ctx.lineTo(cx + rB - rB * (mL % 5 === 0 ? 1 : 0.55), y(mL))
  }
  ctx.stroke()
  ctx.textAlign = 'left'
  for (let mL = 0; mL <= BURETTE; mL += 5) drawLabel(ctx, String(mL), cx + rB + 4, y(mL), c)
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 2.5 * c.line
  ctx.beginPath()
  ctx.moveTo(cx - rB + 1, muc)
  ctx.lineTo(cx + rB - 1, muc)
  ctx.stroke()
  return muc
}

/** Khóa vặn: nằm ngang là đóng, thẳng đứng theo dòng chảy là mở. */
function veKhoa(ctx: CanvasRenderingContext2D, p: Params, b: BoCuc, h: number, c: Palette): void {
  const dai = Math.max(13, h * 0.042)
  const mo = p.khoa !== KHOA.dong
  ctx.save()
  ctx.translate(b.cx, b.khoa)
  if (mo) ctx.rotate(Math.PI / 2)
  ctx.fillStyle = mo ? c.green : c.red
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.roundRect(-dai, -dai * 0.3, 2 * dai, dai * 0.6, dai * 0.3)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(0, 0, dai * 0.34, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

/** Màu của thước pH: đỏ (acid) → vàng → lục (trung tính) → lam → tím (base). */
function mauPH(ctx: CanvasRenderingContext2D, pH: number, c: Palette): string {
  const moc = [[0, c.red], [4, c.yellow], [7, c.green], [10, c.blue], [14, c.particle2]] as const
  for (let i = 1; i < moc.length; i++) {
    const [a, mauA] = moc[i - 1]
    const [z, mauZ] = moc[i]
    if (pH <= z) return phaMau(ctx, mauA, mauZ, (pH - a) / (z - a))
  }
  return c.particle2
}

/** Thước pH dựng đứng ở bên phải, kim chỉ pH của dung dịch trong bình. */
function veThuocPH(ctx: CanvasRenderingContext2D, s: ChuanDoState, chu: string, w: number, h: number, fs: number, c: Palette): void {
  const x = w * 0.74
  const rong = Math.max(16, w * 0.045)
  const lon = fs * 1.1
  const tren = Math.max(h * 0.15, fs * 4)
  const duoi = h - lon * 1.9 - fs * 1.1
  const y = (pH: number) => duoi - ((duoi - tren) * pH) / 14
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = mauPH(ctx, i + 0.5, c)
    ctx.fillRect(x, y(i + 1), rong, y(i) - y(i + 1) + 0.5)
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.strokeRect(x, tren, rong, duoi - tren)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (const [pH, ten] of [[0, ''], [7, NHAN_PH.trungTinh], [14, '']] as const) {
    ctx.font = `${fs * 0.9}px ${c.font}`
    drawLabel(ctx, ten ? `${pH} ${ten}` : String(pH), x + rong + fs * 0.4, y(pH), c)
  }
  ctx.font = `bold ${fs}px ${c.font}`
  drawLabel(ctx, NHAN_PH.base, x + rong + fs * 0.4, y(10.5), c)
  drawLabel(ctx, NHAN_PH.acid, x + rong + fs * 0.4, y(3.5), c)
  // Kim chỉ.
  const yKim = y(s.pH)
  const co = Math.max(8, fs * 0.7)
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.moveTo(x - 1, yKim)
  ctx.lineTo(x - co, yKim - co * 0.6)
  ctx.lineTo(x - co, yKim + co * 0.6)
  ctx.closePath()
  ctx.fill()
  // Số pH nằm yên dưới chân thước để không đè lên bình khi kim ở thấp.
  const { rong: rBang, cao } = drawBang(ctx, [chu], -2 * w, 0, c, lon)
  drawBang(ctx, [chu], x + rong / 2 - rBang / 2, h - cao - 3, c, lon)
}

/** Chỗ đứng của các ion trong hình phóng to, theo tỉ lệ khung. Chỗ đầu tiên ở giữa để ion cuối cùng dễ nhìn. */
const CHO = [[0.5, 0.6], [0.24, 0.4], [0.76, 0.42], [0.33, 0.72], [0.67, 0.73], [0.12, 0.64], [0.88, 0.66], [0.5, 0.88]] as const

/** Hình thứ hai của hai bước đầu: phóng to dung dịch, thấy ion OH⁻ của giọt vừa rơi gặp ion H⁺. */
export function drawNhinGan(ctx: CanvasRenderingContext2D, s: ChuanDoState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 24)
  const r = Math.min(h * 0.075, w * 0.05)
  const { H, OH } = soHat(s, p)
  ctx.fillStyle = mauDungDich(ctx, s, c)
  ctx.fillRect(0, 0, w, h)
  const lay = (i: number): [number, number] => [w * CHO[i][0] + Math.sin(s.t * 0.7 + i * 1.9) * r * 0.25, h * CHO[i][1] * 0.92 + Math.cos(s.t * 0.6 + i * 2.3) * r * 0.22]

  for (let i = 0; i < H; i++) veIon(ctx, ...lay(i), r, 'H⁺', c.red, 'vui', fs, c)
  for (let i = 0; i < OH; i++) veIon(ctx, ...lay(i), r, 'OH⁻', c.blue, i === OH - 1 && s.vet > 0.5 ? 'ngac' : 'vui', fs, c)

  // Giọt vừa rơi mang OH⁻ vào. Còn H⁺ thì chúng gặp nhau thành nước; H⁺ đã phản ứng không còn trong số H⁺ đếm ở trên nên vẽ thêm ở đây.
  if (s.vet > 0 && OH === 0) {
    const tien = 1 - s.vet
    const [xH, yH] = [w * 0.5, h * 0.24]
    const GAP = 0.45 // phần đầu: OH⁻ đi tới; phần sau: đã thành nước, mờ dần vào dung dịch
    if (tien < GAP) {
      const k = tien / GAP
      veIon(ctx, xH + r * 0.9, yH, r, 'H⁺', c.red, 'vui', fs, c)
      veIon(ctx, xH - r * 1.1, -r + (yH + r) * k, r, 'OH⁻', c.blue, 'vui', fs, c)
    } else {
      ctx.globalAlpha = Math.min(1, (1 - tien) / 0.25)
      veNuoc(ctx, xH, yH, r * 1.15, fs, c)
      ctx.globalAlpha = 1
    }
  }
  drawBang(ctx, [PHUONG_TRINH], fs * 0.8, h - fs * 2.7, c, fs)
}

function veIon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, ten: string, mau: string, net: NetMat, fs: number, c: Palette): void {
  ctx.fillStyle = phaMau(ctx, mau, c.surface, 0.35)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y, r, net, c)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, ten, x, y + r + fs * 0.65, c)
}

/** Phân tử nước: một nguyên tử O lớn, hai nguyên tử H nhỏ hai bên. */
function veNuoc(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fs: number, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = c.surface
  for (const huong of [-1, 1]) {
    ctx.beginPath()
    ctx.arc(x + huong * r * 0.85, y - r * 0.6, r * 0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  ctx.fillStyle = phaMau(ctx, c.blue, c.surface, 0.55)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y, r, 'cuoi', c)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, 'H₂O', x, y + r + fs * 0.65, c)
}

/** Hình thứ hai của hai bước sau: đường pH theo thể tích NaOH, vẽ dần tới chỗ đang nhỏ. */
export function drawDoThiPH(ctx: CanvasRenderingContext2D, s: ChuanDoState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const trai = fs * 3
  const phai = w - fs * 1.2
  const tren = Math.max(h * 0.19, fs * 3.7)
  const duoi = h - fs * 2.8
  const vMax = Math.max(vLonNhat(p), Math.ceil(s.V / 5) * 5)
  const x = (v: number) => trai + ((phai - trai) * v) / vMax
  const y = (pH: number) => duoi - ((duoi - tren) * pH) / 14

  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  // Khoảng pH mà chất chỉ thị đổi màu.
  ctx.fillStyle = phaMau(ctx, c.surface, mauHong(ctx, c), 0.32)
  ctx.fillRect(trai, y(PH_HONG.het), phai - trai, y(PH_HONG.nhat) - y(PH_HONG.het))
  ctx.strokeStyle = c.grid
  ctx.lineWidth = c.line
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.beginPath()
  for (let v = 5; v <= vMax; v += 5) {
    ctx.moveTo(x(v), tren)
    ctx.lineTo(x(v), duoi)
  }
  ctx.moveTo(trai, y(7))
  ctx.lineTo(phai, y(7))
  ctx.stroke()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let v = 0; v <= vMax; v += 5) drawLabel(ctx, String(v), x(v), duoi + fs * 0.35, c)
  ctx.textAlign = 'right'
  drawLabel(ctx, NHAN_DO_THI.trucV, phai, duoi + fs * 1.5, c)
  ctx.textBaseline = 'middle'
  for (const pH of [0, 7, 14]) drawLabel(ctx, String(pH), trai - fs * 0.5, y(pH), c)
  ctx.font = `bold ${fs}px ${c.font}`
  drawLabel(ctx, NHAN_DO_THI.trucPH, trai - fs * 0.5, y(11), c)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(trai, tren - fs * 0.4)
  ctx.lineTo(trai, duoi)
  ctx.lineTo(phai, duoi)
  ctx.stroke()
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'left'
  drawLabel(ctx, NHAN_DO_THI.doiMau, trai + fs * 0.4, y((PH_HONG.nhat + PH_HONG.het) / 2), c)

  const vTD = vTuongDuong(p)
  if (s.V > vTD) {
    ctx.save()
    ctx.setLineDash([5 * c.line, 5 * c.line])
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.5 * c.line
    ctx.beginPath()
    ctx.moveTo(x(vTD), tren)
    ctx.lineTo(x(vTD), duoi)
    ctx.stroke()
    ctx.restore()
    ctx.font = `bold ${fs * 0.9}px ${c.font}`
    const phiaTrai = x(vTD) > (trai + phai) / 2
    ctx.textAlign = phiaTrai ? 'right' : 'left'
    drawLabel(ctx, NHAN_DO_THI.tuongDuong, x(vTD) + (phiaTrai ? -1 : 1) * fs * 0.5, y(2.2), c)
  }
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 3.5 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  diDuongPH(p, s.V, (v, pH) => ctx.lineTo(x(v), y(pH)))
  ctx.stroke()
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x(s.V), y(s.pH), Math.max(6, fs * 0.5), 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}
