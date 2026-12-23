import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawLabel, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import {
  BAN_KINH, BUOC, CHAM_NUOC, chuDongHo, chuHopNho, chuMatNgoai, chuPhuongTrinh, laMatNgoai, LOAI, nhanCoc, O_VIEN, SO_MANH, SO_MANH_MOI_CANH, T_CHUAN, trangThaiCoc,
  type CocState, type PhanUngState, type TocDoState,
} from './model.ts'

const TAU = Math.PI * 2
const CHOP_GIAY = 0.6
/** Khoảng nhiệt độ trên nhiệt kế, trùng với khoảng của tham số. */
const NHIET_KE = { min: 5, max: 45 }
const kep = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
/** Số "ngẫu nhiên" cố định theo i, để rải bọt khí mà mỗi khung hình vẫn như nhau. */
const rai = (i: number) => (Math.sin(i * 127.1 + 11.7) * 43758.5453) % 1 * 0.5 + 0.5
const coChu = (w: number, h: number, c: Palette) => Math.min(c.fontPx, w / 26, h / 15)
/** Mép dưới của hàng tên hình và nút ở góc trên. */
const duoiNut = (c: Palette) => Math.max(42, 14 + c.fontPx * 2.4)

function boCucCoc(w: number, h: number, fs: number) {
  const yBan = h - fs * 3.5
  const cao = Math.min(yBan - Math.max(w < 620 && h < 480 ? 92 : 54, fs * 5.4, h * 0.2), h * 0.58)
  const rong = Math.min(w * 0.25, cao * 0.95)
  const [xa, xb] = [w * 0.31, w * 0.69]
  const dai = cao * 0.86 // chiều dài ống nhiệt kế
  return { yBan, cao, rong, xa, xb, xNhiet: xb + rong / 2 + Math.max(16, fs * 1.6), dai, yNhiet: yBan - fs * 0.9 }
}

/** Nhiệt kế (bước Nóng, lạnh) hoặc cốc bên phải (bước Bẻ nhỏ) nằm dưới con trỏ. */
export function timCoc(_s: TocDoState, p: Params, d: DiemVe): 'nhietKe' | 'coc' | null {
  const b = boCucCoc(d.width, d.height, Math.min(16, d.width / 26, d.height / 15))
  if (p.buoc === BUOC.nongLanh) return Math.abs(d.x - b.xNhiet) < 26 && d.y > b.yNhiet - b.dai - 20 ? 'nhietKe' : null
  return p.buoc === BUOC.beNho && Math.abs(d.x - b.xb) < b.rong / 2 + 6 && d.y > b.yBan - b.cao && d.y < b.yBan ? 'coc' : null
}
export function nhietDoTai(d: DiemVe): number {
  const b = boCucCoc(d.width, d.height, Math.min(16, d.width / 26, d.height / 15))
  return Math.round(NHIET_KE.min + kep((b.yNhiet - d.y) / b.dai) * (NHIET_KE.max - NHIET_KE.min))
}

export function drawTocDo(ctx: CanvasRenderingContext2D, s: TocDoState, p: Params, view: View): void {
  if (p.buoc <= BUOC.beNho) veHaiCoc(ctx, s, p, view)
  else veHopLon(ctx, s.hop, p.xucTac === 1, view)
}
export const drawHopSo = (ctx: CanvasRenderingContext2D, s: TocDoState, _p: Params, view: View): void => veHopLon(ctx, s.hopSo, false, view)

