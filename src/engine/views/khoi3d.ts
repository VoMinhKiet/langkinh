// Vẽ khối 3D bằng Canvas 2D thuần: chiếu phối cảnh, xếp trước sau theo chiều sâu, tô sáng tối từng mặt. Không dùng thư viện.
// Trục x sang phải, y lên trên, z về phía người xem. Chỉ có hình học và màu.
import type { Palette, View } from '../models/types.ts'
import { mauRgb, phaMau } from './drawing.ts'

type Ctx = CanvasRenderingContext2D
type D2 = readonly [number, number]

export interface May {
  sy: number
  cy: number
  sp: number
  cp: number
  /** Khoảng cách từ mắt tới gốc: càng nhỏ phối cảnh càng rõ. */
  xa: number
  zoom: number
  ox: number
  oy: number
}
export interface Hop {
  x1: number
  x2: number
  y1: number
  y2: number
  z1: number
  z2: number
}

export const DO = Math.PI / 180

/** Đặt máy nhìn sao cho hộp `hop` nằm vừa khung `k`. Góc tính bằng độ. */
export function datMay(yaw: number, pitch: number, k: { x: number; y: number; w: number; h: number }, hop: Hop, xa = 16): May {
  const m: May = { sy: Math.sin(yaw * DO), cy: Math.cos(yaw * DO), sp: Math.sin(pitch * DO), cp: Math.cos(pitch * DO), xa, zoom: 1, ox: 0, oy: 0 }
  let [a1, a2, b1, b2] = [Infinity, -Infinity, Infinity, -Infinity]
  for (const x of [hop.x1, hop.x2]) for (const y of [hop.y1, hop.y2]) for (const z of [hop.z1, hop.z2]) {
    const [px, py] = chieu(m, x, y, z)
    a1 = Math.min(a1, px)
    a2 = Math.max(a2, px)
    b1 = Math.min(b1, py)
    b2 = Math.max(b2, py)
  }
  m.zoom = Math.max(0.01, Math.min(k.w / (a2 - a1), k.h / (b2 - b1)))
  m.ox = k.x + k.w / 2 - ((a1 + a2) / 2) * m.zoom
  m.oy = k.y + k.h / 2 - ((b1 + b2) / 2) * m.zoom
  return m
}
/** Chiếu một điểm lên màn hình. Số thứ ba là chiều sâu: càng lớn càng gần người xem. */
export function chieu(m: May, x: number, y: number, z: number): [number, number, number] {
  const x1 = x * m.cy + z * m.sy
  const z1 = z * m.cy - x * m.sy
  const y2 = y * m.cp - z1 * m.sp
  const z2 = y * m.sp + z1 * m.cp
  const f = (m.xa / Math.max(0.5, m.xa - z2)) * m.zoom
  return [m.ox + x1 * f, m.oy - y2 * f, z2]
}

/** Màu tối nhất và sáng nhất của giao diện đang dùng (ở phông tối thì `ink` là màu sáng). */
const nhoDau = new Map<string, { toi: string; sang: string }>()
function haiDau(ctx: Ctx, c: Palette): { toi: string; sang: string } {
  const khoa = c.ink + c.surface
  let kq = nhoDau.get(khoa)
  if (!kq) {
    const doSang = (m: string) => mauRgb(ctx, m).reduce((a, b) => a + b, 0)
    nhoDau.set(khoa, (kq = doSang(c.ink) < doSang(c.surface) ? { toi: c.ink, sang: c.surface } : { toi: c.surface, sang: c.ink }))
  }
  return kq
}
export const mauToi = (ctx: Ctx, c: Palette): string => haiDau(ctx, c).toi
export const mauSang = (ctx: Ctx, c: Palette): string => haiDau(ctx, c).sang

export interface Khoi3D {
  /** Tâm đáy. */
  x: number
  y: number
  z: number
  w: number
  h: number
  d: number
  mau: string
  /** Độ đậm 0–1. */
  mo?: number
  /** Khối kính: nhìn xuyên được. */
  kinh?: boolean
  /** Viền phát sáng màu này quanh khối. */
  sang?: string
  /** Vẽ lên mặt trước, mặt trên: toạ độ của mặt, 100 đơn vị cho một ô, gốc ở góc trên bên trái. */
  truoc?: (ctx: Ctx, w: number, h: number) => void
  tren?: (ctx: Ctx, w: number, d: number) => void
  phai?: (ctx: Ctx, d: number, h: number) => void
  trai?: (ctx: Ctx, d: number, h: number) => void
}

