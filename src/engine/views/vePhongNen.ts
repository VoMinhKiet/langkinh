// Các phông nền của hình mô phỏng: phòng học, bàn học, đường phố, thành phố số ban đêm, bảng mạch, bản vẽ kĩ thuật...
// Mỗi phông vẽ một lần vào ảnh nhớ rồi dán lại mỗi khung hình, nên cảnh nhiều chi tiết mà không nặng. Chỉ có hình học và màu.
import type { TenPhong } from '../models/phongNen.ts'
import type { Palette, View } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { ganLuoiPhong } from '../viewmodels/phongCanvas.ts'

type Ctx = CanvasRenderingContext2D
interface N {
  ctx: Ctx
  w: number
  h: number
  /** Cạnh chuẩn: 1% của khung. */
  k: number
  c: Palette
  /** Phông vắng: chỉ còn tường và sàn, cho cảnh có tấm bảng to (đồ vật mà lộ ra từng mẩu sau bảng thì rối mắt). */
  vang: boolean
  /** Pha màu của giao diện. */
  m: (a: string, b: string, t: number) => string
}

const chuNhat = ({ ctx }: N, x: number, y: number, w: number, h: number, mau: string, r = 0) => {
  ctx.fillStyle = mau
  ctx.beginPath()
  if (r) ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2))
  else ctx.rect(x, y, w, h)
  ctx.fill()
}
const tron = ({ ctx }: N, x: number, y: number, r: number, mau: string) => {
  ctx.fillStyle = mau
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}
const duong = ({ ctx }: N, diem: readonly (readonly [number, number])[], mau: string, net: number) => {
  ctx.strokeStyle = mau
  ctx.lineWidth = net
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.beginPath()
  diem.forEach(([x, y]) => ctx.lineTo(x, y))
  ctx.stroke()
}
const doc = ({ ctx }: N, y1: number, y2: number, ...mau: string[]): CanvasGradient => {
  const g = ctx.createLinearGradient(0, y1, 0, y2)
  mau.forEach((x, i) => g.addColorStop(mau.length > 1 ? i / (mau.length - 1) : 0, x))
  return g
}
const phu = (n: N, mau: string | CanvasGradient, y = 0, h = n.h - y) => {
  n.ctx.fillStyle = mau
  n.ctx.fillRect(0, y, n.w, h)
}
/** Quầng sáng tròn. */
const quang = (n: N, x: number, y: number, r: number, mau: string, dam: number) => {
  const g = n.ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, mau)
  g.addColorStop(1, mau.replace('rgb(', 'rgba(').replace(')', ', 0)'))
  n.ctx.globalAlpha = dam
  n.ctx.fillStyle = g
  n.ctx.fillRect(x - r, y - r, r * 2, r * 2)
  n.ctx.globalAlpha = 1
}
/** Số giả ngẫu nhiên cố định, để phông lần nào vẽ cũng như nhau. */
const lac = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}
const may = (n: N, x: number, y: number, r: number, mau: string) => {
  for (const [dx, dy, t] of [[-1.1, 0.15, 0.6], [-0.35, -0.2, 0.85], [0.55, -0.05, 0.75], [1.25, 0.2, 0.5]]) tron(n, x + dx * r, y + dy * r, r * t, mau)
  chuNhat(n, x - r * 1.6, y + r * 0.12, r * 3.2, r * 0.58, mau, r * 0.3)
}
/** Sàn gỗ nhìn chéo: các đường ván chụm về một điểm phía xa. */
const sanGo = (n: N, y: number, mau: string, vach: string) => {
  phu(n, doc(n, y, n.h, n.m(mau, n.c.surface, 0.2), mau), y)
  for (let i = -12; i <= 12; i++) duong(n, [[n.w / 2 + i * n.w * 0.055, y], [n.w / 2 + i * n.w * 0.14, n.h]], vach, 1.2)
  duong(n, [[0, y], [n.w, y]], n.m(mau, n.c.ink, 0.35), 2)
}
const goAm = (n: N) => n.m(n.m(n.c.yellow, n.c.red, 0.32), n.c.surface, 0.52)