function veHaiCoc(ctx: CanvasRenderingContext2D, s: TocDoState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const b = boCucCoc(w, h, fs)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.5)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.35)
  ctx.fillRect(0, b.yBan, w, h - b.yBan)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.yBan)
  ctx.lineTo(w, b.yBan)
  ctx.stroke()
  for (const [x, coc] of [[b.xa, s.cocSo], [b.xb, s.coc]] as const) {
    veCoc(ctx, x, b.yBan, b.rong, b.cao, coc, s.t, c)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `bold ${fs}px ${c.font}`
    drawLabel(ctx, nhanCoc(coc, p.buoc), x, b.yBan + fs * 1.05, c)
    ctx.font = `${fs * 0.95}px ${c.font}`
    drawLabel(ctx, trangThaiCoc(coc), x, b.yBan + fs * 2.4, c)
  }
  if (p.buoc === BUOC.nongLanh) {
    veNhietKe(ctx, 2 * b.xa - b.xNhiet + (b.xb - b.xa), b.yNhiet, b.dai, T_CHUAN, false, c)
    veNhietKe(ctx, b.xNhiet, b.yNhiet, b.dai, s.coc.nhietDo, true, c)
  }
  veDongHo(ctx, w / 2, b.yBan - b.cao * 0.55, Math.min(b.rong * 0.24, w * 0.055), s, c, fs)
}

/** Một cốc nước với viên sủi đang tan; bọt khí nhiều hay ít theo độ sủi. */
function veCoc(ctx: CanvasRenderingContext2D, cx: number, yDay: number, rong: number, cao: number, coc: CocState, t: number, c: Palette): void {
  const mat = yDay - cao * 0.74
  const loe = rong * 0.06
  const day = cao * 0.05
  const hinhCoc = (yTren: number) => {
    const k = (yDay - yTren) / cao
    ctx.beginPath()
    ctx.moveTo(cx - rong / 2 + loe - loe * k, yTren)
    ctx.lineTo(cx - rong / 2 + loe, yDay - rong * 0.08)
    ctx.quadraticCurveTo(cx - rong / 2 + loe, yDay, cx - rong / 2 + loe + rong * 0.08, yDay)
    ctx.lineTo(cx + rong / 2 - loe - rong * 0.08, yDay)
    ctx.quadraticCurveTo(cx + rong / 2 - loe, yDay, cx + rong / 2 - loe, yDay - rong * 0.08)
    ctx.lineTo(cx + rong / 2 - loe + loe * k, yTren)
  }
  hinhCoc(yDay - cao)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.2)
  ctx.fill()
  // Nước nóng ngả hồng, nước lạnh ngả xanh; có hơi nước hoặc đá để không chỉ phân biệt bằng màu.
  const nong = kep((coc.nhietDo - T_CHUAN) / 20, -1, 1)
  const nuoc = phaMau(ctx, phaMau(ctx, c.surface, c.blue, 0.32), nong > 0 ? c.red : c.blue, Math.abs(nong) * 0.28)
  hinhCoc(mat)
  ctx.fillStyle = phaMau(ctx, nuoc, c.yellow, coc.daTan * 0.2)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  ctx.moveTo(cx - rong / 2 + loe * 0.3, mat)
  ctx.lineTo(cx + rong / 2 - loe * 0.3, mat)
  ctx.stroke()
  if (coc.nhietDo <= 10) for (const d of [-0.22, 0.16]) {
    ctx.fillStyle = c.surface
    ctx.beginPath()
    ctx.roundRect(cx + rong * d - rong * 0.09, mat - rong * 0.07, rong * 0.18, rong * 0.18, rong * 0.03)
    ctx.fill()
    ctx.stroke()
  }

  const R = rong * 0.23
  const roi = kep(t / CHAM_NUOC)
  const yVien = yDay - day
  const yRoi = yDay - cao * 1.12 + (yVien - yDay + cao * 1.12) * roi * roi
  if (coc.co > 0) veVien(ctx, cx, yRoi, R, coc, c)

  // Bọt khí.
  const so = Math.min(18, Math.ceil(coc.sui * 4))
  ctx.fillStyle = c.surface
  ctx.lineWidth = 1.2 * c.line
  for (let i = 0; i < so; i++) {
    const q = (t * (0.35 + 0.2 * rai(i + 40)) + rai(i)) % 1
    const r = rong * (0.018 + 0.02 * rai(i + 9))
    const x = cx + (rai(i + 20) - 0.5) * R * (2 + 1.3 * q) + Math.sin(t * 2 + i) * r
    ctx.beginPath()
    ctx.arc(x, yVien - R * 0.7 - (yVien - R * 0.7 - mat - r) * q, r, 0, TAU)
    ctx.fill()
    ctx.stroke()
  }
  hinhCoc(yDay - cao)
  ctx.lineWidth = 2.8 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke()
  if (coc.nhietDo >= 38) {
    // Hơi nước bốc lên.
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 2 * c.line
    ctx.lineCap = 'round'
    for (const d of [-0.18, 0.06, 0.28]) {
      const x = cx + rong * d
      const y = yDay - cao * 1.03
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.bezierCurveTo(x + rong * 0.06, y - cao * 0.05, x - rong * 0.06, y - cao * 0.08, x, y - cao * 0.13)
      ctx.stroke()
    }
    ctx.lineCap = 'butt'
  }
}

