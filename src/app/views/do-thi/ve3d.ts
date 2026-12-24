// Vẽ hình không gian bằng Canvas 2D: chiếu các ô của mặt xuống màn hình, xếp từ xa tới gần rồi tô.
import type { Diem3, DoThiKhoi } from '../../models/do-thi/kieu.ts'
import type { Doan, OMat } from '../../models/do-thi/luoiO.ts'
import { buocDep, so, td3 } from '../../models/do-thi/so.ts'
import type { NhinKhoi } from '../../viewmodels/do-thi/khungNhin.ts'
import { chamTron, chuVien, phongChu, type MauVe, type Rgb } from './mauVe.ts'

/** Điểm ảnh x, y và độ gần người xem. */
type Chieu = readonly [number, number, number]
type Viec = { g: number } & ({ loai: 'o'; p: Chieu[]; o: OMat; q: number } | { loai: 'net'; a: Chieu; b: Chieu; mau: string; day: number } | { loai: 'mui'; b: Chieu; gx: number; gy: number; mau: string; co: number })

export interface Ve3d {
  rong: number
  cao: number
  /** Hình nhỏ trong kho phương trình: bỏ lưới, số và nhãn. */
  nho?: boolean
  ds: readonly { t: DoThiKhoi; o: readonly OMat[]; q: number }[]
  chung?: readonly Doan[]
  duongCat?: readonly Doan[]
  diem?: readonly Diem3[]
  /** Mặt phẳng cắt vuông góc với trục thứ `tr` tại `h`. */
  cat?: { tr: number; h: number } | null
}

const TRUC = ['x', 'y', 'z'] as const
const pha = (a: Rgb, b: Rgb, t: number): string => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')
const giua = (a: Diem3, b: Diem3, s: number): Diem3 => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]
/** Điểm có tọa độ thứ `tr` là c, hai tọa độ kế tiếp là a và b. */
const dat = (tr: number, c: number, a: number, b: number): Diem3 => {
  const q: [number, number, number] = [0, 0, 0]
  q[tr] = c
  q[(tr + 1) % 3] = a
  q[(tr + 2) % 3] = b
  return q
}

