// View: ngoài trời và màn hình cuối của phim giới thiệu.
import { BONG_CACH } from '../../models/intro.ts'
import { TAU, doan, muot, giua, kep, nay, ngau, ra, type Diem } from '../../models/nhipPhim.ts'
import { CAP_BASE, NGHIEM, bacHai, bongRoi, machAdn, noiBot, phanUng } from '../../models/thiNghiemIntro.ts'
import { M, MAU5 } from './bangMau.ts'
import type { BoCuc } from './boCuc.ts'
import { But, lanPhong, mo, pha, PHONG_CONG_THUC, PHONG_PHAN } from './but.ts'

/** Khung cảnh ngoài cửa sổ, cũng chính là nền của màn hình cuối. Vẽ trong hệ VW × VH, chân trời ở B.hz. */
export function veTroi(v: But, B: BoCuc, t: number, bm: number, kCuoi: number): void {
  const { ctx } = v, { VW, VH, hz } = B
  // bm: 0 đêm → 1 bình minh → 2 ngày
  const bo = v.phan
    ? [[M.xam1, M.luc1, M.luc2], [M.xam6, M.vang2, M.vang3], [M.luc5, M.luc6, M.luc7]]
    : [[M.cham2, M.cham9, M.cham17], [M.cham21, M.do25, M.vang18], [M.lam13, M.lam19, M.lam25]]
  const i = bm < 1 ? 0 : 1, k = bm - i, m = [0, 1, 2].map((j) => pha(bo[i][j], bo[i + 1][j], k))
  const g = ctx.createLinearGradient(0, giua(hz - 620, 0, kCuoi), 0, hz)
  g.addColorStop(0, m[0]); g.addColorStop(0.6, m[1]); g.addColorStop(1, m[2])
  ctx.fillStyle = g; ctx.fillRect(-VW, -VH, VW * 3, VH * 3)
  const dem = kep(1 - bm)
  if (dem > 0) {
    for (let j = 0; j < 70; j++) {
      const a = dem * (0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + ngau(j)) + j)))
      ctx.fillStyle = mo(M.xam13, a); ctx.fill(v.e(ngau(j + 9) * VW, hz - 40 - ngau(j + 77) * 640, 1.6 + ngau(j + 5) * 3))
    }
    v.trong(() => {
      ctx.globalAlpha = dem; ctx.translate(VW * 0.33, hz - 400 + (1 - dem) * 60)
      v.quang(0, 0, 190, M.cham29, 0.5); ctx.fillStyle = v.net(M.vang27); ctx.fill(new Path2D('M12 -62 A62 62 0 1 0 58 32 A52 52 0 0 1 12 -62 Z'))
    })
  }
  // mặt trời mọc từ sau đồi, đi lên khỏi khung hình trước khi có cầu vồng (cầu vồng luôn ở phía đối diện mặt trời)
  const [sx, sy] = viTriMatTroi(B, t)
  if (bm > 0 && sy > -200) { v.quang(sx, sy, 420, M.vang10, 0.85 * kep(bm * 1.4)); v.h(v.e(sx, sy, 62), v.phan ? { san: v.net(M.vang7) } : v.tam(sx - 16, sy - 18, 80, M.vang31, M.vang12, M.vang4), v.phan ? 5 : 0, M.vang4) }
  // mây
  const am = kep(bm - 0.5)
  if (am > 0) for (let j = 0; j < B.may.length; j++) {
    const [x, y, s] = B.may[j], xx = x + Math.sin(t * 0.16 + j * 2) * 26
    v.trong(() => { ctx.globalAlpha = am * 0.94; ctx.translate(xx, y); ctx.scale(s, s)
      const d = 'M-96 26 C-128 22 -122 -22 -84 -20 C-76 -62 -14 -70 4 -38 C30 -58 74 -40 70 -10 C106 -12 112 24 84 26 Z'
      if (v.phan) { ctx.globalAlpha = am * 0.7; v.n(d, M.xam13, 4) } else { ctx.fillStyle = pha(M.cam31, M.xam13, kep(bm - 1)); ctx.fill(new Path2D(d)); ctx.fillStyle = mo(M.lam14, 0.16); ctx.fill(new Path2D('M-96 26 C-118 22 -118 6 -104 0 C-60 18 40 16 92 2 C104 12 100 26 84 26 Z')) } })
  }
  // đồi
  const toi = v.phan ? 0 : dem, bmin = v.phan ? 0 : kep(1 - Math.abs(bm - 1))
  const doi = (c: string) => pha(pha(c, M.cham5, toi * 0.8), M.cam13, bmin * 0.3)
  const X = (a: number) => a * VW, D = VH - hz
  const veDoi = (d: string, c1: string, c2: string, y0: number) => v.h(d, v.dai(0, y0, 0, VH, doi(c1), doi(c2)), v.phan ? 4 : 0, c1)
  veDoi(`M${-VW} ${hz + 10} C${X(-0.2)} ${hz - 10} ${X(0.02)} ${hz - 74} ${X(0.2)} ${hz - 30} S${X(0.42)} ${hz + 4} ${X(0.56)} ${hz - 44} S${X(0.86)} ${hz - 96} ${X(1.02)} ${hz - 26} S${X(1.6)} ${hz} ${2 * VW} ${hz} V${VH * 2} H${-VW} Z`, M.luc26, M.luc19, hz - 90)
  veDoi(`M${-VW} ${hz + D * 0.2} C${X(-0.1)} ${hz} ${X(0.12)} ${hz - 14} ${X(0.32)} ${hz + D * 0.24} S${X(0.72)} ${hz + D * 0.05} ${X(0.9)} ${hz + D * 0.02} S${X(1.4)} ${hz + D * 0.2} ${2 * VW} ${hz + D * 0.2} V${VH * 2} H${-VW} Z`, M.luc24, M.luc15, hz)
  // nhà nhỏ, đêm sáng đèn
  for (const [a, y, s, c] of B.nha) v.trong(() => {
    ctx.translate(X(a), hz + D * y); ctx.scale(s, s); ctx.lineJoin = 'round'
    v.h(v.r(-26, -36, 52, 38), doi(M.vang30), 3, doi(M.cam17)); v.h('M-34 -34 L0 -64 L34 -34 Z', doi(c), 3)
    ctx.fillStyle = v.phan ? v.net(M.vang10) : pha(M.lam17, M.vang14, dem); ctx.fill(v.r(-16, -26, 12, 13, 2)); ctx.fill(v.r(5, -26, 12, 13, 2))
    if (dem > 0) v.quang(0, -20, 46, M.vang10, 0.5 * dem)
  })
  for (const [a, y, s] of B.cay) v.trong(() => {
    ctx.translate(X(a), hz + D * y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.rotate(Math.sin(t * 0.9 + a * 20) * 0.02)
    v.n('M0 4 V-36', doi(M.cam5), 9); v.h('M0 -112 C30 -112 44 -84 36 -64 C50 -44 28 -24 0 -26 C-28 -24 -50 -44 -36 -64 C-44 -84 -30 -112 0 -112 Z', doi(M.luc12), v.phan ? 3.5 : 0)
    if (!v.phan) { ctx.fillStyle = doi(M.luc18); ctx.fill(new Path2D('M-6 -104 C-26 -102 -34 -84 -28 -70 C-14 -66 6 -78 -6 -104 Z')) }
  })
}
export function viTriMatTroi(B: BoCuc, t: number): Diem {
  const len = ra(doan(t, 8.05, 9.3)), di = doan(t, 9.7, 11.2)
  return [B.VW * 0.6, giua(giua(B.hz + 90, B.hz - 150, len), -260, di * di)]
}
/** Gò cỏ gần nhất, nơi Lăng đứng ở cảnh cuối. */
export function veGo(v: But, B: BoCuc, a: number): void {
  if (a <= 0) return
  const { VW, VH, go } = B, y = go + (1 - a) * (VH - go + 60), r = B.doc ? 0.95 : 0.52
  v.h(`M${VW * (0.5 - r)} ${VH + 60} C${VW * (0.5 - r * 0.7)} ${y + 40} ${VW * (0.5 - r * 0.35)} ${y} ${VW * 0.5} ${y} S${VW * (0.5 + r * 0.7)} ${y + 40} ${VW * (0.5 + r)} ${VH + 60} Z`, v.dai(0, y, 0, VH, M.luc23, M.luc17), v.phan ? 4.5 : 0, M.luc21)
  const mau = [M.do24, M.vang8, M.xam13, M.tim11]
  for (let i = 0; i < 16; i++) {
    const u = (i + 0.5) / 16 * 2 - 1, x = VW / 2 + u * VW * r * 0.62, yy = y + 24 + u * u * 74 + ngau(i) * 34
    if (Math.abs(u) < 0.2) continue
    v.n(`M${x} ${yy} v15`, M.luc10, 3); for (let j = 0; j < 5; j++) { const g = j / 5 * TAU; v.t(v.e(x + Math.cos(g) * 5.4, yy + Math.sin(g) * 5.4, 4.2), v.phan ? M.xam13 : mau[i % 4]) } v.t(v.e(x, yy, 3.4), M.vang5)
  }
}

