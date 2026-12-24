// Khối lăng kính tam giác 3D trên bong bóng công cụ: chùm sáng trắng đi vào, tách thành dải cầu vồng.
// Chỉ là hình trang trí. Đỉnh nằm trong không gian rồi chiếu xuống, mặt quay về phía người xem vẽ sau nên che mặt khuất.
import { readThemeColor } from '../../../engine/viewmodels/readThemeColor.ts'

type D3 = readonly [number, number, number]
type D2 = readonly [number, number]

export interface MauLangKinh {
  /** Vẽ kiểu nét phấn của giao diện Cổ điển. */
  phan: boolean
  vien: string
  sang: string
  /** Màu thủy tinh: chỗ sáng, chỗ giữa, chỗ tối. */
  kinh: readonly [string, string, string]
  /** Sáu màu của dải cầu vồng, đỏ ở trên. */
  tia: readonly string[]
}
/** Đọc màu từ các biến --lk-* trong styles/bongbong.css. */
export function docMauLangKinh(el: Element): MauLangKinh {
  const m = (ten: string) => readThemeColor(ten, el)
  return {
    phan: document.documentElement.dataset.theme === 'codien',
    vien: m('lk-vien'), sang: m('lk-sang'), kinh: [m('lk-kinh-1'), m('lk-kinh-2'), m('lk-kinh-3')],
    tia: ['c-red', 'mon-sinhhoc', 'c-yellow', 'c-green', 'c-blue', 'c-purple'].map(m),
  }
}
/** Màu #rrggbb thêm độ trong. */
const mo = (hex: string, a: number): string => hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0')

const NUA_DAY = 0.62
const TAM_GIAC: readonly D2[] = [90, 210, 330].map((g) => [Math.cos((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)] as const)
const DINH: readonly D3[] = [NUA_DAY, -NUA_DAY].flatMap((z) => TAM_GIAC.map(([x, y]): D3 => [x, y, z]))
const MAT: readonly (readonly number[])[] = [[0, 1, 2], [5, 4, 3], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]]
const NGHIENG = 0.3
const MAT_NHIN = 6 // mắt cách tâm khối bao xa, tính theo bán kính

