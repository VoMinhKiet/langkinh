// View: bút vẽ của phim giới thiệu. Sinh động: tô màu, viền đậm hơn màu tô. Cổ điển: nét phấn trên bảng xanh.
import { TAU, giua } from '../../models/nhipPhim.ts'
import { M } from './bangMau.ts'

/** Phông nét phấn, khai báo ở styles/phong.css. */
/** Công thức và kí hiệu luôn dùng phông thường: viết nối nét thì khó đọc. */
export const PHONG_CONG_THUC = `'Segoe UI',system-ui,sans-serif`
export const PHONG_PHAN = `'Playwrite VN','Segoe Print','Comic Sans MS',cursive`
let lan = 0
document.fonts?.addEventListener('loadingdone', () => lan++)
/** Tăng mỗi khi có phông vừa tải xong: bề rộng và ảnh chữ đã nhớ từ trước đó phải đo lại. */
export const lanPhong = (): number => lan

export type RGB = [number, number, number]
/** Thứ tô được: chuỗi màu, dải màu, hoặc màu phấn đã pha sẵn (`san`). */
export type Nen = string | CanvasGradient | { san: string }
type Duong = string | Path2D

const nhoMau = new Map<string, RGB>()
export const tach = (c: string): RGB => {
  let m = nhoMau.get(c)
  if (!m) {
    m = (c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) ?? [0, 0, 0]).slice(0, 3).map(Number)) as RGB
    if (nhoMau.size > 4000) nhoMau.clear()
    nhoMau.set(c, m)
  }
  return m
}
/** Pha màu a với màu b theo tỉ lệ k. */
export const pha = (a: string, b: string, k: number): string => {
  if (k <= 0) return a
  if (k >= 1) return b
  const x = tach(a), y = tach(b)
  return `rgb(${Math.round(giua(x[0], y[0], k))},${Math.round(giua(x[1], y[1], k))},${Math.round(giua(x[2], y[2], k))})`
}
/** Màu c với độ đục a. */
export const mo = (c: string, a: number): string => { const m = tach(c); return `rgba(${m[0]},${m[1]},${m[2]},${+a.toFixed(3)})` }

const nhoDuong = new Map<string, Path2D>()
const duong = (d: Duong): Path2D => {
  if (typeof d !== 'string') return d
  let p = nhoDuong.get(d)
  if (!p) nhoDuong.set(d, (p = new Path2D(d)))
  return p
}

export class But {
  readonly ctx: CanvasRenderingContext2D
  readonly phan: boolean
  /** Màu nét chính: mực hoặc phấn trắng. */
  readonly muc: string
  /** Cổ điển: 0 = chỉ phấn trắng, 1 = đủ màu phấn. */
  mauHoa = 1
  /** Cổ điển: tô đặc thêm (0..1) cho hình nhỏ dễ đọc. */
  dam = 0
  /** Sinh động: 0..1 ngả sang màu đêm, cho vật không nằm dưới lớp tối. */
  toi = 0

  constructor(ctx: CanvasRenderingContext2D, phan: boolean) {
    this.ctx = ctx
    this.phan = phan
    this.muc = phan ? M.vang29 : M.cham8
  }
  /** Màu tô. */
  to(c: string): string {
    if (!this.phan) return this.toi ? pha(c, pha(c, M.cham11, 0.6), this.toi) : c
    return pha(M.luc3, this.net(c), this.dam + (0.22 + 0.2 * this.mauHoa) * (1 - this.dam))
  }
  /** Màu của nét hoặc của vật phát sáng. */
  net(c: string): string {
    if (!this.phan) return c
    return pha(M.xam8, pha(c, M.xam13, 0.38), Math.round(this.mauHoa * 12) / 12)
  }
  dai(x0: number, y0: number, x1: number, y1: number, ...mau: string[]): Nen {
    if (this.phan) return { san: this.to(mau[mau.length >> 1]) }
    const g = this.ctx.createLinearGradient(x0, y0, x1, y1)
    mau.forEach((c, i) => g.addColorStop(i / (mau.length - 1), c))
    return g
  }
  tam(x: number, y: number, r: number, ...mau: string[]): Nen {
    if (this.phan) return { san: this.to(mau[mau.length >> 1]) }
    const g = this.ctx.createRadialGradient(x, y, 0, x, y, r)
    mau.forEach((c, i) => g.addColorStop(i / (mau.length - 1), c))
    return g
  }
  /** Hình có tô và viền. `goc` là màu gốc để suy ra màu viền khi `nen` là dải màu; `vien` = 0 thì không viền. */
  h(d: Duong, nen: Nen | null, day = 4, goc: string = typeof nen === 'string' ? nen : this.muc): void {
    const { ctx } = this, p = duong(d)
    if (nen) this.t(p, nen)
    if (day) {
      ctx.lineWidth = day
      ctx.strokeStyle = this.phan ? pha(M.luc3, pha(M.vang29, this.net(goc), 0.25), 0.9) : pha(goc, M.cham8, 0.62)
      ctx.stroke(p)
    }
  }
  /** Chỉ nét. */
  n(d: Duong, mau: string, day: number): void { this.ctx.lineWidth = day; this.ctx.strokeStyle = this.phan ? this.net(mau) : this.to(mau); this.ctx.stroke(duong(d)) }
  /** Chỉ tô, không viền. */
  t(d: Duong, mau: Nen): void { this.ctx.fillStyle = typeof mau === 'string' ? this.to(mau) : 'san' in mau ? mau.san : mau; this.ctx.fill(duong(d)) }
  e(x: number, y: number, rx: number, ry = rx, xoay = 0): Path2D { const p = new Path2D(); p.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), xoay, 0, TAU); return p }
  r(x: number, y: number, w: number, h: number, r = 0): Path2D { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p }
  chu(s: string, x: number, y: number, co: number, mau: string, { font = this.phan ? PHONG_PHAN : `'Segoe UI',system-ui,sans-serif`, dam = 800, can = 'center' as CanvasTextAlign, vien = 0, mauVien = this.muc }: { font?: string; dam?: number; can?: CanvasTextAlign; vien?: number; mauVien?: string } = {}): void {
    const { ctx } = this
    ctx.font = `${dam} ${co}px ${font}`
    ctx.textAlign = can
    if (vien) { ctx.lineWidth = vien; ctx.strokeStyle = mauVien; ctx.strokeText(s, x, y) }
    ctx.fillStyle = mau
    ctx.fillText(s, x, y)
  }
  /** Quầng sáng tròn. */
  quang(x: number, y: number, r: number, mau: string, a: number): void {
    if (a <= 0 || r <= 0) return
    const { ctx } = this, g = ctx.createRadialGradient(x, y, 0, x, y, r), m = this.net(mau)
    g.addColorStop(0, mo(m, a)); g.addColorStop(0.35, mo(m, a * 0.45)); g.addColorStop(1, mo(m, 0))
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  /** Vẽ trong một lần save/restore. */
  trong(f: (ctx: CanvasRenderingContext2D) => void): void { this.ctx.save(); f(this.ctx); this.ctx.restore() }
}
