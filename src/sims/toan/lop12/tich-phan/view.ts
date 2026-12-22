import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { meta } from './meta.ts'
import { bienCua, BUOC, caoCot, duyetO, maiCua, MIEN, nhanTrenHinh, type TuongState } from './model.ts'

const TAU = Math.PI * 2
/** Khung nhìn tối thiểu, tính theo đơn vị trên trục: cùng khung với bài Đạo hàm lớp 11. */
const KHUNG = { rong: 10.4, cao: 6.5, duoiTruc: 0.95, giuaX: 4 }

export function boCuc(width: number, height: number) {
  const k = Math.min(width / KHUNG.rong, height / KHUNG.cao)
  const cx = width / 2
  const oy = height - KHUNG.duoiTruc * k - (height - KHUNG.cao * k) * 0.35
  return { k, oy, px: (x: number) => cx + (x - KHUNG.giuaX) * k, py: (y: number) => oy - y * k, x: (px: number) => KHUNG.giuaX + (px - cx) / k }
}
type BoCuc = ReturnType<typeof boCuc>

/** Cạnh a, cạnh b hoặc bạn thợ sơn nằm dưới con trỏ. Vùng chạm rộng hơn hình để ngón tay dễ trúng. */
export function timVat(s: TuongState, p: Params, d: DiemVe): 'a' | 'b' | 'x' | null {
  const b = boCuc(d.width, d.height)
  if (p.buoc === BUOC.latGach) return null
  if (p.buoc === BUOC.quetSon) return Math.abs(d.x - b.px(s.x)) < Math.max(30, b.k * 0.8) && d.y > b.py(s.fx) - 16 ? 'x' : null
  if (d.y < b.py(maiCua(p).f(s.a > s.b ? s.b : s.hi)) - b.k && d.y < b.oy - 4.6 * b.k) return null
  const cham = Math.max(24, b.k * 0.55)
  const [da, db] = [Math.abs(d.x - b.px(s.a)), Math.abs(d.x - b.px(s.b))]
  if (Math.min(da, db) > cham) return null
  // Hai cạnh trùng nhau: bấm bên nào thì kéo cạnh về bên đó.
  if (da === db) return d.x < b.px(s.a) ? 'a' : 'b'
  return da < db ? 'a' : 'b'
}

const mauGach = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.yellow, c.red, 0.3)
const mauVua = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.surface, c.yellow, 0.16)
const mauSon = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.surface, c.blue, 0.42)

/** Phần dưới mái từ x1 tới x2. */
function duongTuong(p: Params, b: BoCuc, x1: number, x2: number): Path2D {
  const f = maiCua(p).f
  const duong = new Path2D()
  duong.moveTo(b.px(x1), b.oy)
  const buoc = Math.max(1, Math.ceil(((x2 - x1) * b.k) / 4))
  for (let i = 0; i <= buoc; i++) {
    const x = x1 + ((x2 - x1) * i) / buoc
    duong.lineTo(b.px(x), b.py(f(x)))
  }
  duong.lineTo(b.px(x2), b.oy)
  duong.closePath()
  return duong
}

/** Trời, đất, trục và bức tường chưa sơn. Trả về bố cục để vẽ tiếp. */
function veNen(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, w: number, h: number, c: Palette, nen: string): BoCuc {
  const b = boCuc(w, h)
  ctx.fillStyle = c.sky
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, b.oy, w, h - b.oy)
  ctx.fillStyle = nen
  ctx.fill(duongTuong(p, b, s.lo, s.hi))
  return b
}

/** Mái (đồ thị hàm số, nét đậm ở đoạn có tường), hai cạnh bên và trục hoành. Vẽ sau cùng để nét nằm trên gạch. */
function veKhung(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, b: BoCuc, w: number, c: Palette): void {
  const f = maiCua(p).f
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  ctx.globalAlpha = 0.45
  ctx.setLineDash([6 * c.line, 6 * c.line])
  ctx.beginPath()
  for (let px = -4; px <= w + 4; px += 4) ctx.lineTo(px, b.py(f(b.x(px))))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.globalAlpha = 1
  ctx.lineWidth = 3.2 * c.line
  ctx.stroke(duongTuong(p, b, s.lo, s.hi))
  ctx.restore()
  drawArrow(ctx, 0, b.oy, w - 6, b.oy, c.ink, 2 * c.line)
}