/** Vẽ khối vào ô vuông cạnh S, `goc` là góc xoay quanh trục đứng. */
export function veLangKinh(ctx: CanvasRenderingContext2D, S: number, goc: number, M: MauLangKinh): void {
  ctx.clearRect(0, 0, S, S)
  ctx.lineJoin = ctx.lineCap = 'round'
  const R = S * 0.3
  const [c, s, cn, sn] = [Math.cos(goc), Math.sin(goc), Math.cos(NGHIENG), Math.sin(NGHIENG)]
  const k3 = DINH.map(([x, y, z]): D3 => {
    const sau = z * c - x * s
    return [x * c + z * s, y * cn - sau * sn, y * sn + sau * cn]
  })
  const q = k3.map(([x, y, z]): D2 => {
    const k = (R * MAT_NHIN) / (MAT_NHIN - z)
    return [S * 0.5 + x * k, S * 0.565 - y * k]
  })
  const mat = MAT.map((m, so) => {
    const [a, b, d] = [k3[m[0]], k3[m[1]], k3[m[2]]]
    const [ux, uy, uz, vx, vy, vz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2], d[0] - a[0], d[1] - a[1], d[2] - a[2]]
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]
    const dai = Math.hypot(n[0], n[1], n[2])
    return {
      m, so,
      truoc: n[2] * (MAT_NHIN - a[2]) - n[0] * a[0] - n[1] * a[1] > 0,
      sang: Math.max(0, (n[0] * -0.45 + n[1] * 0.62 + n[2] * 0.64) / dai),
    }
  })
  const di = (m: readonly number[]) => {
    ctx.beginPath()
    for (const i of m) ctx.lineTo(q[i][0], q[i][1])
    ctx.closePath()
  }
  const giua = (i: number, j: number, t: number): D2 => [q[i][0] + (q[j][0] - q[i][0]) * t, q[i][1] + (q[j][1] - q[i][1]) * t]
  const [vx, vy] = giua(0, 1, 0.55)
  const [rx, ry] = giua(0, 2, 0.5)

  /* Dải cầu vồng ra bên phải và chùm sáng trắng vào bên trái, nằm sau khối */
  M.tia.forEach((mau, i) => {
    const g = -0.2 + i * 0.125
    const L = S * 0.62
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.moveTo(rx - 2, ry + (i - 3) * S * 0.009)
    ctx.lineTo(rx + L * Math.cos(g), ry + L * Math.sin(g))
    ctx.lineTo(rx + L * Math.cos(g + 0.135), ry + L * Math.sin(g + 0.135))
    ctx.lineTo(rx - 2, ry + (i - 2) * S * 0.009)
    ctx.fill()
  })
  for (const [day, a] of [[0.07, 0.25], [0.03, 1]]) {
    ctx.strokeStyle = mo(M.sang, a)
    ctx.lineWidth = S * day
    ctx.beginPath()
    ctx.moveTo(-S * 0.05, vy + S * 0.17)
    ctx.lineTo(vx, vy)
    ctx.stroke()
  }

  if (M.phan) {
    for (const { m, truoc } of mat)
      if (truoc) {
        di(m)
        ctx.fillStyle = mo(M.sang, 0.13)
        ctx.fill()
      }
    for (const thay of [false, true])
      for (const { m, truoc } of mat) {
        if (truoc !== thay) continue
        di(m)
        ctx.strokeStyle = mo(M.vien, thay ? 1 : 0.35)
        ctx.lineWidth = S * (thay ? 0.026 : 0.014)
        ctx.setLineDash(thay ? [] : [S * 0.03, S * 0.03])
        ctx.stroke()
      }
    ctx.setLineDash([])
    return
  }

  /* Mặt khuất: tô thủy tinh đặc, cạnh khuất thấy lờ mờ */
  const nen = ctx.createLinearGradient(S * 0.2, S * 0.26, S * 0.8, S * 0.86)
  M.kinh.forEach((m, i) => nen.addColorStop(i / 2, m))
  ctx.fillStyle = nen
  for (const { m, truoc } of mat)
    if (!truoc) {
      di(m)
      ctx.fill()
    }
  ctx.strokeStyle = mo(M.sang, 0.75)
  ctx.lineWidth = S * 0.012
  for (const { m, truoc } of mat)
    if (!truoc) {
      di(m)
      ctx.stroke()
    }

  for (const { m, so, truoc, sang } of mat) {
    if (!truoc) continue
    const xs = m.map((i) => q[i][0])
    const ys = m.map((i) => q[i][1])
    const [x0, y0, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...ys)]
    const w = Math.max(...xs) - x0 || 1
    const h = y1 - y0
    ctx.save()
    di(m)
    ctx.clip()
    let g = ctx.createLinearGradient(x0, y0, x0 + w, y1)
    g.addColorStop(0, mo(M.sang, 0.35 + 0.6 * sang))
    g.addColorStop(0.55, mo(M.kinh[1], 0.62))
    g.addColorStop(1, mo(M.kinh[2], 0.72 - 0.25 * sang))
    ctx.fillStyle = g
    ctx.fillRect(x0, y0, w, h)
    // Dải màu khúc xạ và vệt bóng trượt trên mặt theo góc xoay.
    const truot = (((goc * 0.55 + so * 0.37) % 1) + 1) % 1
    const bx = x0 + w * (1.6 * truot - 0.6)
    g = ctx.createLinearGradient(bx, y1, bx + w * 0.75, y1 - w * 0.35)
    g.addColorStop(0, mo(M.tia[0], 0))
    M.tia.forEach((mau, i) => g.addColorStop(0.12 + i * 0.15, mo(mau, so < 2 ? 0.5 : 0.72)))
    g.addColorStop(1, mo(M.tia[5], 0))
    ctx.fillStyle = g
    ctx.fillRect(x0, y0, w, h)
    ctx.fillStyle = mo(M.sang, 0.3 + 0.35 * sang)
    for (const [dx, rong] of [[0, 0.13], [0.2, 0.05]]) {
      const x = x0 + w * (0.2 + 0.5 * truot + dx)
      ctx.beginPath()
      ctx.moveTo(x, y0)
      ctx.lineTo(x + rong * w, y0)
      ctx.lineTo(x + (rong - 0.35) * w, y1)
      ctx.lineTo(x - 0.35 * w, y1)
      ctx.fill()
    }
    // Viền sáng bên trong cạnh.
    di(m)
    ctx.strokeStyle = mo(M.sang, 0.95)
    ctx.lineWidth = S * 0.05
    ctx.stroke()
    ctx.restore()
    di(m)
    ctx.strokeStyle = M.vien
    ctx.lineWidth = S * 0.016
    ctx.stroke()
  }

  /* Chùm sáng đi trong khối, loe dần, và đốm sáng ở đỉnh */
  const g = ctx.createLinearGradient(vx, vy, rx, ry)
  g.addColorStop(0, mo(M.sang, 0.95))
  g.addColorStop(1, mo(M.sang, 0.35))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(vx, vy - S * 0.012)
  ctx.lineTo(rx, ry - S * 0.028)
  ctx.lineTo(rx, ry + S * 0.03)
  ctx.lineTo(vx, vy + S * 0.012)
  ctx.fill()
  const [hx, hy] = q[k3[0][2] > k3[3][2] ? 0 : 3]
  const r = S * 0.075 * (0.8 + 0.2 * Math.sin(goc * 5))
  ctx.fillStyle = M.sang
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const d = i % 2 ? r * 0.3 : r
    ctx.lineTo(hx + d * Math.cos((i * Math.PI) / 4), hy + d * Math.sin((i * Math.PI) / 4))
  }
  ctx.fill()
}