const VE: Record<TenPhong, (n: N) => void> = {
  tron(n) {
    phu(n, doc(n, 0, n.h, n.m(n.c.surface, n.c.sky, 0.55), n.m(n.c.surface, n.c.sky, 0.18)))
  },
  /** Phòng học: cửa sổ nắng, kệ sách, sàn gỗ. */
  lop(n) {
    const { w, h, k, c, m } = n
    const san = h * (n.vang ? 0.9 : 0.8)
    const tuong = m(c.surface, c.yellow, 0.16)
    phu(n, doc(n, 0, san, m(c.surface, c.yellow, 0.2), m(c.surface, c.yellow, 0.09)))
    const chan = () => {
      chuNhat(n, 0, san - k * 2.4, w, k * 2.4, c.surface)
      sanGo(n, san, goAm(n), m(goAm(n), c.ink, 0.1))
    }
    if (n.vang) return chan()
    // Cửa sổ và kệ sách pha thêm màu tường cho lùi ra xa, nhường chỗ cho vật của bài.
    const [wx, wy, ww, wh] = [w * 0.035, h * 0.13, Math.min(w * 0.19, k * 34), h * 0.42]
    chuNhat(n, wx - k, wy - k, ww + 2 * k, wh + 2 * k, m(c.surface, c.ink, 0.09), k)
    chuNhat(n, wx, wy, ww, wh, m(c.sky, tuong, 0.42))
    may(n, wx + ww * 0.55, wy + wh * 0.3, k * 3.2, c.surface)
    chuNhat(n, wx, wy + wh * 0.76, ww, wh * 0.24, m(c.ground, tuong, 0.68))
    chuNhat(n, wx + ww / 2 - k * 0.5, wy, k, wh, c.surface)
    chuNhat(n, wx, wy + wh / 2 - k * 0.5, ww, k, c.surface)
    n.ctx.globalAlpha = 0.35
    n.ctx.fillStyle = c.surface
    n.ctx.beginPath()
    for (const [x, y] of [[wx + ww, wy], [wx + ww * 2.4, san], [wx + ww * 1.2, san], [wx + ww, wy + wh]]) n.ctx.lineTo(x, y)
    n.ctx.fill()
    n.ctx.globalAlpha = 1
    // Kệ sách bên phải.
    const [kx, ky, kw] = [w * 0.965 - Math.min(w * 0.17, k * 32), h * 0.45, Math.min(w * 0.17, k * 32)]
    let x = kx + k
    for (let i = 0; x < kx + kw - 4 * k; i++) {
      const [rs, cs] = [k * (1.6 + lac(i) * 1.6), k * (8 + lac(i + 40) * 5)]
      chuNhat(n, x, ky - cs, rs, cs, m(tuong, [c.blue, c.red, c.green, c.yellow, c.particle2][i % 5], 0.24), 1.5)
      x += rs + k * 0.4
    }
    chuNhat(n, kx, ky, kw, k * 1.5, m(goAm(n), tuong, 0.35), 2)
    chan()
  },
  /** Mặt bàn học: tường có bảng ghim, bàn gỗ, ống bút và chậu cây. */
  banHoc(n) {
    const { w, h, k, c, m } = n
    const ban = h * 0.76
    phu(n, doc(n, 0, ban, m(c.surface, c.particle2, 0.2), m(c.surface, c.particle2, 0.08)))
    n.ctx.fillStyle = m(c.surface, c.particle2, 0.24)
    for (let y = k * 5; y < ban - k * 3; y += k * 7) for (let x = k * 4; x < w; x += k * 7) n.ctx.fillRect(x, y, 2, 2)
    // Chậu cây trái, ống bút phải.
    const cx = w * 0.055
    if (!n.vang) for (let i = -2; i <= 2; i++) duong(n, [[cx, ban - k * 7], [cx + i * k * 2.6, ban - k * (19 - Math.abs(i) * 3)]], m(c.surface, c.green, 0.62), k * 2)
    if (!n.vang) chuNhat(n, cx - k * 4, ban - k * 8, k * 8, k * 9, m(c.surface, c.red, 0.42), k * 1.2)
    const px = w * 0.945
    if (!n.vang) [c.red, c.blue, c.yellow].forEach((mau, i) => duong(n, [[px + (i - 1) * k * 1.6, ban - k * 5], [px + (i - 1) * k * 3.4, ban - k * (17 - i * 1.5)]], m(c.surface, mau, 0.6), k * 1.5))
    if (!n.vang) chuNhat(n, px - k * 3.6, ban - k * 8, k * 7.2, k * 9, m(c.surface, c.blue, 0.45), k)
    phu(n, doc(n, ban, h, m(goAm(n), c.surface, 0.18), goAm(n)), ban)
    chuNhat(n, 0, ban, w, k * 1.1, m(goAm(n), c.surface, 0.5))
    for (let i = 0; i < 5; i++) {
      const y = ban + (h - ban) * (0.25 + i * 0.17)
      duong(n, Array.from({ length: 13 }, (_, j) => [(w * j) / 12, y + Math.sin(j * 1.3 + i * 2) * k * 0.7] as const), m(goAm(n), c.ink, 0.09), 1.3)
    }
  },
  /** Đường phố ban ngày. */
  pho(n) {
    const { w, h, k, c, m } = n
    const dat = h * 0.82
    phu(n, doc(n, 0, dat, m(c.surface, c.sky, 0.95), m(c.surface, c.yellow, 0.12)))
    quang(n, w * 0.9, h * 0.13, k * 26, m(c.yellow, c.surface, 0.3), 0.8)
    tron(n, w * 0.9, h * 0.13, k * 6, m(c.yellow, c.surface, 0.25))
    may(n, w * 0.2, h * 0.14, k * 5, c.surface)
    may(n, w * 0.62, h * 0.09, k * 3.6, c.surface)
    for (const [lop, dam, cao] of [[0, 0.16, 34], [1, 0.27, 24]] as const) {
      for (let i = 0, x = -k * 4; x < w; i++) {
        const [rn, cn] = [k * (12 + lac(i + lop * 31) * 8), k * (cao * (0.55 + 0.5 * lac(i * 3 + lop * 17)))]
        const mau = m(c.surface, [c.blue, c.particle2, c.red][(i + lop) % 3], dam)
        chuNhat(n, x, dat - cn, rn, cn, mau, k * 0.6)
        for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(cn / k / 6) - 1; b++) chuNhat(n, x + rn * (0.18 + a * 0.26), dat - cn + k * (3 + b * 6), rn * 0.13, k * 2.6, m(mau, c.surface, 0.6), 1)
        x += rn + k * 1.6
      }
    }
    for (let i = 0; i * 34 * k < w + 20 * k; i++) {
      const x = i * 34 * k + 6 * k
      chuNhat(n, x - k * 0.6, dat - k * 8, k * 1.2, k * 8, m(goAm(n), c.ink, 0.3))
      tron(n, x, dat - k * 10.5, k * 4.6, m(c.surface, c.green, 0.6))
      tron(n, x - k * 1.4, dat - k * 12, k * 2.4, m(c.surface, c.green, 0.45))
    }
    phu(n, m(c.surface, c.ink, 0.16), dat)
    chuNhat(n, 0, dat, w, k * 1.6, m(c.surface, c.ink, 0.05))
    for (let x = 0; x < w; x += k * 14) chuNhat(n, x, dat + (h - dat) * 0.55, k * 7, k * 1.1, c.surface, 2)
  },
  /** Thành phố số ban đêm: sao, nhà sáng đèn, mặt sàn lưới phát sáng. */
  dem(n) {
    const { w, h, k, c, m } = n
    const dat = h * 0.74
    phu(n, doc(n, 0, dat, m(c.sky, c.surface, 0.72), m(c.sky, c.particle2, 0.24)))
    for (let i = 0; i < 60; i++) {
      n.ctx.globalAlpha = 0.25 + lac(i) * 0.55
      tron(n, lac(i + 7) * w, lac(i + 99) * dat * 0.72, k * (0.16 + lac(i + 3) * 0.24), c.ink)
    }
    n.ctx.globalAlpha = 1
    quang(n, w * 0.5, dat, Math.max(w * 0.42, k * 50), m(c.particle2, c.blue, 0.4), 0.42)
    for (let i = 0, x = -k * 3; x < w; i++) {
      const [rn, cn] = [k * (8 + lac(i + 5) * 9), k * (9 + 25 * lac(i * 7 + 2) ** 1.4)]
      chuNhat(n, x, dat - cn, rn, cn, m(c.surface, c.blue, 0.1 + 0.1 * lac(i)), 2)
      for (let a = 0; a < 3; a++) for (let b = 0; b < cn / k / 4 - 1; b++) if (lac(i * 11 + a * 5 + b) > 0.55) chuNhat(n, x + rn * (0.16 + a * 0.27), dat - cn + k * (2 + b * 4), rn * 0.14, k * 1.3, m(c.surface, a % 2 ? c.yellow : c.blue, 0.36))
      x += rn + k * 0.8
    }
    phu(n, doc(n, dat, h, m(c.surface, c.particle2, 0.3), c.surface), dat)
    const luoi = m(c.surface, c.blue, 0.42)
    for (let i = -16; i <= 16; i++) duong(n, [[w / 2 + i * w * 0.05, dat], [w / 2 + i * w * 0.2, h]], luoi, 1)
    for (let i = 0; i < 6; i++) {
      const y = dat + (h - dat) * (i / 5.4) ** 2
      duong(n, [[0, y], [w, y]], luoi, 1)
    }
    duong(n, [[0, dat], [w, dat]], m(c.surface, c.blue, 0.8), 2)
  },
  /** Bảng mạch điện tử. */
  mach(n) {
    const { w, h, k, c, m } = n
    const nen = m(c.surface, c.green, 0.2)
    phu(n, doc(n, 0, h, m(nen, c.green, 0.1), nen))
    const day = m(nen, c.green, 0.22)
    const o = k * 6
    for (let i = 0; i < (w * h) / (o * o) / 9; i++) {
      let [x, y] = [Math.round((lac(i) * w) / o) * o, Math.round((lac(i + 50) * h) / o) * o]
      const diem: [number, number][] = [[x, y]]
      for (let j = 0; j < 3; j++) {
        const [hx, hy] = [[1, 0], [1, 1], [0, 1], [1, -1]][Math.floor(lac(i * 5 + j) * 4)]
        const d = o * (1 + Math.floor(lac(i * 3 + j) * 3))
        x += hx * d
        y += hy * d
        diem.push([x, y])
      }
      duong(n, diem, day, k * 0.5)
      for (const p of [diem[0], diem[3]]) {
        tron(n, p[0], p[1], k * 1.1, m(nen, c.green, 0.36))
        tron(n, p[0], p[1], k * 0.45, nen)
      }
    }
    // Lỗ bắt vít ở bốn góc.
    for (const [x, y] of [[k * 4, k * 4], [w - k * 4, k * 4], [k * 4, h - k * 4], [w - k * 4, h - k * 4]]) {
      tron(n, x, y, k * 2.4, m(nen, c.yellow, 0.4))
      tron(n, x, y, k * 1.2, c.surface)
    }
  },
  /** Bản vẽ kĩ thuật: giấy xanh, ô li trắng. */
  banVe(n) {
    const { w, h, k, c, m } = n
    const nen = m(c.surface, c.blue, 0.24)
    phu(n, nen)
    quang(n, w / 2, h / 2, Math.max(w, h) * 0.6, m(c.surface, c.blue, 0.45), 0.6)
    for (let i = 0; i * k * 4 < Math.max(w, h); i++) {
      const mau = m(nen, c.ink, i % 5 ? 0.07 : 0.17)
      const p = i * k * 4
      duong(n, [[p, 0], [p, h]], mau, 1)
      duong(n, [[0, p], [w, p]], mau, 1)
    }
    const vien = m(nen, c.ink, 0.5)
    n.ctx.strokeStyle = vien
    n.ctx.lineWidth = 1.5
    n.ctx.strokeRect(k * 2, k * 2, w - k * 4, h - k * 4)
    for (const [x, y] of [[k * 2, k * 2], [w - k * 2, k * 2], [k * 2, h - k * 2], [w - k * 2, h - k * 2]]) duong(n, [[x - k, y], [x + k, y], [x, y], [x, y - k], [x, y + k]], vien, 1.5)
  },
  /** Bảng đen có khung gỗ. */
  bang(n) {
    const { w, h, k, c, m } = n
    phu(n, m(c.surface, c.green, 0.13))
    n.ctx.globalAlpha = 0.05
    for (let i = 0; i < 9; i++) duong(n, [[lac(i) * w, lac(i + 9) * h], [lac(i) * w + k * 60, lac(i + 9) * h - k * 14]], c.ink, k * 9)
    n.ctx.globalAlpha = 1
    n.ctx.strokeStyle = m(m(c.yellow, c.red, 0.45), c.surface, 0.42)
    n.ctx.lineWidth = k * 3.2
    n.ctx.strokeRect(0, 0, w, h)
    chuNhat(n, w * 0.42, h - k * 2.6, k * 7, k * 1.2, c.ink, 2)
    chuNhat(n, w * 0.42 + k * 9, h - k * 2.6, k * 4, k * 1.2, c.yellow, 2)
  },
  /** Màn hình máy tính đời cũ, nền của cửa sổ dòng lệnh. */
  dongLenh(n) {
    const { w, h, k, c, m } = n
    phu(n, m(c.surface, c.text, 0.02))
    quang(n, w * 0.3, h * 0.2, Math.max(w, h) * 0.8, m(c.surface, c.particle2, 0.5), 0.5)
    quang(n, w * 0.9, h, Math.max(w, h) * 0.6, m(c.surface, c.blue, 0.5), 0.5)
    n.ctx.globalAlpha = 0.045
    n.ctx.fillStyle = c.ink
    for (let y = 0; y < h; y += 4) n.ctx.fillRect(0, y, w, 1.2)
    n.ctx.globalAlpha = 1
    // Vài dấu ngoặc mờ cho ra chất lập trình.
    n.ctx.fillStyle = m(c.surface, c.ink, 0.07)
    n.ctx.textAlign = 'center'
    ;[['{ }', 0.93, 0.2], ['( )', 0.07, 0.84], ['=', 0.9, 0.82]].forEach(([chu, x, y]) => {
      n.ctx.font = `bold ${k * 15}px monospace`
      n.ctx.fillText(String(chu), Number(x) * w, Number(y) * h)
    })
  },
  /** Sân khấu có đèn rọi, cho phim và âm thanh. */
  sanKhau(n) {
    const { w, h, k, c, m } = n
    const dat = h * 0.8
    phu(n, doc(n, 0, dat, m(c.surface, c.red, 0.12), m(c.surface, c.particle2, 0.24)))
    for (const [x, d, mau] of [[0.16, 0.42, c.yellow], [0.84, 0.58, c.blue]] as const) {
      n.ctx.globalAlpha = 0.13
      n.ctx.fillStyle = mau
      n.ctx.beginPath()
      for (const [px, py] of [[x * w - k * 2, 0], [x * w + k * 2, 0], [d * w + k * 26, dat], [d * w - k * 26, dat]]) n.ctx.lineTo(px, py)
      n.ctx.fill()
    }
    n.ctx.globalAlpha = 1
    const rem = m(c.surface, c.red, 0.5)
    for (const ben of [0, 1]) for (let i = 0; i < 4; i++) chuNhat(n, ben ? w - (i + 1) * k * 3.4 : i * k * 3.4, 0, k * 3.4, dat - i * k * 2.5, m(rem, c.surface, i % 2 ? 0.25 : 0), k * 1.7)
    phu(n, doc(n, dat, h, m(c.surface, c.yellow, 0.24), m(c.surface, c.yellow, 0.1)), dat)
    duong(n, [[0, dat], [w, dat]], m(c.surface, c.yellow, 0.5), 2)
  },
  /** Trang vở kẻ dòng, có gáy lò xo. */
  soTay(n) {
    const { w, h, k, c, m } = n
    phu(n, m(c.surface, c.yellow, 0.07))
    for (let y = k * 9; y < h; y += k * 7) duong(n, [[0, y], [w, y]], m(c.surface, c.blue, 0.24), 1)
    duong(n, [[k * 10, 0], [k * 10, h]], m(c.surface, c.red, 0.45), 1.6)
    for (let y = k * 6; y < h; y += k * 11) {
      tron(n, k * 4, y, k * 1.5, m(c.surface, c.ink, 0.22))
      duong(n, [[k * 4, y], [0, y - k * 1.6]], m(c.surface, c.ink, 0.5), k * 0.9)
    }
    n.ctx.globalAlpha = 0.5
    chuNhat(n, w - k * 24, -k, k * 14, k * 5, m(c.surface, c.yellow, 0.6))
    n.ctx.globalAlpha = 1
  },
  /** Phong cảnh trò chơi điện tử đời đầu, ghép từ các ô vuông. */
  diemAnh(n) {
    const { w, h, c, m } = n
    const o = Math.max(4, Math.round(n.k * 2.6))
    const [cot, hang] = [Math.ceil(w / o), Math.ceil(h / o)]
    const dat = Math.floor(hang * 0.82)
    for (let y = 0; y < dat; y++) chuNhat(n, 0, y * o, w, o + 1, m(c.surface, c.sky, 0.95 - 0.7 * Math.floor((y / dat) * 7) / 7))
    const oVuong = (x: number, y: number, a: number, b: number, mau: string) => chuNhat(n, x * o, y * o, a * o, b * o, mau)
    for (const [x, y] of [[0.12, 0.1], [0.5, 0.06], [0.8, 0.17]]) {
      const [a, b] = [Math.round(cot * x), Math.round(hang * y)]
      oVuong(a, b + 1, 9, 2, c.surface)
      oVuong(a + 2, b, 5, 1, c.surface)
      oVuong(a + 1, b + 3, 7, 1, m(c.surface, c.sky, 0.45))
    }
    for (let x = 0; x < cot; x++) {
      const xa = Math.round(hang * (0.2 + 0.09 * Math.sin(x / 9) + 0.05 * Math.sin(x / 4)))
      oVuong(x, dat - xa, 1, xa, m(c.surface, c.green, 0.3))
      const gan = Math.round(hang * (0.09 + 0.06 * Math.sin(x / 6 + 2)))
      oVuong(x, dat - gan, 1, gan, m(c.surface, c.green, 0.48))
      const co = lac(x) > 0.6 ? 1 : 0
      oVuong(x, dat - co, 1, 2 + co, m(c.ground, c.green, 0.4))
      for (let y = dat + 2; y < hang; y++) oVuong(x, y, 1, 1, m(goAm(n), c.ink, lac(x * 7 + y) > 0.75 ? 0.24 : 0.12))
    }
  },
  /** Màn hình nền của một phần mềm hiện đại: dải màu uốn lượn. */
  phanMem(n) {
    const { w, h, c, m, ctx } = n
    phu(n, doc(n, 0, h, m(c.surface, c.blue, 0.3), m(c.surface, c.particle2, 0.3)))
    ;[[0.42, c.blue, 0.26], [0.58, c.particle2, 0.3], [0.74, c.red, 0.2], [0.88, c.yellow, 0.26]].forEach(([y, mau, d], i) => {
      ctx.fillStyle = m(c.surface, String(mau), Number(d))
      ctx.globalAlpha = 0.75
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let j = 0; j <= 20; j++) ctx.lineTo((w * j) / 20, h * (Number(y) + 0.09 * Math.sin(j / 3.4 + i * 1.7)))
      ctx.lineTo(w, h)
      ctx.fill()
    })
    ctx.globalAlpha = 1
  },
  /** Nền khung trò chuyện: hoa văn nhỏ mờ. */
  chat(n) {
    const { w, h, k, c, m, ctx } = n
    phu(n, doc(n, 0, h, m(c.surface, c.green, 0.13), m(c.surface, c.sky, 0.45)))
    const mau = m(c.surface, c.green, 0.2)
    for (let i = 0, y = k * 5; y < h; y += k * 12, i++) {
      for (let j = 0, x = (i % 2) * k * 7 + k * 4; x < w; x += k * 14, j++) {
        ctx.strokeStyle = mau
        ctx.lineWidth = 1.4
        ctx.beginPath()
        const kieu = (i * 2 + j) % 4
        if (kieu === 0) ctx.arc(x, y, k * 1.7, 0, Math.PI * 2)
        else if (kieu === 1) ctx.roundRect(x - k * 2, y - k * 1.4, k * 4, k * 2.6, k)
        else if (kieu === 2) {
          ctx.moveTo(x, y + k * 1.6)
          ctx.bezierCurveTo(x - k * 3.4, y - k * 0.6, x - k * 1.4, y - k * 2.6, x, y - k * 0.8)
          ctx.bezierCurveTo(x + k * 1.4, y - k * 2.6, x + k * 3.4, y - k * 0.6, x, y + k * 1.6)
        } else for (let t = 0; t <= 10; t++) ctx.lineTo(x + Math.sin((t * Math.PI * 4) / 5) * k * 1.8 * (t <= 5 ? 1 : 0), y - Math.cos((t * Math.PI * 4) / 5) * k * 1.8 * (t <= 5 ? 1 : 0))
        ctx.stroke()
      }
    }
  },
  /** Bản đồ: biển, đất liền, lưới kinh vĩ tuyến. */
  banDo(n) {
    const { w, h, k, c, m, ctx } = n
    phu(n, m(c.surface, c.sky, 0.75))
    for (let i = 1; i < 8; i++) duong(n, Array.from({ length: 15 }, (_, j) => [(w * j) / 14, h * (i / 8) + Math.sin((j / 14) * Math.PI) * -k * 4] as const), m(c.surface, c.blue, 0.2), 1)
    for (let i = 1; i < 12; i++) duong(n, [[(w * i) / 12, 0], [(w * i) / 12, h]], m(c.surface, c.blue, 0.2), 1)
    const dao = (x: number, y: number, r: number, hat: number) => {
      for (const [t, mau] of [[1.14, m(c.surface, c.sky, 0.4)], [1, m(m(c.surface, c.yellow, 0.24), c.green, 0.2)]] as const) {
        ctx.fillStyle = mau
        ctx.beginPath()
        for (let a = 0; a < 24; a++) {
          const g = (a / 24) * Math.PI * 2
          const b = r * t * (0.78 + 0.16 * Math.sin(g * 3 + hat) + 0.1 * Math.sin(g * 5 + hat * 2))
          ctx.lineTo(x + Math.cos(g) * b * 1.6, y + Math.sin(g) * b)
        }
        ctx.fill()
      }
    }
    dao(w * 0.2, h * 0.36, k * 24, 1)
    dao(w * 0.72, h * 0.62, k * 30, 4)
    dao(w * 0.93, h * 0.16, k * 12, 2)
    dao(w * 0.4, h * 0.9, k * 12, 5)
    // Hoa gió.
    const [x, y] = [k * 9, h - k * 10]
    for (let i = 0; i < 4; i++) duong(n, [[x, y], [x + Math.cos((i * Math.PI) / 2) * k * 5, y + Math.sin((i * Math.PI) / 2) * k * 5]], m(c.surface, c.ink, 0.3), 1.6)
    tron(n, x, y, k * 1.5, m(c.surface, c.red, 0.55))
  },
  /** Khu vườn: đồi, cỏ, hoa. */
  vuon(n) {
    const { w, h, k, c, m, ctx } = n
    phu(n, doc(n, 0, h * 0.8, m(c.surface, c.sky, 0.9), m(c.surface, c.sky, 0.2)))
    may(n, w * 0.13, h * 0.16, k * 5, c.surface)
    may(n, w * 0.84, h * 0.24, k * 4, c.surface)
    ;[[0.7, 0.22], [0.79, 0.4], [0.88, 0.6]].forEach(([y, d], i) => {
      ctx.fillStyle = m(c.surface, c.ground, d)
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let j = 0; j <= 24; j++) ctx.lineTo((w * j) / 24, h * (y + 0.045 * Math.sin(j / 3.6 + i * 2.2)))
      ctx.lineTo(w, h)
      ctx.fill()
    })
    for (let i = 0; i < 26; i++) {
      const [x, y] = [lac(i + 3) * w, h * (0.91 + lac(i + 60) * 0.08)]
      duong(n, [[x, y + k * 1.6], [x, y]], m(c.ground, c.green, 0.6), 1.4)
      tron(n, x, y, k * 0.85, [c.surface, m(c.surface, c.red, 0.5), m(c.surface, c.yellow, 0.8)][i % 3])
    }
  },
  /** Kho lưu trữ: các dãy kệ cao. */
  kho(n) {
    const { w, h, k, c, m } = n
    const dat = h * (n.vang ? 0.92 : 0.82)
    phu(n, doc(n, 0, dat, m(c.surface, c.blue, 0.2), m(c.surface, c.blue, 0.1)))
    const ke = m(c.surface, c.blue, 0.21)
    for (let i = 0; !n.vang && i * k * 30 < w; i++) {
      const x = i * k * 30 + k * 3
      for (let t = 0; t < 4; t++) {
        const y = h * 0.16 + t * (dat - h * 0.16) * 0.25
        for (let j = 0; j < 4; j++) {
          if (lac(i * 13 + t * 5 + j) < 0.28) continue
          const [rn, cn] = [k * (4 + lac(i + j) * 1.6), k * (5 + lac(t * 3 + j + i) * 4)]
          chuNhat(n, x + k * (1 + j * 6.2), y + (dat - h * 0.16) * 0.25 - cn, rn, cn, m(c.surface, [c.yellow, c.red, c.green, c.particle2][(i + j + t) % 4], 0.15), 2)
        }
        chuNhat(n, x, y + (dat - h * 0.16) * 0.25, k * 26, k * 1.1, ke)
      }
      for (const dx of [0, 26]) chuNhat(n, x + dx * k, h * 0.13, k * 1.1, dat - h * 0.13, ke)
    }
    phu(n, doc(n, dat, h, m(c.surface, c.ink, 0.13), m(c.surface, c.ink, 0.06)), dat)
    duong(n, [[0, dat], [w, dat]], m(c.surface, c.ink, 0.3), 2)
  },
  /** Trong lòng nước. */
  nuoc(n) {
    const { w, h, k, c, m } = n
    phu(n, doc(n, 0, h, m(c.surface, c.sky, 0.8), m(c.surface, c.blue, 0.42)))
    for (let i = 0; i < 5; i++) {
      n.ctx.globalAlpha = 0.16
      n.ctx.fillStyle = c.surface
      n.ctx.beginPath()
      const x = w * (0.1 + i * 0.2)
      for (const [px, py] of [[x, 0], [x + k * 7, 0], [x - k * 6, h], [x - k * 26, h]]) n.ctx.lineTo(px, py)
      n.ctx.fill()
    }
    n.ctx.globalAlpha = 0.5
    for (let i = 0; i < 26; i++) tron(n, lac(i) * w, lac(i + 31) * h, k * (0.4 + lac(i + 5)), c.surface)
    n.ctx.globalAlpha = 1
    for (let i = 0; i < 12; i++) {
      const x = lac(i + 70) * w
      duong(n, [0, 1, 2, 3].map((t) => [x + Math.sin(t * 1.6 + i) * k * 1.6, h - t * k * (3 + lac(i) * 3)] as const), m(c.surface, c.green, 0.6), k * 1.2)
    }
  },
}