/** Số trên trục hoành, chừa chỗ cho các thẻ a, b, x. */
function veSoTruc(ctx: CanvasRenderingContext2D, b: BoCuc, w: number, c: Palette, fs: number, the: readonly number[], rongThe: number): void {
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let x = 0; x <= MIEN.max; x += 2) {
    const cx = b.px(x)
    if (the.every((t) => Math.abs(t - cx) > rongThe / 2 + fs * 0.7)) drawLabel(ctx, String(x), cx, b.oy + fs * 0.4, c)
  }
  if (the.every((t) => w - fs * 0.8 - t > rongThe / 2 + fs * 0.5)) drawLabel(ctx, 'x', w - fs * 0.8, b.oy + fs * 0.4, c)
}

/** Thẻ tên dưới trục hoành ("a = 1"), cũng là chỗ nắm để kéo. */
function veThe(ctx: CanvasRenderingContext2D, x: number, xMoc: number, b: BoCuc, h: number, chu: string, rong: number, nen: string, c: Palette, fs: number): void {
  const cao = fs * 1.5
  const y = Math.min(b.oy + Math.max(9, b.k * 0.18), h - cao - 3)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = nen
  ctx.beginPath()
  ctx.moveTo(xMoc, b.oy + 1)
  ctx.lineTo(Math.min(xMoc + 6, x + rong / 2 - 2), y + 1)
  ctx.lineTo(Math.max(xMoc - 6, x - rong / 2 + 2), y + 1)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(x - rong / 2, y, rong, cao, cao * 0.35)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(chu, x, y + cao * 0.53)
}

/** Hai thẻ a, b và số trên trục. Hai cạnh sát nhau thì hai thẻ dạt sang hai bên. */
function veHaiCan(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, b: BoCuc, w: number, h: number, c: Palette, fs: number, keoDuoc: boolean, tranh: readonly number[] = []): void {
  const chu = nhanTrenHinh(s, p)
  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  const rong = Math.max(ctx.measureText(chu.a).width, ctx.measureText(chu.b).width) + fs * 1.1
  const [ma, mb] = [b.px(s.a), b.px(s.b)]
  const dat = Math.max(0, rong + 4 - Math.abs(mb - ma)) / 2
  const huong = s.a <= s.b ? 1 : -1
  let xa = ma - huong * dat
  let xb = mb + huong * dat
  const lech = Math.max(0, Math.max(xa, xb) + rong / 2 + 3 - w) - Math.max(0, 3 - Math.min(xa, xb) + rong / 2)
  xa -= lech
  xb -= lech
  veSoTruc(ctx, b, w, c, fs, [xa, xb, ...tranh], rong)
  const nen = keoDuoc ? c.yellow : c.surface
  veThe(ctx, xa, ma, b, h, chu.a, rong, nen, c, fs)
  veThe(ctx, xb, mb, b, h, chu.b, rong, nen, c, fs)
}

export function drawTuong(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  if (p.buoc === BUOC.demO) veDemO(ctx, s, p, 1, view)
  else if (p.buoc === BUOC.latGach) veLatGach(ctx, s, p, 'thieu', view)
  else if (p.buoc === BUOC.quetSon) veQuetSon(ctx, s, p, view)
  else {
    const b = veNen(ctx, s, p, w, h, c, mauSon(ctx, c))
    veKhung(ctx, s, p, b, w, c)
    veHaiCan(ctx, s, p, b, w, h, c, fs, true)
    veBangTichPhan(ctx, s, p, b, c, fs)
  }
}