const dienTich = (p: readonly D2[]) => {
  let s = 0
  for (let i = 0; i < p.length; i++) {
    const [a, b] = [p[i], p[(i + 1) % p.length]]
    s += a[0] * b[1] - b[0] * a[1]
  }
  return s
}
/** Đường bao lồi của các điểm. */
function bao(diem: readonly D2[]): D2[] {
  const p = [...diem].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const nua = (ds: readonly D2[]) => {
    const kq: D2[] = []
    for (const q of ds) {
      while (kq.length > 1) {
        const [a, b] = [kq[kq.length - 2], kq[kq.length - 1]]
        if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break
        kq.pop()
      }
      kq.push(q)
    }
    return kq.slice(0, -1)
  }
  return [...nua(p), ...nua(p.reverse())]
}
/** Đường khép kín, góc bo `r`. */
export function duongBo(ctx: Ctx, p: readonly D2[], r = 0): void {
  ctx.beginPath()
  if (r < 0.5) p.forEach(([x, y]) => ctx.lineTo(x, y))
  else {
    const n = p.length
    ctx.moveTo((p[0][0] + p[n - 1][0]) / 2, (p[0][1] + p[n - 1][1]) / 2)
    for (let i = 0; i < n; i++) {
      const [a, b, t] = [p[i], p[(i + 1) % n], p[(i + n - 1) % n]]
      const [x1, y1, x2, y2] = [b[0] - a[0], b[1] - a[1], t[0] - a[0], t[1] - a[1]]
      const [d1, d2] = [Math.hypot(x1, y1), Math.hypot(x2, y2)]
      // Góc nhọn thì chỗ tiếp xúc lùi xa đỉnh; mặt nhìn gần nghiêng hết cỡ sẽ mọc gai nếu không giảm bán kính theo góc.
      const cos = d1 * d2 > 0 ? (x1 * x2 + y1 * y2) / (d1 * d2) : 1
      const nho = Math.min(d1, d2) * 0.4 * Math.min(1, Math.sqrt(Math.max(0, (1 - cos) / (1 + cos + 1e-9))))
      ctx.arcTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.min(r, nho))
    }
  }
  ctx.closePath()
}
/** Đặt hệ toạ độ lên một mặt phẳng: góc trên trái `a`, góc trên phải `b`, góc dưới trái `d`, mặt rộng `w` cao `h` đơn vị. */
function trenMat(ctx: Ctx, a: D2, b: D2, d: D2, w: number, h: number, ve: (ctx: Ctx, w: number, h: number) => void): void {
  const [W, H] = [w * 100, h * 100]
  ctx.save()
  ctx.transform((b[0] - a[0]) / W, (b[1] - a[1]) / W, (d[0] - a[0]) / H, (d[1] - a[1]) / H, a[0], a[1])
  ve(ctx, W, H)
  ctx.restore()
}

/** Tám góc của khối: bit 0 là phải, bit 1 là trên, bit 2 là trước. */
const tamGoc = (m: May, k: Khoi3D) => Array.from({ length: 8 }, (_, i) => chieu(m, k.x + (i & 1 ? 0.5 : -0.5) * k.w, k.y + (i & 2 ? k.h : 0), k.z + (i & 4 ? 0.5 : -0.5) * k.d) as unknown as D2)
/** Bốn góc mỗi mặt, bắt đầu từ góc trên trái khi nhìn thẳng vào mặt đó, theo chiều kim đồng hồ. */
const MAT = { truoc: [6, 7, 5, 4], sau: [3, 2, 0, 1], phai: [7, 3, 1, 5], trai: [2, 6, 4, 0], tren: [2, 3, 7, 6], day: [4, 5, 1, 0] } as const

export function veKhoi(ctx: Ctx, m: May, k: Khoi3D, view: View): void {
  const { palette: c, coDien } = view
  const mo = k.mo ?? 1
  if (mo <= 0.02 || k.w <= 0 || k.h <= 0 || k.d <= 0) return
  const g = tamGoc(m, k)
  const mat = (ten: keyof typeof MAT) => MAT[ten].map((i) => g[i])
  const thay = (['day', 'sau', 'trai', 'phai', 'tren', 'truoc'] as const).filter((t) => dienTich(mat(t)) > 0.5)
  const { toi, sang } = haiDau(ctx, c)
  const net = c.line
  ctx.save()
  ctx.globalAlpha *= mo
  ctx.lineJoin = 'round'
  if (k.sang) {
    // Viền sáng: vài nét rộng mờ dần, nhẹ máy hơn đổ bóng mờ.
    const b = bao(g)
    ctx.strokeStyle = k.sang
    for (const [r, a] of [[16, 0.16], [10, 0.28], [5, 0.95]] as const) {
      ctx.globalAlpha = mo * a
      ctx.lineWidth = r * net
      duongBo(ctx, b, 4)
      ctx.stroke()
    }
    ctx.globalAlpha = mo
  }
  const nua = coDien ? phaMau(ctx, c.surface, k.mau, 0.3) : k.mau
  if (k.kinh) ctx.globalAlpha *= 0.3
  // Lót cả khối bằng màu sáng của cạnh: các mặt bo góc nằm trên để lộ viền sáng như cạnh vát.
  duongBo(ctx, bao(g), Math.min(5, m.zoom * 0.05))
  ctx.fillStyle = coDien ? nua : phaMau(ctx, k.mau, sang, 0.42)
  ctx.fill()
  const bo = coDien ? 0 : Math.min(9, m.zoom * 0.07)
  for (const t of thay) {
    const p = mat(t)
    duongBo(ctx, p, bo)
    if (coDien) ctx.fillStyle = phaMau(ctx, nua, t === 'tren' ? c.surface : k.mau, t === 'tren' ? 0.6 : t === 'truoc' ? 0 : 0.32)
    else if (t === 'truoc') {
      const gr = ctx.createLinearGradient(p[0][0], p[0][1], p[3][0], p[3][1])
      gr.addColorStop(0, phaMau(ctx, k.mau, sang, 0.16))
      gr.addColorStop(1, phaMau(ctx, k.mau, toi, 0.12))
      ctx.fillStyle = gr
    } else ctx.fillStyle = t === 'tren' ? phaMau(ctx, k.mau, sang, 0.38) : phaMau(ctx, k.mau, toi, 0.36)
    ctx.fill()
  }
  if (coDien || k.kinh) {
    ctx.globalAlpha = mo
    ctx.strokeStyle = k.kinh ? phaMau(ctx, k.mau, c.ink, 0.3) : c.ink
    ctx.lineWidth = (k.kinh ? 1.6 : 1.8) * net
    for (const t of thay) {
      duongBo(ctx, mat(t))
      ctx.stroke()
    }
  }
  ctx.globalAlpha = mo
  for (const t of ['tren', 'trai', 'phai', 'truoc'] as const) {
    const ve = k[t]
    if (!ve || !thay.includes(t)) continue
    const p = mat(t)
    trenMat(ctx, p[0], p[1], p[3], t === 'truoc' || t === 'tren' ? k.w : k.d, t === 'tren' ? k.d : k.h, ve)
  }
  ctx.restore()
}