/** Viên sủi nằm ở đáy cốc. Bẻ nhỏ thì là một đống mảnh cùng hình dạng. */
function veVien(ctx: CanvasRenderingContext2D, cx: number, yDay: number, R: number, coc: CocState, c: Palette): void {
  const nhoHon = 1 / Math.cbrt(SO_MANH[coc.nghien])
  const r = R * nhoHon * coc.co
  const oRong = R * nhoHon * 2.05
  const oCao = R * nhoHon * 1
  ctx.fillStyle = phaMau(ctx, c.yellow, c.red, 0.38)
  ctx.strokeStyle = c.ink
  const net = Math.min(2 * c.line, Math.max(0.6, r * 0.14))
  // Xếp thành đống: hàng dưới nhiều mảnh, hàng trên ít dần. Mảnh nhỏ thì chỉ thấy mặt trước của đống.
  const hang = coc.nghien === 0 ? [1] : coc.nghien === 1 ? [3, 3, 2] : [8, 7, 6, 5, 3]
  hang.forEach((so, k) => {
    for (let i = 0; i < so; i++) {
      const x = cx + (i - (so - 1) / 2) * Math.min(oRong, (R * 3.4) / so)
      const y = yDay - (k + 0.5) * oCao * coc.co
      ctx.lineWidth = net
      ctx.beginPath()
      ctx.roundRect(x - r, y - r * 0.48, 2 * r, r * 0.96, r * 0.3)
      ctx.fill()
      ctx.stroke()
      if (r > 11) veMat(ctx, x, y, r * 0.52, coc.co < 0.5 ? 'cuoi' : 'vui', c)
    }
  })
}

/** Nhiệt kế thủy ngân kiểu hoạt hình; cái kéo được thì có núm. */
function veNhietKe(ctx: CanvasRenderingContext2D, x: number, yBau: number, dai: number, nhietDo: number, keoDuoc: boolean, c: Palette): void {
  const r = Math.max(4, dai * 0.035)
  const muc = yBau - kep((nhietDo - NHIET_KE.min) / (NHIET_KE.max - NHIET_KE.min)) * dai
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.roundRect(x - r, yBau - dai - r * 2, 2 * r, dai + r * 2, r)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.red
  ctx.fillRect(x - r * 0.45, muc, r * 0.9, yBau - muc)
  ctx.beginPath()
  ctx.arc(x, yBau, r * 1.9, 0, TAU)
  ctx.fill()
  ctx.stroke()
  if (!keoDuoc) return
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(x, muc, Math.max(9, r * 1.7), 0, TAU)
  ctx.fill()
  ctx.stroke()
  // Hai mũi nhọn nhỏ báo kéo lên xuống được.
  const R = Math.max(9, r * 1.7)
  ctx.fillStyle = c.ink
  for (const d of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(x, muc + d * R * 0.72)
    ctx.lineTo(x - R * 0.38, muc + d * R * 0.2)
    ctx.lineTo(x + R * 0.38, muc + d * R * 0.2)
    ctx.closePath()
    ctx.fill()
  }
}