export function ve3d(ctx: CanvasRenderingContext2D, v: NhinKhoi, M: MauVe, o: Ve3d): void {
  const { rong: W, cao: H, nho } = o
  const { R } = v
  ctx.fillStyle = M.nen
  ctx.fillRect(0, 0, W, H)
  const [cx, sx, cn, sn] = [Math.cos(v.xoay), Math.sin(v.xoay), Math.cos(v.ngang), Math.sin(v.ngang)]
  const co = Math.min(W * (W < 500 ? 0.27 : 0.31), H * 0.285) / R
  const xa = 6.5 * R
  // Hệ trục thuận: x về phía người xem, y sang phải, z lên trên.
  const chieu = (q: Diem3): Chieu => {
    const a = q[1] * cx - q[0] * sx
    const b = q[0] * cx + q[1] * sx
    const gan = b * cn + q[2] * sn
    const k = (co * xa) / (xa - gan)
    return [W / 2 + a * k, H * 0.475 - (q[2] * cn - b * sn) * k, gan]
  }
  const ke = (a: Diem3, b: Diem3) => {
    const [p, q] = [chieu(a), chieu(b)]
    ctx.moveTo(p[0], p[1])
    ctx.lineTo(q[0], q[1])
  }

  if (!nho) {
    const chinh = buocDep(R / 2.6)
    const moc: number[] = []
    for (let i = Math.ceil(-R / chinh - 1e-9); i * chinh <= R + 1e-9; i++) moc.push(i * chinh)
    // Ba vách phía sau có lưới, luôn nằm sau hình nên không cắt vào đồ thị.
    const sau = [cx * cn, sx * cn, sn].map((c) => (c > 0 ? -R : R))
    for (let tr = 0; tr < 3; tr++) {
      const o2 = (s: number) => {
        ke(dat(tr, sau[tr], s, -R), dat(tr, sau[tr], s, R))
        ke(dat(tr, sau[tr], -R, s), dat(tr, sau[tr], R, s))
      }
      ctx.lineWidth = 1
      ctx.strokeStyle = M.luoiPhu
      ctx.beginPath()
      for (let i = Math.ceil((-2 * R) / chinh); (i * chinh) / 2 <= R; i++) if (i % 2) o2((i * chinh) / 2)
      ctx.stroke()
      ctx.strokeStyle = M.luoi
      ctx.beginPath()
      for (const s of [...moc, -R, R]) o2(s)
      ctx.stroke()
    }
    // Số ghi ở cạnh ngoài của khối: x và y ở mép sàn phía trước, z ở cạnh đứng ngoài cùng.
    const [xg, yg, san] = [-sau[0], -sau[1], sau[2]]
    ctx.font = phongChu(13)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const ghi = (q: Diem3, trongLong: Diem3, s: number) => {
      const [p, g] = [chieu(q), chieu(trongLong)]
      const [dx, dy] = [p[0] - g[0], p[1] - g[1]]
      const L = Math.hypot(dx, dy) || 1
      chuVien(ctx, so(s), p[0] + (dx / L) * 17, p[1] + (dy / L) * 15, M.so, M.nen)
    }
    const thua = W < 500 ? moc.filter((_, i) => i % 2 === (moc.length >> 1) % 2) : moc
    const [g1, g2] = [[xg, sau[1]], [sau[0], yg]] as const
    const goc = chieu([...g1, 0])[0] < chieu([...g2, 0])[0] ? g1 : g2
    for (const s of thua) {
      ghi([s, yg, san], [s, 0, san], s)
      ghi([xg, s, san], [0, s, san], s)
      if (Math.abs(s - san) > 1e-9) ghi([...goc, s], [0, 0, s], s)
    }
  }

  /* Mọi thứ còn lại xếp chung theo độ xa */
  const viec: Viec[] = []
  for (const h of o.ds)
    for (const c of h.o) {
      const p = c.dinh.map((x) => chieu(x.q))
      viec.push({ loai: 'o', g: p.reduce((s, x) => s + x[2], 0) / p.length, p, o: c, q: h.q })
    }
  /** Đường dài chia khúc, để đoạn nào khuất sau mặt thì bị che. `len`: đẩy về phía trước một chút. */
  const net = (a: Diem3, b: Diem3, n: number, mau: string, day: number, len = 0) => {
    let truoc = chieu(a)
    for (let i = 1; i <= n; i++) {
      const p = chieu(giua(a, b, i / n))
      viec.push({ loai: 'net', g: (truoc[2] + p[2]) / 2 + len, a: truoc, b: p, mau, day })
      truoc = p
    }
  }
  const mui = (dau: Diem3, cuoi: Diem3, mau: string, coMui: number) => {
    const [a, b] = [chieu(dau), chieu(cuoi)]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L > 4) viec.push({ loai: 'mui', g: b[2] + 0.01, b, gx: (b[0] - a[0]) / L, gy: (b[1] - a[1]) / L, mau, co: coMui })
  }
  const nhan: { s: string; p: Chieu; vecto: boolean }[] = []
  TRUC.forEach((ten, i) => {
    const [a, b] = [dat(i, -R, 0, 0), dat(i, R * (nho ? 0.95 : 1.16), 0, 0)]
    net(a, b, nho ? 8 : 40, M.truc, nho ? 1 : 2)
    if (nho) return
    mui(a, b, M.truc, 9)
    nhan.push({ s: ten, p: chieu(dat(i, R * 1.24, 0, 0)), vecto: false })
  })
  for (const { t, q } of o.ds) {
    if (t.duong) {
      const { M: goc, u } = t.duong
      const tai = (s: number): Diem3 => [goc[0] + u[0] * s, goc[1] + u[1] * s, goc[2] + u[2] * s]
      let [s0, s1] = [-Infinity, Infinity]
      for (let i = 0; i < 3; i++) {
        if (!u[i]) {
          if (Math.abs(goc[i]) > R) s1 = -Infinity
          continue
        }
        const [a, b] = [(-R - goc[i]) / u[i], (R - goc[i]) / u[i]]
        s0 = Math.max(s0, Math.min(a, b))
        s1 = Math.min(s1, Math.max(a, b))
      }
      if (s0 < s1) net(tai(s0), tai(s1), 40, M.duong[q], nho ? 2.6 : 4)
    }
    if (nho) continue
    for (const { goc, huong, ten } of t.vecto ?? []) {
      const L = Math.hypot(...huong)
      const k = t.duong ? 1 : Math.max(1, (R * 0.32) / L)
      const them = (s: number): Diem3 => [goc[0] + huong[0] * s, goc[1] + huong[1] * s, goc[2] + huong[2] * s]
      net(goc, them(k), 10, M.nhan, 3.5, 0.02 * R)
      mui(goc, them(k), M.nhan, 11)
      nhan.push({ s: ten, p: chieu(them(k + (R * 0.09) / L)), vecto: true })
    }
  }
  for (const [ds, mau] of [[o.chung ?? [], M.chu], [o.duongCat ?? [], M.nhan]] as const) for (const [a, b] of ds) net(a, b, 1, mau, 4, R * 0.03)
  if (o.cat) {
    const { tr, h } = o.cat
    const goc = [[-R, -R], [R, -R], [R, R], [-R, R]].map(([a, b]) => dat(tr, h, a, b))
    goc.forEach((a, i) => net(a, goc[(i + 1) % 4], 16, M.nhan, 1.6))
  }

  viec.sort((a, b) => a.g - b.g)
  const day = nho ? 1 : W < 500 ? 1.4 : 1.8
  ctx.lineCap = 'round'
  for (const c of viec) {
    ctx.beginPath()
    if (c.loai === 'o') {
      const { dinh, n, z } = c.o
      const m = M.mat[c.q]
      const cao = Math.max(0, Math.min(1, (z + R) / (2 * R)))
      const sang = Math.abs(n[0] * 0.35 - n[1] * 0.25 + n[2] * 0.9)
      const mau = m.day.map((x, i) => x + (m.dinh[i] - x) * cao) as unknown as Rgb
      c.p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])))
      ctx.closePath()
      ctx.fillStyle = `rgba(${pha(mau, mau, 0)},${(0.3 + 0.3 * sang).toFixed(3)})`
      ctx.fill()
      ctx.beginPath()
      dinh.forEach((d, i) => {
        if (!d.net) return
        const [a, b] = [c.p[i], c.p[(i + 1) % dinh.length]]
        ctx.moveTo(a[0], a[1])
        ctx.lineTo(b[0], b[1])
      })
      ctx.strokeStyle = `rgb(${pha(mau, M.sang, 0.22)})`
      ctx.lineWidth = day
      ctx.stroke()
    } else if (c.loai === 'net') {
      ctx.strokeStyle = c.mau
      ctx.lineWidth = c.day
      ctx.moveTo(c.a[0], c.a[1])
      ctx.lineTo(c.b[0], c.b[1])
      ctx.stroke()
    } else {
      const { b, gx, gy, co: w } = c
      ctx.fillStyle = c.mau
      ctx.moveTo(b[0] + gx * w * 0.6, b[1] + gy * w * 0.6)
      ctx.lineTo(b[0] - gx * w - gy * w * 0.55, b[1] - gy * w + gx * w * 0.55)
      ctx.lineTo(b[0] - gx * w + gy * w * 0.55, b[1] - gy * w - gx * w * 0.55)
      ctx.fill()
    }
  }
  if (nho) return

  /* Nhãn trục, vectơ và các điểm */
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = phongChu(17)
  for (const { s, p: [x, y], vecto } of nhan) {
    chuVien(ctx, s, x, y, vecto ? M.nhan : M.truc, M.nen)
    if (!vecto) continue
    ctx.strokeStyle = M.nhan
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(x - 6, y - 11)
    ctx.lineTo(x + 7, y - 11)
    ctx.lineTo(x + 3, y - 14)
    ctx.moveTo(x + 7, y - 11)
    ctx.lineTo(x + 3, y - 8)
    ctx.stroke()
  }
  ctx.textAlign = 'left'
  ctx.font = phongChu(14)
  const cac = [...o.ds.flatMap(({ t }) => (t.diem ?? []).map((d) => ({ ...d, duoi: !!t.duong }))), ...(o.diem ?? []).map((q) => ({ q, ten: '', duoi: false }))]
  for (const { q, ten, duoi } of cac) {
    if (q.some((c) => Math.abs(c) > R)) continue
    const p = chieu(q)
    chamTron(ctx, p[0], p[1], 5.5, M.nhan)
    ctx.strokeStyle = M.nen
    ctx.lineWidth = 2
    ctx.stroke()
    chuVien(ctx, ten + td3(q), p[0] + 11, p[1] + (duoi ? 19 : -12), M.chu, M.nen)
  }
}
