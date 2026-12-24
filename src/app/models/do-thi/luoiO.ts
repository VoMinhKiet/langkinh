// Model: chia mặt cong thành các ô nhỏ nằm trong khối [-R, R]³, và tìm đường chung của hai mặt.
import type { Diem3, DoThiKhoi } from './kieu.ts'

/** Đỉnh của một ô. `net`: cạnh từ đỉnh này tới đỉnh sau là đường phân cách, cần vẽ đậm. */
interface Dinh {
  q: Diem3
  net: boolean
}
export interface OMat {
  dinh: Dinh[]
  /** Vectơ pháp tuyến đơn vị, để tính sáng tối. */
  n: Diem3
  /** Độ cao trung bình, để chọn màu. */
  z: number
}
/** Đoạn thẳng trong không gian. */
export type Doan = readonly [Diem3, Diem3]

const giua = (a: Diem3, b: Diem3, t: number): Diem3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** Cắt đa giác vào khối [-R, R]³. Nằm ngoài hẳn thì trả null. Chỗ bị cắt cũng là viền đậm. */
function catVaoKhoi(da: Dinh[], R: number): Dinh[] | null {
  for (let tr = 0; tr < 3; tr++) {
    for (const s of [1, -1]) {
      if (da.every(({ q }) => s * q[tr] <= R)) continue
      const ra: Dinh[] = []
      for (let i = 0; i < da.length; i++) {
        const a = da[i]
        const b = da[(i + 1) % da.length]
        const trongA = s * a.q[tr] <= R
        if (trongA) ra.push(a)
        if (trongA !== s * b.q[tr] <= R) ra.push({ q: giua(a.q, b.q, (s * R - a.q[tr]) / (b.q[tr] - a.q[tr])), net: trongA || a.net })
      }
      da = ra
      if (da.length < 3) return null
    }
  }
  return da
}

/** Chia mặt của hình thành ô. Chỉ cần làm lại khi đổi tham số hoặc phạm vi R. `tho` > 1: ít ô hơn, cho máy yếu. */
export function chiaO(t: DoThiKhoi, R: number, tho = 1): OMat[] {
  const ra: OMat[] = []
  for (const l of t.mat?.(R) ?? []) {
    const nu = Math.round(l.nu / tho)
    const nv = Math.round(l.nv / tho)
    const bu = Math.max(1, Math.round(l.bu / tho))
    const bv = Math.max(1, Math.round(l.bv / tho))
    const luoi = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => l.f(l.u[0] + ((l.u[1] - l.u[0]) * i) / nu, l.v[0] + ((l.v[1] - l.v[0]) * j) / nv)))
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < nv; j++) {
        const [a, b, c, d] = [luoi[i][j], luoi[i + 1][j], luoi[i + 1][j + 1], luoi[i][j + 1]]
        if (!Number.isFinite(a[0] + a[1] + a[2] + b[0] + b[1] + b[2] + c[0] + c[1] + c[2] + d[0] + d[1] + d[2])) continue
        const dinh = catVaoKhoi([{ q: a, net: j % bv === 0 }, { q: b, net: (i + 1) % bu === 0 }, { q: c, net: (j + 1) % bv === 0 }, { q: d, net: i % bu === 0 }], R)
        if (!dinh) continue
        const [px, py, pz] = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
        const [qx, qy, qz] = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
        const [nx, ny, nz] = [py * qz - pz * qy, pz * qx - px * qz, px * qy - py * qx]
        const L = Math.hypot(nx, ny, nz) || 1
        ra.push({ dinh, n: [nx / L, ny / L, nz / L], z: dinh.reduce((s, x) => s + x.q[2], 0) / dinh.length })
      }
    }
  }
  return ra
}

/** Đường chung của một mặt đã chia ô với mặt an(x, y, z) = 0. */
export function duongChung(o: readonly OMat[], an: (x: number, y: number, z: number) => number): Doan[] {
  const ra: Doan[] = []
  for (const { dinh } of o) {
    const g = dinh.map(({ q }) => an(...q))
    const c: Diem3[] = []
    for (let i = 0; i < dinh.length; i++) {
      const j = (i + 1) % dinh.length
      if (g[i] === 0) c.push(dinh[i].q)
      else if (g[i] * g[j] < 0) c.push(giua(dinh[i].q, dinh[j].q, g[i] / (g[i] - g[j])))
    }
    if (c.length > 1 && c.length < dinh.length) for (let i = 0; i + 1 < c.length; i += 2) ra.push([c[i], c[i + 1]])
  }
  return ra
}