function veDongHo(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, s: TocDoState, c: Palette, fs: number): void {
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.roundRect(x - r * 0.2, y - r * 1.3, r * 0.4, r * 0.4, r * 0.08)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  const g = -Math.PI / 2 + (Math.max(0, s.t - CHAM_NUOC) / 60) * TAU
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + Math.cos(g) * r * 0.72, y + Math.sin(g) * r * 0.72)
  ctx.stroke()
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, chuDongHo(s), x, y + r + fs * 0.95, c)
}

/** Hộp hạt chiếm cả khung: hạt A tròn, B vuông, C là A và B dính nhau; vòng sáng là va chạm hiệu quả. Dưới hộp là chú thích và số đếm. */
function veHopLon(ctx: CanvasRenderingContext2D, s: PhanUngState, xucTac: boolean, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.5)
  ctx.fillRect(0, 0, w, h)
  const tren = duoiNut(c) + 6
  const chan = fs * 2.2
  const k = Math.min((w - fs) / s.rong, (h - tren - chan) / s.cao)
  const [x0, y0] = [(w - s.rong * k) / 2, tren + (h - tren - chan - s.cao * k) / 2]
  veHop(ctx, s, x0, y0, k, c)

  const y = y0 + s.cao * k + chan / 2
  const r = fs * 0.5
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  let x = x0 + r
  for (const [loai, so] of [[LOAI.A, `A: ${s.nA}`], [LOAI.B, `B: ${s.nB}`], [LOAI.C, `C: ${s.nC}`]] as const) {
    const lech = loai === LOAI.C ? r * 0.75 : 0
    veLoai(ctx, [[x + lech, y]], loai, r, c)
    drawLabel(ctx, so, x + lech * 2 + r * 1.5, y, c)
    x += lech * 2 + r * 1.5 + rongChu(ctx, so) + fs * 1.5
  }
  ctx.textAlign = 'right'
  const pt = chuPhuongTrinh(xucTac)
  if (x + rongChu(ctx, pt) < x0 + s.rong * k) drawLabel(ctx, pt, x0 + s.rong * k, y, c)
}

/** Vẽ gộp các hạt cùng loại để ít lần đổi màu (máy yếu, tới 400 hạt). */
function veLoai(ctx: CanvasRenderingContext2D, diem: readonly (readonly [number, number])[], loai: number, r: number, c: Palette): void {
  ctx.lineWidth = Math.min(1.8 * c.line, r * 0.35)
  ctx.strokeStyle = c.ink
  const lech = loai === LOAI.C ? r * 0.75 : 0
  if (loai !== LOAI.B) {
    ctx.fillStyle = c.blue
    ctx.beginPath()
    for (const [x, y] of diem) {
      ctx.moveTo(x - lech + r, y)
      ctx.arc(x - lech, y, r, 0, TAU)
    }
    ctx.fill()
    ctx.stroke()
  }
  if (loai !== LOAI.A) {
    ctx.fillStyle = c.red
    ctx.beginPath()
    for (const [x, y] of diem) ctx.rect(x + lech - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8)
    ctx.fill()
    ctx.stroke()
  }
}

function veHop(ctx: CanvasRenderingContext2D, s: PhanUngState, x0: number, y0: number, k: number, c: Palette): void {
  const r = BAN_KINH * k
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x0, y0, s.rong * k, s.cao * k, Math.min(12, r * 1.2))
  ctx.fillStyle = c.surface
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.stroke()
  ctx.clip()
  // Vòng sáng nở ra tại nơi vừa có va chạm hiệu quả.
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 2.5 * c.line
  for (let i = 0; i < s.chopT.length; i++) {
    const tuoi = (s.t - s.chopT[i]) / CHOP_GIAY
    if (tuoi < 0 || tuoi > 1) continue
    ctx.globalAlpha = 1 - tuoi
    ctx.beginPath()
    ctx.arc(x0 + s.chopX[i] * k, y0 + s.chopY[i] * k, r * (1.8 + 2.4 * tuoi), 0, TAU)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  for (const loai of [LOAI.A, LOAI.B, LOAI.C]) {
    const diem: [number, number][] = []
    for (let i = 0; i < s.n; i++) if (s.loai[i] === loai) diem.push([x0 + s.x[i] * k, y0 + s.y[i] * k])
    veLoai(ctx, diem, loai, r, c)
    // Hạt đủ to thì có mặt; hạt C cười vì đã tìm được bạn.
    if (r >= 7.5) for (const [x, y] of diem) {
      if (loai === LOAI.C) {
        veMat(ctx, x - r * 0.85, y, r * 0.8, 'cuoi', c)
        veMat(ctx, x + r * 0.8, y, r * 0.8, 'cuoi', c)
      } else veMat(ctx, x, y, r * 0.85, 'vui', c)
    }
  }
  ctx.restore()
}