export const drawONho = (ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void => veDemO(ctx, s, p, 0.5, view)
export const drawLatThua = (ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void => veLatGach(ctx, s, p, 'thua', view)

/** Bước Đếm ô: ô nằm trọn trong tường tô đậm (ô cạnh 1 còn được đánh số), ô bị cắt để trắng có gạch chéo. */
function veDemO(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, canh: number, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const b = veNen(ctx, s, p, w, h, c, c.surface)
  const chu = nhanTrenHinh(s, p)
  const o = canh * b.k
  const nguyen = mauGach(ctx, c)
  const cat = phaMau(ctx, c.sky, c.ink, 0.5)
  let dem = 0
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  duyetO(maiCua(p), s.lo, s.hi, canh, (x, y, loai) => {
    const px = b.px(x)
    const py = b.py(y + canh)
    ctx.lineWidth = 1.4 * c.line
    if (loai === 'nguyen') {
      dem++
      ctx.fillStyle = nguyen
      ctx.strokeStyle = c.ink
      ctx.fillRect(px, py, o, o)
      ctx.strokeRect(px, py, o, o)
      if (canh === 1) {
        ctx.fillStyle = c.ink
        ctx.font = `bold ${Math.min(fs, o * 0.42)}px ${c.font}`
        ctx.fillText(String(dem), px + o / 2, py + o / 2)
      }
    } else {
      ctx.strokeStyle = cat
      ctx.setLineDash([4 * c.line, 4 * c.line])
      ctx.strokeRect(px, py, o, o)
      ctx.setLineDash([])
    }
  })
  veKhung(ctx, s, p, b, w, c)
  // Lúc mới vào bước thì nhắc kéo, chữ nằm giữa hai thẻ a và b.
  const nhac = canh === 1 && s.a === defaultCua('a') && s.b === defaultCua('b')
  veHaiCan(ctx, s, p, b, w, h, c, fs, true, nhac ? [b.px(4)] : [])
  if (nhac) {
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, chu.nhacKeo, b.px(4), Math.min(b.oy + Math.max(9, b.k * 0.18), h - fs * 1.5 - 3) + fs * 0.75, c, c.accent)
  }
  if (canh !== 1) veBangGiua(ctx, [chu.oNho, chu.oNhoCat], b.px(4), b.py(1.25), c, fs)
}
const defaultCua = (key: string) => meta.params.find((d) => d.key === key)?.default

function veBangGiua(ctx: CanvasRenderingContext2D, dong: readonly string[], cx: number, y: number, c: Palette, fs: number): void {
  const { rong } = drawBang(ctx, dong, -9999, 0, c, fs) // đo trước ở ngoài khung
  drawBang(ctx, dong, cx - rong / 2, y, c, fs)
}

/** Bước Lát gạch: n cột gạch cùng bề rộng. Lát thiếu thì hở dưới mái, lát thừa thì chồi lên khỏi mái (phần chồi gạch chéo). */
function veLatGach(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, kieu: 'thieu' | 'thua', view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const b = veNen(ctx, s, p, w, h, c, mauVua(ctx, c))
  const m = maiCua(p)
  const rong = ((s.hi - s.lo) / p.n) * b.k
  const x0 = b.px(s.lo)
  const gach = mauGach(ctx, c)
  const cot = new Path2D()
  for (let i = 0; i < p.n; i++) {
    const cao = caoCot(m, s.lo, s.hi, p.n, i, kieu) * b.k
    cot.rect(x0 + i * rong, b.oy - cao, rong, cao)
  }
  ctx.fillStyle = gach
  ctx.fill(cot)
  if (kieu === 'thua') {
    // Phần chồi lên khỏi mái: trong các cột nhưng ngoài bức tường.
    ctx.save()
    ctx.clip(cot)
    const ngoai = new Path2D()
    ngoai.rect(0, 0, w, b.oy)
    ngoai.addPath(duongTuong(p, b, s.lo, s.hi))
    ctx.clip(ngoai, 'evenodd')
    ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.55)
    ctx.fillRect(0, 0, w, b.oy)
    ctx.strokeStyle = c.ink
    ctx.globalAlpha = 0.5
    ctx.lineWidth = 1.2 * c.line
    ctx.beginPath()
    for (let x = -b.oy; x < w; x += 8 * c.line) {
      ctx.moveTo(x, b.oy)
      ctx.lineTo(x + b.oy, 0)
    }
    ctx.stroke()
    ctx.restore()
  }
  if (rong > 5) {
    ctx.strokeStyle = c.ink
    ctx.lineWidth = Math.min(1.8, rong * 0.12) * c.line
    ctx.stroke(cot)
  }
  veKhung(ctx, s, p, b, w, c)
  // Cột đủ rộng thì có mặt, đặt ngay dưới đầu cột.
  const r = Math.min(rong * 0.42, b.k * 0.62)
  if (r > 10) {
    for (let i = 0; i < p.n; i++) {
      const dinh = b.py(m.f(s.lo + ((i + 0.5) * (s.hi - s.lo)) / p.n))
      const dau = Math.max(dinh, b.oy - caoCot(m, s.lo, s.hi, p.n, i, kieu) * b.k)
      veMat(ctx, x0 + (i + 0.5) * rong, dau + r * 1.15, r, kieu === 'thieu' ? 'vui' : 'ngac', c)
    }
  }
  veHaiCan(ctx, s, p, b, w, h, c, fs, false)
  const chu = nhanTrenHinh(s, p)
  veBangGiua(ctx, [chu[kieu]], b.px(4), b.oy - fs * 2.6, c, fs)
}