const TEN = ['Vật lý', 'Hóa học', 'Sinh học', 'Toán', 'Tin học']
const mauMon = () => [M.lam8, M.luc8, M.cam16, M.tim8, M.hong4]

/** Điểm trên dải cầu vồng thứ i, u: 0 (chân phải) → 1 (chân trái). Điện thoại dọc: hai chân kéo thẳng xuống. */
export function diemCauVong(B: BoCuc, i: number, u: number): Diem {
  // đo theo dải giữa để năm dải luôn dài ngắn bằng nhau khi cầu vồng đang mọc
  const { cx, cy, r, chan, day } = B.vong, R = r + (2 - i) * day, dai = Math.PI * r + 2 * chan, s = u * dai
  if (s < chan) return [cx + R, cy + chan - s]
  if (s > dai - chan) return [cx - R, cy + s - (dai - chan)]
  const a = (s - chan) / r
  return [cx + Math.cos(a) * R, cy - Math.sin(a) * R]
}

const truc = (v: But) => (v.phan ? M.luc30 : M.cham20)

/** Năm thí nghiệm nhỏ, mỗi cái vẽ trong vòng tròn bán kính 100. t tính từ lúc bong bóng hiện. */
const THI_NGHIEM: ((v: But, t: number) => void)[] = [
  // Vật lý: bóng rơi rồi nảy, mũi tên v dài theo vận tốc
  (v, t) => {
    const { quang, v: vt } = bongRoi(t), roi = Math.abs(vt), y = -58 + 100 * quang, bep = kep(1 - (1 - roi) * 14)
    v.t(v.r(-110, 62, 220, 60), v.phan ? M.luc22 : M.luc25); v.n('M-110 62 H110', M.luc9, 4)
    v.ctx.fillStyle = mo(M.cham11, 0.1 + 0.2 * roi); v.ctx.fill(v.e(-14, 68, 12 + 12 * roi, 4))
    v.h(v.e(-14, y + bep * 3, 20 + bep * 5, 20 - bep * 5), v.tam(-20, y - 7, 28, M.do26, M.do17, M.do10), 3.6, M.do17)
    const l = 48 * vt, d = Math.sign(l)
    if (Math.abs(l) > 9) {
      v.n(`M26 ${y} V${y + l - d * 7}`, M.lam8, 6); v.t(`M26 ${y + l + d * 5} l-10 ${-d * 14} h20 Z`, { san: v.net(M.lam8) })
      v.chu('v', 44, y + l / 2 + 7, 20, v.net(M.lam8), { font: PHONG_CONG_THUC })
    }
  },
  // Hóa học: 2H₂ + O₂ → 2H₂O
  (v, t) => {
    const { nguyenTu, lienKet } = phanUng(t)
    for (const [a, b, ro] of lienKet) { v.ctx.globalAlpha = ro; v.n(`M${nguyenTu[a].x} ${nguyenTu[a].y} L${nguyenTu[b].x} ${nguyenTu[b].y}`, M.cham19, 6) }
    v.ctx.globalAlpha = 1
    for (const { loai, x, y } of nguyenTu) {
      const o = loai === 'O', r = o ? 19 : 13.5
      v.h(v.e(x, y, r), v.tam(x - r * 0.35, y - r * 0.4, r * 1.4, o ? M.do26 : M.lam24, o ? M.do17 : M.lam15, o ? M.do10 : M.lam6), 3, o ? M.do17 : M.lam8)
      v.chu(loai, x, y + 5.5, o ? 17 : 14, M.xam13)
    }
    v.chu('2H₂ + O₂ → 2H₂O', 0, 64, 17, v.muc, { font: PHONG_CONG_THUC })
  },
  // Sinh học: chuỗi xoắn kép ADN
  (v, t) => {
    const n = 13, mau = { A: M.do17, T: M.luc8, G: M.vang6, C: M.lam8 }
    const P = (i: number, hai: boolean) => { const [x, z] = machAdn(i, t, hai); return { x: x * 40, y: 84 - i * 14, z } }
    for (let i = 0; i < n; i++) {
      const a = P(i, false), b = P(i, true), [ma, mb] = CAP_BASE[(i * 7) % 4], giuaX = (a.x + b.x) / 2
      v.n(`M${a.x} ${a.y} L${giuaX} ${a.y}`, mau[ma], 6); v.n(`M${b.x} ${b.y} L${giuaX} ${b.y}`, mau[mb], 6)
    }
    // vẽ đoạn ở xa trước, đoạn ở gần đè lên
    const manh = [false, true].flatMap((hai) => Array.from({ length: (n - 1) * 3 }, (_, i) => ({ hai, a: P(i / 3, hai), b: P((i + 1) / 3, hai) })))
    manh.sort((p, q) => p.a.z + p.b.z - q.a.z - q.b.z)
    for (const { hai, a, b } of manh) { const xa = a.z + b.z < 0; v.n(`M${a.x} ${a.y} L${b.x} ${b.y}`, pha(hai ? M.tim8 : M.cam16, M.xam13, xa ? 0.45 : 0), xa ? 7 : 10) }
  },
  // Toán: đồ thị y = x² − 2x − 3 cắt trục hoành tại hai nghiệm
  (v, t) => {
    const q = t % 5, X = (x: number) => (x - 1) * 24, Y = (y: number) => -y * 13 - 2, x0 = -2.2, x1 = giua(x0, 4.2, muot(doan(q, 0.2, 1.5)))
    v.n('M-84 -2 H84 M-24 -76 V70', truc(v), 3); v.t('M90 -2 l-12 -6 v12 Z M-24 -84 l-6 12 h12 Z', { san: v.net(truc(v)) })
    const p = new Path2D(); p.moveTo(X(x0), Y(bacHai(x0))); for (let x = x0; x <= x1; x += 0.1) p.lineTo(X(x), Y(bacHai(x)))
    v.n(p, M.tim8, 6)
    NGHIEM.forEach((x, i) => {
      const s = nay(doan(q, 0.45 + i * 0.9, 0.95 + i * 0.9))
      if (s > 0) { v.h(v.e(X(x), Y(0), 8 * s), M.do17, 3); v.chu(String(x).replace('-', '−'), X(x) + (i ? 15 : -15), 21, 17, v.phan ? M.xam13 : M.do7) }
    })
    v.chu('x² − 2x − 3 = 0', 0, 80, 15, v.muc, { font: PHONG_CONG_THUC })
  },
  // Tin học: sắp xếp nổi bọt bằng khối 3D, hai khối đổi chỗ vòng qua nhau
  (v, t) => {
    const { mang, sang, doi } = noiBot(t), vong = Math.sin(doi * Math.PI), w = 23
    v.n('M-88 58 H92', truc(v), 4)
    const khoi = mang.map((so, i) => { const h = sang < 0 ? 0 : i === sang ? 1 : i === sang + 1 ? -1 : 0; return { so, z: h * vong, x: -78 + (i + h * doi) * 32 + h * vong * 5, chon: h !== 0 } }).sort((a, b) => a.z - b.z)
    for (const { so, z, x, chon } of khoi) {
      const h = 18 + so * 19, m = MAU5[so - 1], y = 56 + z * 7
      v.h(`M${x + w} ${y} l9 -8 v${-h} l-9 8 Z`, pha(m, M.cham4, 0.34), 2.4); v.h(`M${x} ${y - h} l9 -8 h${w} l-9 8 Z`, pha(m, M.xam13, 0.5), 2.4)
      v.h(v.r(x, y - h, w, h), m, chon ? 4 : 2.6); v.chu(String(so), x + w / 2, y - 8, 18, so === 2 && !v.phan ? M.vang1 : M.xam13)
    }
  },
]

