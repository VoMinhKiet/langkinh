import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { BUOC, cacDuong, CHU_KI, coPhao, coVit2, dinhGapNhau, hoanhDoDuong, latCat, matNuocNgang, trangThai, vongDinh, XA_NHAT, type DuongGiaoThoa, type SongState } from './model.ts'

/** Khung nhìn tối thiểu (cm): hai chú vịt nằm trên Ox gần bờ trên, hồ trải xuống dưới. */
const KHUNG = { rong: 40, tren: 6, duoi: 19 }
const NET_THEO_TRANG_THAI: Record<ReturnType<typeof trangThai>, NetMat> = { 'cuc-dai': 'cuoi', 'cuc-tieu': 'ngu', 'o-giua': 'vui' }

/** Đổi cm trên mặt hồ ↔ pixel. Trục y hướng xuống (ra xa hai chú vịt). */
export function boCuc(width: number, height: number) {
  const bo = Math.max(8, Math.min(width, height) * 0.035)
  const k = Math.min((width - 2 * bo) / KHUNG.rong, (height - 2 * bo) / (KHUNG.tren + KHUNG.duoi))
  const cx = width / 2
  const oy = bo + KHUNG.tren * k + ((height - 2 * bo) - (KHUNG.tren + KHUNG.duoi) * k) * 0.3
  return { bo, k, cx, oy, px: (x: number) => cx + x * k, py: (y: number) => oy + y * k, x: (px: number) => (px - cx) / k, y: (py: number) => (py - oy) / k }
}

/** Vật kéo được nằm dưới con trỏ: phao từ bước thả phao, vịt ở bước cuối. Vùng chạm rộng hơn hình để ngón tay dễ trúng. */
export function timVat(p: Params, d: DiemVe): 'phao' | 'vit' | null {
  const b = boCuc(d.width, d.height)
  const cham = Math.max(26, b.k * 2)
  if (!coPhao(p)) return null
  if (Math.hypot(d.x - b.px(p.xP), d.y - b.py(p.yP)) < cham) return 'phao'
  if (p.buoc === BUOC.viSao && Math.hypot(Math.abs(d.x - b.cx) - (p.kc / 2) * b.k, d.y - b.oy) < cham) return 'vit'
  return null
}

/** Cỡ chữ và cỡ vật chung cho hai góc nhìn; máy chiếu thì vật to hơn để cuối lớp nhìn rõ. */
function coVat(b: ReturnType<typeof boCuc>, { width, palette: c }: View) {
  const phong = c.line > 1 ? 1.25 : 1
  return { fs: Math.min(c.fontPx * 0.95, width / 24), rv: Math.max(11, b.k * 1.9) * phong, rp: Math.max(13, b.k * 1.7) * phong }
}

/** Nhịp đạp nước, từ −1 đến 1. Cả hai chú vịt đạp cùng một lúc (hai nguồn cùng pha). */
const nhipDap = (s: SongState) => Math.sin((2 * Math.PI * s.tSong) / CHU_KI)