/** Bước Quét sơn: bạn thợ đẩy cây lăn cao tới mái, phần bên trái đã có màu; dải nét đứt là phần sắp sơn thêm. */
function veQuetSon(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const b = veNen(ctx, s, p, w, h, c, mauVua(ctx, c))
  const chu = nhanTrenHinh(s, p)
  const x = b.px(s.x)
  const yMai = b.py(s.fx)
  if (s.x > s.lo) {
    ctx.fillStyle = mauSon(ctx, c)
    ctx.fill(duongTuong(p, b, s.lo, s.x))
  }
  veKhung(ctx, s, p, b, w, c)
  // Cây lăn: con lăn chạy suốt chiều cao tường ở chỗ đang sơn.
  const day = Math.max(9, b.k * 0.2)
  ctx.fillStyle = phaMau(ctx, c.blue, c.surface, 0.15)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.roundRect(x - day / 2, yMai, day, b.oy - yMai, day * 0.4)
  ctx.fill()
  ctx.stroke()
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  drawLabel(ctx, chu.cao, x, yMai - fs * 0.45, c, c.blue)
  veThoSon(ctx, x + day / 2, b.oy, Math.max(40, b.k * 1.05), s.x === s.hi, c)

  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  const rong = Math.max(...[chu.a, chu.b, chu.x].map((t) => ctx.measureText(t).width)) + fs * 1.1
  const moc = [b.px(s.a), b.px(s.b)]
  const xThe = Math.min(w - rong / 2 - 3, x)
  // Thẻ x nằm trên cùng; thẻ a, b chỉ hiện khi không bị che.
  const hien = moc.map((v) => Math.abs(v - xThe) > rong + 3)
  veSoTruc(ctx, b, w, c, fs, [xThe, ...moc.filter((_, i) => hien[i])], rong)
  if (hien[0]) veThe(ctx, moc[0], moc[0], b, h, chu.a, rong, c.surface, c, fs)
  if (hien[1]) veThe(ctx, moc[1], moc[1], b, h, chu.b, rong, c.surface, c, fs)
  veThe(ctx, xThe, x, b, h, chu.x, rong, c.yellow, c, fs)

  if (s.daSon > 0) {
    // Số đã sơn đặt giữa phần đã sơn nếu đủ chỗ, không thì đặt bên trái bức tường.
    const { rong: r } = drawBang(ctx, [chu.daSon], -9999, 0, c, fs)
    const giua = (b.px(s.lo) + x) / 2
    const choTrong = x - day / 2 - b.px(s.lo)
    drawBang(ctx, [chu.daSon], Math.max(6, choTrong > r + 8 ? giua - r / 2 : x - day - r - 6), b.oy - fs * 2.6, c, fs)
  }
}

/** Bạn thợ sơn đội mũ giấy, đứng bên phải cây lăn và đang đẩy nó. */
function veThoSon(ctx: CanvasRenderingContext2D, x: number, y: number, u: number, xong: boolean, c: Palette): void {
  const R = 0.34 * u
  const cx = x + R * 1.75
  const cy = y - 0.62 * u
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.6, u * 0.04)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (const d of [-1, 1]) {
    ctx.moveTo(cx + d * 0.13 * u, cy + R * 0.9)
    ctx.lineTo(cx + d * 0.15 * u, y - 1)
  }
  ctx.moveTo(cx - R * 0.9, cy + R * 0.3)
  ctx.lineTo(x, cy - R * 0.1)
  ctx.moveTo(cx - R * 0.8, cy + R * 0.6)
  ctx.lineTo(x, cy + R * 0.5)
  ctx.stroke()
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.moveTo(cx - R * 1.05, cy - R * 0.42)
  ctx.lineTo(cx - R * 0.55, cy - R * 0.85)
  ctx.lineTo(cx, cy - R * 1.75)
  ctx.lineTo(cx + R * 0.55, cy - R * 0.85)
  ctx.lineTo(cx + R * 1.05, cy - R * 0.42)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  veMat(ctx, cx, cy + R * 0.22, R * 0.92, xong ? 'cuoi' : 'vui', c)
  ctx.restore()
}