export interface Tru3D {
  x: number
  y: number
  z: number
  r: number
  h: number
  mau: string
  mo?: number
  sang?: string
}
const CUNG = 36
/** Hình trụ đứng (đĩa, ổ dữ liệu). */
export function veTru(ctx: Ctx, m: May, k: Tru3D, view: View): void {
  const { palette: c, coDien } = view
  if ((k.mo ?? 1) <= 0.02) return
  const vong = (y: number) => Array.from({ length: CUNG }, (_, i) => chieu(m, k.x + Math.cos((i / CUNG) * Math.PI * 2) * k.r, y, k.z + Math.sin((i / CUNG) * Math.PI * 2) * k.r) as unknown as D2)
  const [duoi, tren] = [vong(k.y), vong(k.y + k.h)]
  const b = bao([...duoi, ...tren])
  const [x1, x2] = [Math.min(...b.map((p) => p[0])), Math.max(...b.map((p) => p[0]))]
  const { toi, sang } = haiDau(ctx, c)
  ctx.save()
  ctx.globalAlpha *= k.mo ?? 1
  if (k.sang) {
    ctx.strokeStyle = k.sang
    ctx.lineWidth = 6 * c.line
    duongBo(ctx, b)
    ctx.stroke()
  }
  duongBo(ctx, b)
  if (coDien) ctx.fillStyle = phaMau(ctx, c.surface, k.mau, 0.42)
  else {
    const g = ctx.createLinearGradient(x1, 0, x2, 0)
    ;[[0, toi, 0.12], [0.22, sang, 0.4], [0.5, sang, 0.02], [1, toi, 0.4]].forEach(([p, mau, t]) => g.addColorStop(Number(p), phaMau(ctx, k.mau, String(mau), Number(t))))
    ctx.fillStyle = g
  }
  ctx.fill()
  if (coDien) {
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
  }
  duongBo(ctx, tren)
  ctx.fillStyle = coDien ? phaMau(ctx, c.surface, k.mau, 0.2) : phaMau(ctx, k.mau, sang, 0.42)
  ctx.fill()
  if (coDien) ctx.stroke()
  ctx.restore()
}

/** Bóng mềm trên mặt sàn cao `y`, dưới một vật rộng `w`, sâu `d`. */
export function veBong(ctx: Ctx, m: May, x: number, y: number, z: number, w: number, d: number, c: Palette, dam = 0.2): void {
  ctx.save()
  ctx.fillStyle = mauToi(ctx, c)
  for (const [n, a] of [[0.34, 0.3], [0.2, 0.35], [0.08, 0.5]] as const) {
    ctx.globalAlpha = dam * a
    duongBo(ctx, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => chieu(m, x + (w / 2 + n) * i + 0.06, y, z + (d / 2 + n) * j) as unknown as D2), m.zoom * 0.25)
    ctx.fill()
  }
  ctx.restore()
}

/** Xếp các vật theo chiều sâu (xa vẽ trước) rồi vẽ. */
export function veTheoSau(m: May, vat: readonly { x: number; y: number; z: number; ve: () => void }[]): void {
  vat.map((v) => [chieu(m, v.x, v.y, v.z)[2], v] as const).sort((a, b) => a[0] - b[0]).forEach(([, v]) => v.ve())
}