const nho = new Map<string, HTMLCanvasElement>()
const NHO_TOI_DA = 8

/** Vẽ phông nền của khung hình (mặc định là nền trơn). */
export function vePhongNen(ctx: Ctx, view: View, vang = false): void {
  const { width: w, height: h, dpr, palette: c } = view
  const ten = view.nen ?? 'tron'
  const ve = (g: Ctx) => {
    const n: N = { ctx: g, w, h, k: Math.min(w * 0.62, h) / 100, c, vang, m: (a, b, t) => phaMau(g, a, b, t) }
    g.save()
    VE[ten](n)
    g.restore()
  }
  if (typeof document === 'undefined') return ve(ctx)
  const khoa = [ten, vang, w, h, dpr, c.surface, c.sky, c.accent].join('|')
  let anh = nho.get(khoa)
  if (!anh) {
    anh = document.createElement('canvas')
    anh.width = Math.max(1, Math.round(w * dpr))
    anh.height = Math.max(1, Math.round(h * dpr))
    const g = anh.getContext('2d')
    if (!g) return ve(ctx)
    ganLuoiPhong(g) // cùng cỡ chữ với lúc vẽ thẳng
    g.scale(dpr, dpr)
    ve(g)
    if (nho.size >= NHO_TOI_DA) nho.delete(nho.keys().next().value!)
    nho.set(khoa, anh)
  }
  ctx.drawImage(anh, 0, 0, w, h)
}