/** Hình thứ hai của bước Nóng, lạnh: hai hộp hạt nhỏ, trên là cốc nước thường, dưới là cốc đang chỉnh. */
export function drawVaChamNho(ctx: CanvasRenderingContext2D, s: TocDoState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.5)
  ctx.fillRect(0, 0, w, h)
  const tren = duoiNut(c)
  const cao = (h - tren - fs * 0.5) / 2
  for (const [i, hop] of [s.hopSo, s.hop].entries()) {
    const k = Math.min((w - fs * 1.6) / hop.rong, (cao - fs * 2) / hop.cao)
    const y = tren + i * cao
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    const x0 = (w - hop.rong * k) / 2
    drawLabel(ctx, chuHopNho(hop, i === 0 ? T_CHUAN : p.nhietDo), x0 + 4, y + fs * 0.85, c)
    veHop(ctx, hop, x0, y + fs * 1.65, k, c)
  }
}

/** Hình thứ hai của bước Bẻ nhỏ: viên sủi vẽ thành 36 ô, ô chạm nước tô đậm có chấm, ô bên trong để nhạt. */
export function drawMatNgoai(ctx: CanvasRenderingContext2D, s: TocDoState, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.22)
  ctx.fillRect(0, 0, w, h)
  const tren = duoiNut(c)
  const duoi = h - fs * 3.2
  const o = Math.min((w * 0.33) / O_VIEN, (duoi - tren) / (O_VIEN + 3))
  const cy = (tren + duoi) / 2 + fs * 0.3
  const dam = phaMau(ctx, c.yellow, c.red, 0.38)
  const nhat = phaMau(ctx, c.surface, c.yellow, 0.3)
  for (const [cx, coc] of [[w * 0.27, s.cocSo], [w * 0.73, s.coc]] as const) {
    const m = SO_MANH_MOI_CANH[coc.nghien]
    const khe = m === 1 ? 0 : (o * 2.4) / m // khe hở giữa các mảnh, để nước lọt vào
    const canh = O_VIEN * o + khe * (m - 1)
    const moiManh = O_VIEN / m
    ctx.lineWidth = 1.4 * c.line
    ctx.strokeStyle = c.ink
    for (let i = 0; i < O_VIEN; i++) {
      for (let j = 0; j < O_VIEN; j++) {
        const ngoai = laMatNgoai(i, j, coc.nghien)
        const x = cx - canh / 2 + i * o + Math.floor(i / moiManh) * khe
        const y = cy - canh / 2 + j * o + Math.floor(j / moiManh) * khe
        ctx.fillStyle = ngoai ? dam : nhat
        ctx.fillRect(x, y, o, o)
        ctx.strokeRect(x, y, o, o)
        if (ngoai) {
          ctx.fillStyle = c.ink
          ctx.beginPath()
          ctx.arc(x + o / 2, y + o / 2, Math.max(1.6, o * 0.13), 0, TAU)
          ctx.fill()
        }
      }
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `bold ${fs}px ${c.font}`
    drawLabel(ctx, nhanCoc(coc, BUOC.beNho), cx, duoi + fs * 0.8, c)
    ctx.font = `${fs * 0.95}px ${c.font}`
    drawLabel(ctx, chuMatNgoai(coc.nghien), cx, duoi + fs * 2.15, c)
  }
}