/** Hình chính, nhìn từ trên: mặt hồ phẳng, mỗi đỉnh sóng là một vòng tròn mảnh. Mỗi bước dạy thêm một thứ: vịt thứ nhất, vịt thứ hai, phao, các đường. */
export function drawGiaoThoa(ctx: CanvasRenderingContext2D, s: SongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const { fs, rv, rp } = coVat(b, view)
  const x1 = b.px(-p.kc / 2)
  const x2 = b.px(p.kc / 2)
  const viSao = p.buoc === BUOC.viSao

  // Bờ cỏ và mặt hồ bo góc.
  ctx.fillStyle = c.ground
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(b.bo, b.bo, w - 2 * b.bo, h - 2 * b.bo, b.bo * 2.2)
  ctx.clip()
  ctx.fillStyle = c.sky
  ctx.fillRect(0, 0, w, h)
  ctx.lineWidth = 3 * c.line
  for (const r of vongDinh(s.tSong, p.buocSong)) {
    ctx.globalAlpha = Math.max(0, 1 - r / XA_NHAT) * (viSao ? 0.45 : 0.85)
    veVong(ctx, x1, b.oy, r * b.k, c.blue)
    if (coVit2(p)) veVong(ctx, x2, b.oy, r * b.k, c.green)
  }
  ctx.globalAlpha = 1
  if (p.buoc === BUOC.haiVit) {
    ctx.fillStyle = c.yellow
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.5 * c.line
    for (const [x, y] of dinhGapNhau(s.tSong, p)) {
      ctx.beginPath()
      ctx.arc(b.px(x), b.py(y), Math.max(4, b.k * 0.42), 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
  }
  if (view.haiHinh) {
    // Đang mở hình nhìn ngang: vạch mờ chỉ chỗ mặt nước bị cắt để nhìn.
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 1.5 * c.line
    ctx.setLineDash([3 * c.line, 6 * c.line])
    ctx.beginPath()
    ctx.moveTo(0, b.py(latCat(p)))
    ctx.lineTo(w, b.py(latCat(p)))
    ctx.stroke()
    ctx.setLineDash([])
  }
  if (viSao && p.duong === 1) {
    veCacDuong(ctx, p, b, h, c)
    veChuThich(ctx, b.bo + fs * 0.8, h - b.bo - fs * 2.5, c, fs)
  }
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.5 * c.line
  ctx.beginPath()
  ctx.roundRect(b.bo, b.bo, w - 2 * b.bo, h - 2 * b.bo, b.bo * 2.2)
  ctx.stroke()

  const fx = b.px(p.xP)
  const fy = b.py(p.yP)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (viSao) {
    // Hai đường đi từ hai chú vịt tới phao, cùng màu với hai sóng trên hình và trên đồ thị.
    for (const [x, chu, mau, lech] of [[x1, 'd₁', c.blue, -fs], [x2, 'd₂', c.green, fs]] as const) {
      ctx.lineCap = 'round'
      for (const [net, rong] of [[c.surface, 8], [mau, 4.5]] as const) {
        ctx.strokeStyle = net
        ctx.lineWidth = rong * c.line
        ctx.beginPath()
        ctx.moveTo(x, b.oy)
        ctx.lineTo(fx, fy)
        ctx.stroke()
      }
      ctx.lineCap = 'butt'
      if (p.yP * b.k > fs * 4) drawLabel(ctx, chu, (x + fx) / 2 + lech, (b.oy + fy) / 2, c, mau)
    }
  }

  veVit(ctx, x1, b.oy, rv, 1, nhipDap(s), c)
  if (coVit2(p)) veVit(ctx, x2, b.oy, rv, -1, nhipDap(s), c)
  if (viSao && x2 - x1 > fs * 4) {
    ctx.textBaseline = 'bottom'
    drawLabel(ctx, 'S₁', x1 - rv * 1.7, b.oy + fs * 0.4, c)
    drawLabel(ctx, 'S₂', x2 + rv * 1.7, b.oy + fs * 0.4, c)
  }

  if (!coPhao(p)) return
  vePhao(ctx, fx, fy, rp, s.u, NET_THEO_TRANG_THAI[trangThai(s)], c)
  nhacKeo(ctx, p, fx, fy + rp * 0.75, c)
}

function veVong(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mau: string): void {
  ctx.strokeStyle = mau
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.stroke()
}

/** Chưa ai kéo phao thì nhắc là kéo được. */
function nhacKeo(ctx: CanvasRenderingContext2D, p: Params, x: number, y: number, c: Palette): void {
  if (p.buoc !== BUOC.thaPhao || p.xP !== 0) return
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  drawLabel(ctx, '← Kéo phao đi! →', x, y, c, c.accent)
}

/** Tỉ lệ theo chiều cao khung: mặt nước của lát cắt, mặt nước phía sau (chỗ hai chú vịt khi đã có phao) và biên độ A. */
const NGANG = { matNuoc: 0.68, phiaSau: 0.38, bienDo: 0.07 }

/** Hình thứ hai: chạm vào quanh cột nước có phao là kéo được phao sang trái, sang phải. */
export function timPhaoNgang(p: Params, d: DiemVe): 'phao' | null {
  const b = boCuc(d.width, d.height)
  return coPhao(p) && Math.abs(d.x - b.px(p.xP)) < Math.max(26, b.k * 2) && d.y > d.height * NGANG.phiaSau ? 'phao' : null
}

/** Hình thứ hai, nhìn ngang: một đường mặt nước cắt qua phao; hai chú vịt bơi phía sau. Cùng tỉ lệ ngang với hình chính. */
export function drawNhinNgang(ctx: CanvasRenderingContext2D, s: SongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const { fs, rv, rp } = coVat(b, view)
  const giua = h * NGANG.matNuoc
  const A = h * NGANG.bienDo
  const phao = coPhao(p)
  const yMat = (x: number) => giua - A * matNuocNgang(s, p, x)

  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  if (phao) {
    // Phần hồ ở phía sau, nơi hai chú vịt đang đạp nước.
    ctx.fillStyle = phaMau(ctx, c.sky, c.surface, 0.55)
    ctx.fillRect(0, h * NGANG.phiaSau, w, h)
    for (const [x, huong] of [[-p.kc / 2, 1], [p.kc / 2, -1]] as const) veVit(ctx, b.px(x), h * NGANG.phiaSau, rv * 0.85, huong, nhipDap(s), c)
  }

  // Mặt nước của lát cắt: tô nước, vẽ vật, rồi phủ thêm một lớp nước mỏng để phần chìm của vật mờ đi.
  const mat = new Path2D()
  const BUOC_VE = 0.4
  mat.moveTo(0, yMat(b.x(0)))
  for (let x = b.x(0) + BUOC_VE; x < b.x(w) + BUOC_VE; x += BUOC_VE) mat.lineTo(b.px(x), yMat(x))
  const nuoc = new Path2D(mat)
  nuoc.lineTo(w, h)
  nuoc.lineTo(0, h)
  nuoc.closePath()
  ctx.fillStyle = c.sky
  ctx.fill(nuoc)

  if (p.buoc === BUOC.viSao && p.duong === 1) {
    for (const d of cacDuong(p)) {
      const x = b.px(hoanhDoDuong(d, p.yP))
      butDuong(ctx, d.loai, c)
      ctx.beginPath()
      ctx.moveTo(x, giua - 2.6 * A)
      ctx.lineTo(x, giua + 2.6 * A)
      ctx.stroke()
    }
    ctx.setLineDash([])
  }
  if (phao) thanPhao(ctx, b.px(p.xP), yMat(p.xP) - rp * PHAO_NOI_NGANG, rp, NET_THEO_TRANG_THAI[trangThai(s)], c)
  else {
    for (const [x, huong] of [[-p.kc / 2, 1], [p.kc / 2, -1]] as const) if (huong === 1 || coVit2(p)) veVit(ctx, b.px(x), yMat(x) - rv * 0.3, rv, huong, 0, c, false)
  }
  ctx.globalAlpha = 0.62
  ctx.fillStyle = c.sky
  ctx.fill(nuoc)
  ctx.globalAlpha = 1
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 3.5 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke(mat)

  ctx.font = `bold ${fs}px ${c.font}`
  if (phao) nhacKeo(ctx, p, b.px(p.xP), giua + 2 * A + rp * 0.8, c)
  if (p.buoc === BUOC.viSao && p.duong === 1) veChuThich(ctx, fs * 0.9, h - fs * 2.4, c, fs)
}

/** Nét của đường cực đại (liền, đỏ) và cực tiểu (đứt, sẫm). */
function butDuong(ctx: CanvasRenderingContext2D, loai: DuongGiaoThoa['loai'], c: Palette): void {
  const dai = loai === 'cuc-dai'
  ctx.strokeStyle = dai ? c.red : c.ink
  ctx.lineWidth = (dai ? 3 : 2.2) * c.line
  ctx.setLineDash(dai ? [] : [7 * c.line, 6 * c.line])
}

/** Đường nối các điểm cực đại và cực tiểu trên mặt hồ. */
function veCacDuong(ctx: CanvasRenderingContext2D, p: Params, b: ReturnType<typeof boCuc>, h: number, c: Palette): void {
  const xa = Math.max(b.y(h), -b.y(0)) + 2
  for (const d of cacDuong(p)) {
    butDuong(ctx, d.loai, c)
    ctx.beginPath()
    for (let i = 0; i <= 40; i++) {
      const y = -xa + (i / 40) * 2 * xa
      ctx.lineTo(b.px(hoanhDoDuong(d, y)), b.py(y))
    }
    ctx.stroke()
  }
  ctx.setLineDash([])
}

function veChuThich(ctx: CanvasRenderingContext2D, x: number, y: number, c: Palette, fs: number): void {
  ctx.font = `bold ${fs * 0.9}px ${c.font}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (const [chu, loai, mau] of [['Cực đại', 'cuc-dai', c.red], ['Cực tiểu', 'cuc-tieu', c.ink]] as const) {
    butDuong(ctx, loai, c)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + fs * 1.8, y)
    ctx.stroke()
    drawLabel(ctx, chu, x + fs * 2.2, y, c, mau)
    y += fs * 1.35
  }
  ctx.setLineDash([])
}

/** Chú vịt vàng nhìn nghiêng, quay mặt vào giữa hồ (huong = 1: nhìn sang phải). `nhip` từ −1 đến 1. */
function veVit(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, huong: 1 | -1, nhip: number, c: Palette, vongNuoc = true): void {
  const cam = phaMau(ctx, c.yellow, c.red, 0.55)
  ctx.save()
  ctx.translate(x, y)
  // Vòng nước quanh chân, nở theo nhịp đạp.
  ctx.strokeStyle = c.surface
  ctx.lineWidth = r * 0.14
  ctx.beginPath()
  ctx.ellipse(0, r * 0.45, r * (1.35 + 0.12 * nhip), r * (0.5 + 0.06 * nhip), 0, 0, Math.PI * 2)
  if (vongNuoc) ctx.stroke()
  ctx.scale(huong, 1)
  ctx.translate(0, -nhip * r * 0.16)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.5, r * 0.1)
  ctx.lineJoin = 'round'
  // Thân và đuôi.
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.moveTo(-r * 1.3, -r * 0.35)
  ctx.quadraticCurveTo(-r * 1.15, r * 0.6, 0, r * 0.6)
  ctx.quadraticCurveTo(r * 1.05, r * 0.6, r * 0.95, -r * 0.25)
  ctx.quadraticCurveTo(0, -r * 0.35, -r * 0.55, -r * 0.05)
  ctx.quadraticCurveTo(-r, -r * 0.05, -r * 1.3, -r * 0.35)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // Mỏ, đầu, cánh.
  ctx.fillStyle = cam
  ctx.beginPath()
  ctx.ellipse(r * 1.28, -r * 0.62, r * 0.36, r * 0.17, 0.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(r * 0.55, -r * 0.75, r * 0.58, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = phaMau(ctx, c.yellow, c.red, 0.2)
  ctx.beginPath()
  ctx.ellipse(-r * 0.25, r * 0.14, r * 0.5, r * 0.27, -0.25 - nhip * 0.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // Mắt.
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.arc(r * 0.72, -r * 0.86, r * 0.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/** Phao nổi: tâm phao cao hơn mặt nước ngần này lần bán kính (nhìn từ trên, nhìn ngang). Nhìn ngang thì cao hơn để mép nước không cắt qua mặt phao. */
const PHAO_NOI = 0.56
const PHAO_NOI_NGANG = 0.78
/** Nhìn từ trên: mỗi A của li độ nâng phao lên ngần này lần bán kính. Lên cao nhất (2A) thì đáy phao vừa chạm mặt nước. */
const PHAO_NHAY = 0.22

/**
 * Phao nổi trên hồ, nhìn từ trên. (x, y) là đúng chỗ phao chạm nước, cũng là chỗ vòng sóng đi qua và hai đường d₁, d₂ gặp nhau.
 * Vòng nước đứng yên ở đó, phao nhô lên hoặc chìm xuống giữa vòng theo li độ.
 */
function vePhao(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, u: number, net: NetMat, c: Palette): void {
  const tam = y - r * (PHAO_NOI + PHAO_NHAY * u)
  const vong = (tu: number, den: number) => {
    ctx.strokeStyle = c.surface
    ctx.lineWidth = r * 0.16
    ctx.beginPath()
    ctx.ellipse(x, y, r * 1.22, r * 0.4, 0, tu, den)
    ctx.stroke()
  }
  vong(Math.PI, Math.PI * 2) // nửa vòng phía sau phao
  thanPhao(ctx, x, tam, r, net, c)
  // Phần chìm: phủ lớp nước mỏng lên phần thân phao nằm dưới mép nước.
  ctx.save()
  ctx.beginPath()
  ctx.arc(x, tam, r * 1.08, 0, Math.PI * 2)
  ctx.clip()
  ctx.globalAlpha = 0.7
  ctx.fillStyle = c.sky
  ctx.beginPath()
  ctx.ellipse(x, y, r * 1.1, r * 0.32, 0, Math.PI, 0, true)
  ctx.lineTo(x + r * 1.2, y + r * 2)
  ctx.lineTo(x - r * 1.2, y + r * 2)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
  vong(0, Math.PI) // nửa vòng phía trước
}

function thanPhao(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, net: NetMat, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.5, r * 0.12)
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.lineTo(x, y - r * 1.5)
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = c.red
  ctx.beginPath()
  ctx.arc(x, y, r, Math.PI * 1.08, Math.PI * 1.92)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y - r * 1.6, r * 0.17, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y + r * 0.16, r * 0.92, net, c)
}