/** Bảng hai dòng: công thức hàm số, và tích phân viết đúng kí hiệu (dấu ∫ có hai cận). */
function veBangTichPhan(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, b: BoCuc, c: Palette, fs: number, gon = false): void {
  const chu = nhanTrenHinh(s, p)
  const coCan = fs * 0.72
  ctx.save()
  ctx.font = `${fs * 0.88}px ${c.font}`
  const r1 = ctx.measureText(chu.congThuc).width
  ctx.font = `bold ${coCan}px ${c.font}`
  const rCan = Math.max(ctx.measureText(chu.canDuoi).width, ctx.measureText(chu.canTren).width)
  ctx.font = `bold ${fs}px ${c.font}`
  const r2 = ctx.measureText(chu.sauDauTichPhan).width
  const rDau = fs * 0.95 + rCan
  const rong = Math.max(r1, r2 + rDau) + fs * 1.4
  const cho = choDatBang(p, b, rong, fs, gon)
  if (!cho) {
    ctx.restore()
    veBangTichPhan(ctx, s, p, b, c, fs * 0.9, true)
    return
  }
  const { cx, cy, cao } = cho
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  ctx.roundRect(cx - rong / 2, cy - cao / 2, rong, cao, fs * 0.45)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.font = `${fs * 0.88}px ${c.font}`
  if (!gon) ctx.fillText(chu.congThuc, cx, cy - cao / 2 + fs * 0.95)
  // Dấu ∫ vẽ bằng nét để cao bằng nhau trên mọi máy.
  const y = gon ? cy : cy + fs * 0.75
  const x = cx - (r2 + rDau) / 2 + fs * 0.35
  const H = fs * 2
  ctx.strokeStyle = c.text
  ctx.lineCap = 'round'
  ctx.lineWidth = Math.max(1.6, fs * 0.13)
  ctx.beginPath()
  ctx.moveTo(x + 0.2 * H, y - 0.42 * H)
  ctx.bezierCurveTo(x + 0.13 * H, y - 0.56 * H, x + 0.05 * H, y - 0.48 * H, x + 0.03 * H, y - 0.3 * H)
  ctx.lineTo(x - 0.03 * H, y + 0.3 * H)
  ctx.bezierCurveTo(x - 0.05 * H, y + 0.48 * H, x - 0.13 * H, y + 0.56 * H, x - 0.2 * H, y + 0.42 * H)
  ctx.stroke()
  ctx.textAlign = 'left'
  ctx.font = `bold ${coCan}px ${c.font}`
  ctx.fillText(chu.canTren, x + 0.27 * H, y - 0.42 * H)
  ctx.fillText(chu.canDuoi, x + 0.12 * H, y + 0.45 * H)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.fillText(chu.sauDauTichPhan, cx + (r2 + rDau) / 2 - r2, y)
  ctx.restore()
}

/**
 * Chỗ đặt bảng sao cho không che mái: trong lòng tường nếu mái đủ cao, không thì trên trời ở chỗ mái thấp nhất.
 * Trả về null khi không đủ chỗ cho cả hai dòng (màn hình nhỏ); khi đó vẽ bảng `gon`, chỉ có dòng tích phân.
 */
function choDatBang(p: Params, b: BoCuc, rong: number, fs: number, gon: boolean): { cx: number; cy: number; cao: number } | null {
  const m = maiCua(p)
  const nua = rong / 2 / b.k
  let x = 4
  for (const thu of [2.8, 3.4, 4.6, 5.2]) if (bienCua(m, thu - nua, thu + nua).max < bienCua(m, x - nua, x + nua).max - 0.05) x = thu
  const maiThap = b.py(bienCua(m, 4 - nua, 4 + nua).min)
  const maiCao = b.py(bienCua(m, x - nua, x + nua).max)
  const cao = fs * (gon ? 2.35 : 4.1)
  const yTrong = b.oy - cao / 2 - (gon ? 1 : fs * 0.35)
  if (gon || maiThap < yTrong - cao / 2 - 3) return { cx: b.px(4), cy: yTrong, cao }
  const yTroi = maiCao - cao / 2 - fs * 0.5
  return yTroi - cao / 2 > 42 ? { cx: b.px(x), cy: yTroi, cao } : null
}

/** Khung đồ thị nguyên hàm: trục hoành thẳng hàng với hình chính, trục tung co lại cho vừa giá trị lớn nhất. */
function khungNguyenHam(ctx: CanvasRenderingContext2D, max: number, w: number, h: number, c: Palette) {
  const b = boCuc(w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.3)
  ctx.fillRect(0, 0, w, h)
  const tren = Math.max(h * 0.2, 58)
  const k = (b.oy - tren) / max
  drawArrow(ctx, 0, b.oy, w - 6, b.oy, c.ink, 2 * c.line)
  return { ...b, ky: k, py: (y: number) => b.oy - y * k }
}