export function veBongBong(v: But, B: BoCuc, t: number, bat: number): void {
  const { ctx } = v
  B.bong.forEach(([x, y], i) => {
    const q = t - bat - i * BONG_CACH; if (q <= 0) return
    const s = (q > 0.8 ? 1 : 1 - Math.exp(-q * 7) * Math.cos(q * 13)) * B.coBong, yy = y + Math.sin(t * 1.1 + i * 1.3) * 5, m = mauMon()[i]
    if (q < 0.5) { ctx.globalAlpha = 1 - q / 0.5; for (let j = 0; j < 12; j++) { const g = j / 12 * TAU, r1 = 105 + q * 170, r2 = r1 + 22 * (1 - q * 2); v.n(`M${x + Math.cos(g) * r1 * B.coBong} ${y + Math.sin(g) * r1 * B.coBong} L${x + Math.cos(g) * r2 * B.coBong} ${y + Math.sin(g) * r2 * B.coBong}`, MAU5[j % 5], 6) } ctx.globalAlpha = 1 }
    v.trong(() => {
      ctx.translate(x, yy); ctx.scale(s, s); ctx.lineCap = ctx.lineJoin = 'round'
      if (!v.phan) { ctx.fillStyle = mo(M.cham10, 0.16); ctx.fill(v.e(0, 12, 110)) }
      v.t(v.e(0, 0, 108), v.phan ? { san: M.luc2 } : v.tam(-34, -40, 150, M.xam13, M.xam11, M.lam23))
      v.trong(() => { ctx.clip(v.e(0, 0, 100)); v.dam = 0.45; THI_NGHIEM[i](v, q + 0.2); v.dam = 0 })
      ctx.lineWidth = v.phan ? 6 : 10; ctx.strokeStyle = v.net(m); ctx.stroke(v.e(0, 0, 105))
      if (!v.phan) { ctx.lineWidth = 7; ctx.strokeStyle = mo(M.xam13, 0.9); ctx.stroke(new Path2D('M-84 -34 A91 91 0 0 1 -44 -79')); ctx.fillStyle = mo(M.xam13, 0.9); ctx.fill(v.e(-29, -86, 4.5)) }
      const w = TEN[i].length * 15 + 44
      v.h(v.r(-w / 2, 92, w, 45, 22), v.phan ? { san: v.net(m) } : m, 4, m)
      v.chu(TEN[i], 0, 123, 26, v.phan ? M.luc2 : M.xam13)
    })
  })
}

interface Chu { anh: HTMLCanvasElement; tam: number; rong: number; cao: number }
let boChu: { khoa: string; chu: (Chu | null)[] } | null = null
/** Chữ hoa của phông phấn cao gấp rưỡi phông thường, nên thu lại để tên app không chạm mép trên. */
const coTen = (v: But, B: BoCuc): number => B.ten.co * (v.phan ? 0.76 : 1)

/** Vẽ sẵn từng chữ của tên app thành ảnh (viền, bóng, màu), để lúc rơi và nảy chỉ còn dán ảnh. */
function layBoChu(v: But, B: BoCuc): (Chu | null)[] {
  const co = coTen(v, B), khoa = lanPhong() + '|' + v.phan + '|' + co + '|' + B.s.toFixed(3)
  if (boChu?.khoa === khoa) return boChu.chu
  const s = 'Lăng Kính', font = v.phan ? PHONG_PHAN : `'Segoe UI',system-ui,sans-serif`, dam = v.phan ? 700 : 900, { ctx } = v
  ctx.font = `${dam} ${co}px ${font}`
  const tong = ctx.measureText(s).width, le = 24, cao = co * 1.75; let cx = -tong / 2
  const chu = [...s].map((c) => {
    const w = ctx.measureText(c).width, tam = cx + w / 2; cx += w
    if (c === ' ') return null
    const anh = document.createElement('canvas'), rong = w + co * 0.4 + le * 2
    anh.width = Math.ceil(rong * B.s); anh.height = Math.ceil(cao * B.s)
    const g = anh.getContext('2d')!, n = new But(g, v.phan), o = { font, dam }
    g.setTransform(B.s, 0, 0, B.s, 0, 0); g.translate(rong / 2, co * 1.2); g.lineJoin = 'round'
    if (v.phan) { n.chu(c, 4, 5, co, mo(M.xam1, 0.6), o); n.chu(c, 0, 0, co, n.net(MAU5[1]), { ...o, vien: 3, mauVien: n.net(MAU5[1]) }) }
    else {
      n.chu(c, 0, 8, co, M.cham8, { ...o, vien: 22, mauVien: M.cham8 }); n.chu(c, 0, 0, co, M.xam13, { ...o, vien: 22, mauVien: M.cham8 }); n.chu(c, 0, 0, co, M.xam13, { ...o, vien: 9, mauVien: M.xam13 })
      const d = g.createLinearGradient(-tong / 2 - tam, 0, tong / 2 - tam, 0); MAU5.forEach((m, i) => d.addColorStop(i / 4, m)); g.fillStyle = d; g.fillText(c, 0, 0)
    }
    return { anh, tam, rong, cao }
  })
  boChu = { khoa, chu }
  return chu
}