function veCham(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: Palette): void {
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
}

function veDuongCong(ctx: CanvasRenderingContext2D, b: BoCuc, f: (x: number) => number, x1: number, x2: number, mau: string, rong: number, dut: number[]): void {
  ctx.save()
  ctx.strokeStyle = mau
  ctx.lineWidth = rong
  ctx.lineJoin = 'round'
  ctx.setLineDash(dut)
  ctx.beginPath()
  const n = Math.max(1, Math.ceil(((x2 - x1) * b.k) / 4))
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    ctx.lineTo(b.px(x), b.py(f(x)))
  }
  ctx.stroke()
  ctx.restore()
}

/** Hình thứ hai ở bước Quét sơn: phần đã sơn S(x), dốc nhiều ở chỗ tường cao. */
export function drawDoThiS(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const { F } = maiCua(p)
  const S = (x: number) => F(x) - F(s.lo)
  const b = khungNguyenHam(ctx, S(s.hi), w, h, c)
  const chu = nhanTrenHinh(s, p)
  veDuongCong(ctx, b, S, s.lo, s.hi, c.muted, 2 * c.line, [6 * c.line, 6 * c.line])
  if (s.x > s.lo) veDuongCong(ctx, b, S, s.lo, s.x, c.blue, 4 * c.line, [])
  const x = b.px(s.x)
  const y = b.py(s.daSon)
  // Đoạn tiếp tuyến: độ dốc của S chính là độ cao f(x) của tường.
  const dx = b.k * 1.1
  const dy = s.fx * 1.1 * b.ky
  ctx.strokeStyle = c.red
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.moveTo(x - dx, y + dy)
  ctx.lineTo(x + dx, y - dy)
  ctx.stroke()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.setLineDash([4 * c.line, 4 * c.line])
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x, b.oy)
  ctx.stroke()
  ctx.setLineDash([])
  veCham(ctx, x, y, Math.max(7, b.k * 0.14), c)
  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  const rong = ctx.measureText(chu.x).width + fs * 1.1
  const xThe = Math.min(w - rong / 2 - 3, x)
  veSoTruc(ctx, b, w, c, fs, [xThe], rong)
  veThe(ctx, xThe, x, b, h, chu.x, rong, c.yellow, c, fs)
  drawBang(ctx, [chu.S, chu.doDocS], fs * 0.8, Math.max(fs * 3.4, h * 0.16), c, fs)
}

/** Hình thứ hai ở bước Tích phân: đồ thị nguyên hàm F, hiệu F(b) − F(a) là đoạn thẳng đứng bên phải. */
export function drawDoThiF(ctx: CanvasRenderingContext2D, s: TuongState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const { F } = maiCua(p)
  const b = khungNguyenHam(ctx, F(MIEN.max), w, h, c)
  const chu = nhanTrenHinh(s, p)
  veDuongCong(ctx, b, F, MIEN.min, MIEN.max, c.blue, 3.5 * c.line, [])
  const [xa, ya, xb, yb] = [b.px(s.a), b.py(s.Fa), b.px(s.b), b.py(s.Fb)]
  const xHieu = b.px(MIEN.max) + b.k * 0.55
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.setLineDash([4 * c.line, 4 * c.line])
  ctx.beginPath()
  for (const [x, y] of [[xa, ya], [xb, yb]]) {
    ctx.moveTo(x, b.oy)
    ctx.lineTo(x, y)
    ctx.lineTo(xHieu, y)
  }
  ctx.stroke()
  ctx.setLineDash([])
  if (Math.abs(yb - ya) > 6) drawArrow(ctx, xHieu, ya, xHieu, yb, c.red, 4 * c.line)
  const r = Math.max(6, b.k * 0.12)
  veCham(ctx, xa, ya, r, c)
  veCham(ctx, xb, yb, r, c)
  veHaiCan(ctx, s, p, b, w, h, c, fs, true)
  if (Math.abs(yb - ya) > fs * 2.6) {
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, chu.hieu, xHieu - fs * 0.6, (ya + yb) / 2, c, c.red)
  }
  drawBang(ctx, [chu.nguyenHam, chu.Fb, chu.Fa], fs * 0.8, Math.max(fs * 3.4, h * 0.16), c, fs)
}