/** Tên app: từng chữ rơi xuống rồi nảy. */
export function veTen(v: But, B: BoCuc, t: number, bat: number): void {
  const { ctx } = v, { x, y } = B.ten, co = coTen(v, B)
  if (t <= bat) return
  layBoChu(v, B).forEach((k, i) => {
    const q = t - bat - i * 0.065
    if (!k || q <= 0) return
    const roi = Math.exp(-q * 6.5) * Math.cos(q * 11)
    v.trong(() => {
      ctx.globalAlpha = kep(q * 6); ctx.translate(x + k.tam, y - roi * 150 + Math.sin(t * 1.5 + i * 0.6) * 2.5 * kep(q - 1)); ctx.rotate(roi * 0.3 * (i % 2 ? 1 : -1))
      ctx.drawImage(k.anh, -k.rong / 2, -co * 1.2, k.rong, k.cao)
    })
  })
  const p = nay(doan(t, bat + 0.75, bat + 1.25))
  if (p > 0) v.trong(() => {
    const f = B.ten.phu, w = f * 17
    ctx.translate(x, y + co * 0.42 + f * 0.7); ctx.scale(p, p)
    v.h(v.r(-w / 2, -f * 0.86, w, f * 1.72, f * 0.86), v.phan ? { san: M.luc2 } : M.xam13, 4, v.phan ? M.xam13 : M.tim5)
    v.chu('Nhìn bài học qua một lăng kính mới', 0, f * 0.33, f * 0.86, v.phan ? M.vang29 : M.cham8, { dam: 700 })
  })
}
