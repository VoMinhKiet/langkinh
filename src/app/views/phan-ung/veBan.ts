// View: vẽ bàn thí nghiệm. Toạ độ theo khung ảo cao 620, thu phóng cho vừa canvas. Mọi quyết định "chất gì, màu gì" nằm ở models/phan-ung/canh.ts.
import type { View } from '../../../engine/models/types.ts'
import { noiTrenNuoc, type Buoc, type Canh, type Khoi, type TrangThai } from '../../models/phan-ung/canh.ts'
import { chiSoDuoi } from '../../models/phan-ung/congThuc.ts'
import type { Chat } from '../../models/phan-ung/chat.ts'
import { DEN, mauHoaChat, pha, rgb, TRANG, type MauVe, type Rgb } from './bangMau.ts'

export interface CanhVe { canh: Canh | null; pha: 'cho' | 'dang-chay' | 'xong'; i: number; them: number; p: number; t: number; dun: boolean }
type C = CanvasRenderingContext2D
interface Ve { ctx: C; m: Record<MauVe, Rgb>; v: View; s: number; W: number; x0: number; x1: number; net: number; muc: string }

const TAU = Math.PI * 2, BAN = 545
const em = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
const doan = (x: number, a: number, b: number) => em((x - a) / (b - a))
/** Số giả ngẫu nhiên cố định theo thứ tự hạt, để hạt không nhảy lung tung giữa hai khung hình. */
const N = new Float32Array(400)
for (let i = 0, a = 7919; i < N.length; i++) { a = (a * 16807) % 2147483647; N[i] = a / 2147483647 }

// ---- Nền phòng ----
function nen({ ctx, m, W }: Ve) {
  ctx.fillStyle = rgb(m.tuong)
  ctx.fillRect(0, 0, W, 620)
  ctx.fillStyle = rgb(pha(m.tuong, m.kinh, 0.25))
  for (let x = W / 2 - 1200; x < W; x += 150) ctx.fillRect(x, 0, 4, BAN)
  for (let y = 95; y < BAN; y += 150) ctx.fillRect(0, y, W, 4)
  ctx.fillStyle = rgb(m.ban)
  ctx.fillRect(0, BAN, W, 80)
  ctx.fillStyle = rgb(m['ban-dam'])
  ctx.fillRect(0, BAN + 22, W, 60)
}

// ---- Dụng cụ ----
interface Ong { x: number; tren: number; day: number; r: number }
const ONG: Ong = { x: 450, tren: 80, day: 408, r: 58 }

function duongOng(ctx: C, { x, tren, day, r }: Ong, k = 0) {
  ctx.beginPath()
  ctx.moveTo(x - r + k, tren)
  ctx.lineTo(x - r + k, day - r)
  ctx.arc(x, day - r, r - k, Math.PI, 0, true)
  ctx.lineTo(x + r - k, tren)
}
function chatLong({ ctx }: Ve, o: Ong, muc: number, mau: Rgb, dac: number, t: number, sui: number) {
  if (muc <= 0) return
  const y = o.day - muc
  ctx.save()
  duongOng(ctx, o, 4)
  ctx.clip()
  ctx.beginPath()
  ctx.moveTo(o.x - o.r, y)
  for (let i = 1; i <= 8; i++) ctx.lineTo(o.x - o.r + (i * o.r) / 4, y + Math.sin(i * 1.3 + t * 5) * 3.5 * sui)
  ctx.lineTo(o.x + o.r, o.day + 5)
  ctx.lineTo(o.x - o.r, o.day + 5)
  ctx.closePath()
  ctx.fillStyle = rgb(mau, dac)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(o.x, y, o.r - 4, 7, 0, 0, TAU)
  ctx.fillStyle = rgb(pha(mau, TRANG, 0.45), 0.8)
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = rgb(pha(mau, DEN, 0.28), 0.6) // viền mặt thoáng, để chất lỏng không màu vẫn thấy được
  ctx.stroke()
  ctx.restore()
}
function kinhOng({ ctx, m, net, muc }: Ve, o: Ong) {
  duongOng(ctx, o)
  ctx.lineWidth = net * 3
  ctx.strokeStyle = muc
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.stroke()
  ctx.beginPath()
  ctx.ellipse(o.x, o.tren, o.r + 5, 9, 0, 0, TAU)
  ctx.fillStyle = rgb(m.kinh, 0.35)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(o.x - o.r * 0.62, o.tren + 26)
  ctx.lineTo(o.x - o.r * 0.62, o.day - o.r * 1.1)
  ctx.lineWidth = o.r * 0.13
  ctx.strokeStyle = rgb(TRANG, 0.7)
  ctx.stroke()
}
function giaDo({ ctx, m, net, muc }: Ve, o: Ong) {
  ctx.lineWidth = net * 3
  ctx.strokeStyle = muc
  ctx.fillStyle = rgb(m.thep)
  const x = o.x - 165
  for (const [a, b, w, h, r] of [[x - 62, BAN - 16, 170, 18, 6], [x - 7, 60, 14, BAN - 76, 5], [x - 14, 172, 165 - o.r + 10, 16, 6]]) {
    ctx.beginPath()
    ctx.roundRect(a, b, w, h, r)
    ctx.fill()
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.roundRect(o.x - o.r - 9, 160, o.r * 2 + 18, 40, 8)
  ctx.fillStyle = rgb(m['ban-dam'], 0.9)
  ctx.fill()
  ctx.stroke()
}
function ngonLua({ ctx, m }: Ve, x: number, y: number, h: number, w: number, ngoai: Rgb, trong: Rgb, t: number, a = 1) {
  const l = Math.sin(t * 11) * w * 0.12, H = h * (1 + Math.sin(t * 17) * 0.05)
  for (const [k, c] of [[1, ngoai], [0.6, trong], [0.3, m['lua-sang']]] as [number, Rgb][]) {
    ctx.beginPath()
    ctx.moveTo(x + l * k, y - H * k)
    ctx.bezierCurveTo(x + w * 0.35 * k, y - H * 0.55 * k, x + w * 0.62 * k, y - H * 0.25 * k, x + w * 0.4 * k, y)
    ctx.quadraticCurveTo(x, y + w * 0.22 * k, x - w * 0.4 * k, y)
    ctx.bezierCurveTo(x - w * 0.62 * k, y - H * 0.25 * k, x - w * 0.3 * k, y - H * 0.5 * k, x + l * k, y - H * k)
    ctx.fillStyle = rgb(c, 0.85 * a)
    ctx.fill()
  }
}
/** Kiềng sắt ba chân kê bình lên trên đèn cồn. */
function kieng({ ctx, m, net, muc }: Ve, x: number, y: number, r: number) {
  for (const [w, mau] of [[14, muc], [14 - net * 4, rgb(m.thep)]] as const) {
    ctx.beginPath()
    ctx.moveTo(x - r + 16, y + 8)
    ctx.lineTo(x - r - 4, BAN - 2)
    ctx.moveTo(x + r - 16, y + 8)
    ctx.lineTo(x + r + 4, BAN - 2)
    ctx.moveTo(x - r, y + 7)
    ctx.lineTo(x + r, y + 7)
    ctx.lineCap = 'round'
    ctx.lineWidth = w
    ctx.strokeStyle = mau
    ctx.stroke()
  }
}
/** Đèn cồn đang cháy. Có mặt trên bàn là cháy, vì chỉ vẽ khi bật Đun nóng. `nhiet` là độ cao ngọn lửa. */
function denCon(g: Ve, x: number, nhiet: number, t: number) {
  const { ctx, m, net, muc } = g
  ctx.beginPath()
  ctx.ellipse(x, BAN - 80 - 44 * nhiet, 74, 58 * nhiet, 0, 0, TAU)
  ctx.fillStyle = rgb(m['lua-vang'], 0.2 + Math.sin(t * 9) * 0.03) // quầng sáng quanh ngọn lửa
  ctx.fill()
  ngonLua(g, x, BAN - 79, 90 * nhiet, 74, m['lua-long'], m['lua-xanh'], t, 0.98)
  ctx.lineWidth = net * 3
  ctx.strokeStyle = muc
  ctx.beginPath()
  ctx.moveTo(x - 16, BAN - 66)
  ctx.quadraticCurveTo(x - 58, BAN - 44, x - 44, BAN - 4)
  ctx.lineTo(x + 44, BAN - 4)
  ctx.quadraticCurveTo(x + 58, BAN - 44, x + 16, BAN - 66)
  ctx.closePath()
  ctx.fillStyle = rgb(m['xanh-nhat'], 0.9)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(x - 13, BAN - 80, 26, 16, 4)
  ctx.fillStyle = rgb(m.thep)
  ctx.fill()
  ctx.stroke()
}

// ---- Chất rắn ----
/** Một mẩu rắn (kim loại, than, đá vôi). `phu` là lớp kim loại khác bám ngoài. */
function mieng(g: Ve, x: number, y: number, c: number, mau: Rgb, hong = 0) {
  if (c <= 0.02) return
  const { ctx, net, muc } = g
  const M = pha(mau, g.m['lua-do'], hong * 0.7)
  ctx.beginPath()
  ctx.moveTo(x - 30 * c, y + 3 * c)
  ctx.lineTo(x - 21 * c, y - 21 * c)
  ctx.lineTo(x + 6 * c, y - 27 * c)
  ctx.lineTo(x + 29 * c, y - 10 * c)
  ctx.lineTo(x + 25 * c, y + 5 * c)
  ctx.closePath()
  ctx.fillStyle = rgb(M)
  ctx.fill()
  ctx.lineWidth = net * 2.5
  ctx.strokeStyle = muc
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x - 17 * c, y - 17 * c)
  ctx.lineTo(x + 5 * c, y - 22 * c)
  ctx.lineWidth = 3.5 * c
  ctx.strokeStyle = rgb(TRANG, 0.65)
  ctx.stroke()
}
/** Đống bột hoặc lớp kết tủa ở đáy; `mau2` là chất rắn thứ hai lẫn vào. */
function lopBot({ ctx }: Ve, o: Ong, cao: number, mau: Rgb, mau2: Rgb | null, a = 1) {
  if (cao <= 0.5 || a <= 0) return
  ctx.save()
  duongOng(ctx, o, 4)
  ctx.clip()
  const y = o.day - cao
  ctx.beginPath()
  ctx.moveTo(o.x - o.r, y + 5)
  ctx.quadraticCurveTo(o.x, y - 7, o.x + o.r, y + 5)
  ctx.lineTo(o.x + o.r, o.day + 4)
  ctx.lineTo(o.x - o.r, o.day + 4)
  ctx.closePath()
  ctx.fillStyle = rgb(mau, a)
  ctx.fill()
  const dam = pha(mau, DEN, 0.22)
  for (let i = 0; i < 46; i++) {
    const hx = o.x + (N[i] * 2 - 1) * o.r, hy = y + 3 + N[i + 60] * cao
    ctx.fillStyle = rgb(mau2 && i % 2 ? mau2 : dam, a * (mau2 && i % 2 ? 1 : 0.45))
    ctx.beginPath()
    ctx.arc(hx, hy, mau2 && i % 2 ? 5 : 2.4, 0, TAU)
    ctx.fill()
  }
  ctx.restore()
}
/** Lớp bạc sáng phủ dần từ đáy lên thành ống, che chất lỏng ở sau. */
function guongBac({ ctx }: Ve, o: Ong, muc: number, mau: Rgb, q: number) {
  if (q <= 0) return
  const cao = (muc + 12) * q
  ctx.save()
  duongOng(ctx, o, 3)
  ctx.clip()
  // các dải sáng tối chạy dọc như mặt kim loại cong
  const dai = [0, 0.14, 0.3, 0.46, 0.6, 0.8, 1], toi = [0.42, 0.12, -0.75, 0.05, 0.3, -0.45, 0.45], g = ctx.createLinearGradient(o.x - o.r, 0, o.x + o.r, 0)
  dai.forEach((x, i) => g.addColorStop(x, rgb(toi[i] < 0 ? pha(mau, TRANG, -toi[i]) : pha(mau, DEN, toi[i]), 0.95)))
  ctx.fillStyle = g
  ctx.fillRect(o.x - o.r, o.day - cao, o.r * 2, cao)
  ctx.restore()
}
/** Hạt kết tủa lơ lửng rồi lắng xuống. */
function hatLang({ ctx }: Ve, o: Ong, muc: number, mau: Rgb, p: number, t: number) {
  if (p <= 0 || p >= 1) return
  const a = Math.min(1, p * 5, (1 - p) * 4)
  ctx.fillStyle = rgb(mau, a)
  for (let i = 0; i < 64; i++) {
    const k = (N[i] + p * (1.2 + N[i + 70])) % 1, x = o.x + (N[i + 140] * 2 - 1) * (o.r - 12) + Math.sin(t * 2 + i) * 3
    const y = o.day - muc + 10 + k * (muc - 24), w = Math.sqrt(Math.max(0, 1 - Math.max(0, (y - (o.day - o.r)) / o.r) ** 2))
    ctx.beginPath()
    ctx.arc(o.x + (x - o.x) * w, y, 2.2 + N[i + 210] * 3, 0, TAU)
    ctx.fill()
  }
}
/** Bọt khí đi lên từ đáy, mạnh lên rồi yếu dần. */
function botKhi({ ctx, m }: Ve, o: Ong, muc: number, mau: Rgb, manh: number, t: number, tuX = 0) {
  if (manh <= 0.02) return
  const n = Math.round(34 * manh)
  ctx.lineWidth = 1.6
  for (let i = 0; i < n; i++) {
    const k = (N[i + 20] + t * (0.55 + N[i + 90] * 0.5)) % 1, r = 2.5 + N[i + 160] * 5 + k * 2
    const x = o.x + tuX + (N[i + 230] * 2 - 1) * (tuX ? 10 + k * 18 : (o.r - 22) * (0.45 + 0.5 * k)) + Math.sin(t * 6 + i) * 2.5, y = o.day - 20 - k * (muc - 24)
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    ctx.fillStyle = rgb(pha(mau, TRANG, 0.45), 0.65)
    ctx.fill()
    ctx.strokeStyle = rgb(pha(mau, m['xanh-lam'], 0.35), 0.75)
    ctx.stroke()
  }
}
/** Khí tỏa lên phía trên mặt chất lỏng và ra khỏi miệng ống. Khí không màu vẽ rất nhạt. */
function khoi({ ctx }: Ve, x: number, y0: number, y1: number, r: number, mau: Rgb, coMau: boolean, a: number, t: number) {
  if (a <= 0.02) return
  for (let i = 0; i < 16; i++) {
    const k = (N[i + 300] + t * 0.28) % 1, y = y0 + (y1 - y0) * k, R = r * (0.35 + 0.5 * k)
    ctx.beginPath()
    ctx.arc(x + Math.sin(t * 1.4 + i * 2.1) * r * 0.45 * (0.4 + k), y, R, 0, TAU)
    ctx.fillStyle = rgb(mau, a * (coMau ? 0.34 : 0.2) * Math.sin(Math.PI * k))
    ctx.fill()
  }
}

// ---- Nhãn ----
function nhan(g: Ve, chu: string, x: number, y: number, canh: 'left' | 'center' | 'right' = 'center', noi?: [number, number]) {
  if (!chu) return
  const { ctx, v, s } = g, p = v.palette, co = Math.max(25, (12.5 * (p.fontPx / 16)) / s)
  ctx.font = `700 ${co}px ${p.font}`
  // nhãn dài quá chỗ trống bên phải thì ngắt làm hai dòng ở chữ "và"
  const ngat = chu.lastIndexOf(' và '), hai = canh === 'left' && ngat > 0 && x + ctx.measureText(chu).width + co * 0.9 > g.x1 - 8
  const d1 = hai ? chu.slice(0, ngat + 3) : chu, d2 = hai ? chu.slice(ngat + 4) : ''
  const rong = Math.max(ctx.measureText(d1).width, hai ? ctx.measureText(d2).width : 0) + co * 0.9, cao = co * (hai ? 2.8 : 1.6)
  let trai = canh === 'left' ? x : canh === 'right' ? x - rong : x - rong / 2
  trai = Math.max(g.x0 + 8, Math.min(g.x1 - rong - 8, trai))
  if (noi) {
    ctx.beginPath()
    ctx.moveTo(noi[0], noi[1])
    ctx.lineTo(noi[0] < trai ? trai : trai + rong, y)
    ctx.lineWidth = g.net * 2
    ctx.strokeStyle = g.muc
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(noi[0], noi[1], 4.5, 0, TAU)
    ctx.fillStyle = g.muc
    ctx.fill()
  }
  ctx.beginPath()
  ctx.roundRect(trai, y - cao / 2, rong, cao, co * 0.8)
  ctx.fillStyle = p.surface
  ctx.fill()
  ctx.lineWidth = g.net * 2
  ctx.strokeStyle = g.muc
  ctx.stroke()
  ctx.fillStyle = p.text
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(d1, trai + co * 0.45, y + co * (hai ? -0.58 : 0.04))
  if (hai) ctx.fillText(d2, trai + co * 0.45, y + co * 0.64)
}

// ---- Chất trong ống ----
const khoiMau = (g: Ve, k: Khoi | undefined): Rgb | null => (k ? g.m[k.mau] : null)
const dac = (mau: string) => (mau === 'khong-mau' ? 0.5 : 0.82)

function trongOng(g: Ve, o: Ong, b: Buoc, p: number, muc: number, t: number, coThem: boolean, chay: boolean) {
  const { m } = g, { tu, den } = b, q = em(p), sui = b.sui && chay ? Math.min(1, p * 8, (1 - p) * 4) : 0
  if (tu.long) {
    const L = pha(m[tu.long], m[den.long ?? tu.long], q)
    chatLong(g, o, muc, L, dac(tu.long) + (dac(den.long ?? tu.long) - dac(tu.long)) * q, t, Math.max(sui, chay && p < 0.2 ? 1 : 0))
  }
  // lớp bột và kết tủa ở đáy
  const lop = (s: TrangThai) => s.ran.filter((k) => k.dang === 'bot' || k.dang === 'ket-tua'), l0 = coThem ? lop(tu) : lop(tu).slice(0, 1), l1 = lop(den)
  const cao = (l: Khoi[]) => (l.length ? (l.some((k) => k.dang === 'ket-tua') ? 44 : 38) + (l.length - 1) * 12 : 0)
  // hai chất rắn lẫn nhau: nền là màu pha, hạt là chất thứ hai
  const tron = (l: Khoi[]) => (l[1] ? pha(m[l[0].mau], m[l[1].mau], 0.45) : khoiMau(g, l[0]))
  const m0 = tron(l0), m1 = tron(l1)
  if (m0 && m1) lopBot(g, o, cao(l0) + (cao(l1) - cao(l0)) * q, pha(m0, m1, q), l1[1] && q > 0.5 ? khoiMau(g, l1[1]) : l0[1] && q < 0.5 ? khoiMau(g, l0[1]) : null)
  else if (m0) lopBot(g, o, cao(l0) * (1 - q), m0, khoiMau(g, l0[1]))
  else if (m1) lopBot(g, o, cao(l1) * doan(p, 0.3, 1), m1, khoiMau(g, l1[1]))
  if (tu.long && chay) for (const k of l1) if (!l0.some((x) => x.id === k.id)) hatLang(g, o, muc, m[k.mau], p, t)
  // mẩu rắn: tan dần, hoặc bị kim loại khác bám
  const nenY = o.day - 14 - (m1 ? cao(l1) * doan(p, 0.3, 1) * 0.55 : m0 ? cao(l0) * 0.55 : 0)
  const mg = coThem ? tu.ran.filter((k) => k.dang === 'mieng') : tu.ran.filter((k) => k.dang === 'mieng').slice(0, 1), bam = den.ran.filter((k) => k.dang === 'bam')
  mg.forEach((k, i) => {
    const con = den.ran.some((x) => x.id === k.id), c = con ? 1 : bam.length ? 1 - 0.4 * q : 1 - q
    if (tu.long && noiTrenNuoc(k)) mieng(g, o.x + Math.sin(t * 5) * 26 * (1 - p), o.day - muc + 4, c * 0.72, m[k.mau])
    else mieng(g, o.x + (mg.length > 1 ? (i ? 20 : -20) : 0), nenY - (tu.long && !con && !bam.length ? sui * (6 + Math.sin(t * 9) * 4) : 0), c, m[k.mau], b.dun && !tu.long ? Math.sin(Math.PI * Math.min(1, p)) : 0)
  })
  if (den.ran.some((k) => k.dang === 'mieng') && !tu.long) for (const k of den.ran) if (k.dang === 'mieng' && !tu.ran.some((x) => x.id === k.id)) mieng(g, o.x + 8, nenY, doan(p, 0.45, 1) * 0.9, m[k.mau])
  if (bam.length) {
    const c = m[bam[0].mau], { ctx } = g
    for (let i = 0; i < 40; i++) {
      const a = doan(p, N[i] * 0.6, N[i] * 0.6 + 0.35)
      if (a <= 0) continue
      const roi = i % 3 === 0, x = o.x + (N[i + 50] * 2 - 1) * (roi ? 38 : 24), y = roi ? o.day - 8 - N[i + 100] * 10 - (1 - a) * 40 : nenY - N[i + 100] * 26 + 3
      ctx.beginPath()
      ctx.arc(x, y, (3 + N[i + 150] * 4) * a, 0, TAU)
      ctx.fillStyle = rgb(i % 4 ? c : pha(c, DEN, 0.25))
      ctx.fill()
    }
  }
  const guong = den.ran.find((k) => k.dang === 'guong')
  if (guong) guongBac(g, o, muc, m[guong.mau], doan(p, 0.1, 0.95))
  if (b.sui && chay) {
    if (tu.long) botKhi(g, o, muc, m[b.sui], sui, t)
    khoi(g, o.x, o.day - Math.max(muc, 40), o.tren - 70, o.r, m[b.sui], b.sui !== 'khong-mau', sui, t)
  }
  // khí có màu còn đọng lại trong ống
  if (den.khi && den.khi !== 'khong-mau') {
    const { ctx } = g
    ctx.save()
    duongOng(ctx, o, 4)
    ctx.clip()
    ctx.fillStyle = rgb(m[den.khi], 0.42 * q)
    ctx.fillRect(o.x - o.r, o.tren, o.r * 2, o.day - o.tren - Math.max(muc, 30))
    ctx.restore()
  }
  if (b.lua && chay) ngonLua(g, o.x, tu.long ? o.day - muc + 4 : nenY - 6, 96 * Math.min(1, p * 6, (1 - p) * 5), 62, m[`lua-${b.lua}`], m['lua-vang'], t)
}

// ---- Chất cho vào ----
const mauLong = (g: Ve, c: Chat): Rgb => g.m[c.id === 'Br2' ? 'nau-do' : c.id === 'NH3' ? 'khong-mau' : c.mau]
function rotVao(g: Ve, c: Chat, k: number, muc: number, o: Ong) {
  const di = doan(k, 0, 0.28) - doan(k, 0.86, 1), do1 = doan(k, 0.24, 0.42) - doan(k, 0.82, 0.92), con = 1 - doan(k, 0.36, 0.84)
  const x = 720 + (o.x + 128 - 720) * di, y = 400 - 330 * di, goc = -1.95 * do1, ong: Ong = { x: 0, tren: -76, day: 84, r: 27 }, { ctx, m, net, muc: vien } = g
  // giá gỗ
  ctx.lineWidth = net * 3
  ctx.strokeStyle = vien
  ctx.fillStyle = rgb(m['ban-dam'])
  for (const yy of [BAN - 92, BAN - 14]) { ctx.beginPath(); ctx.roundRect(650, yy, 140, 14, 4); ctx.fill(); ctx.stroke() }
  for (const xx of [654, 776]) { ctx.beginPath(); ctx.roundRect(xx, BAN - 92, 10, 90, 3); ctx.fill(); ctx.stroke() }
  if (do1 > 0.75 && con > 0.02) {
    ctx.beginPath()
    ctx.moveTo(o.x + 26, y + 8)
    ctx.quadraticCurveTo(o.x + 10, y + 20, o.x + 8, o.day - muc)
    ctx.lineWidth = 9
    ctx.lineCap = 'round'
    ctx.strokeStyle = rgb(pha(mauLong(g, c), m['xanh-lam'], c.mau === 'khong-mau' ? 0.25 : 0), 0.85)
    ctx.stroke()
  }
  ctx.save()
  ctx.translate(x, y + (di > 0 ? 0 : 40))
  ctx.rotate(goc)
  chatLong(g, ong, 104 * con, mauLong(g, c), dac(c.mau), 0, 0)
  kinhOng(g, ong)
  ctx.restore()
}
function thaVao(g: Ve, c: Chat, kh: Khoi | undefined, k: number, o: Ong, muc: number, nguoc: boolean) {
  const { ctx, m, net, muc: vien } = g, mau = m[kh?.mau ?? c.mauRan], bay = doan(k, 0.1, 0.62), roi = doan(k, 0.62, 1)
  // mặt kính đồng hồ đựng chất rắn
  ctx.beginPath()
  ctx.ellipse(710, BAN - 12, 74, 16, 0, 0, TAU)
  ctx.fillStyle = rgb(m.kinh, 0.55)
  ctx.fill()
  ctx.lineWidth = net * 3
  ctx.strokeStyle = vien
  ctx.stroke()
  if (k >= 1) return
  const x = 710 + (o.x - 710) * bay, y = BAN - 24 - (BAN - 24 - 34) * bay + roi * (o.day - 48 - (kh && muc && noiTrenNuoc(kh) ? muc - 18 : 0)), long = c.the === 'l'
  if (kh?.dang === 'mieng') mieng(g, x, y, 1, mau)
  else {
    for (let i = 0; i < 30; i++) {
      const tre = roi > 0 ? Math.max(0, roi - N[i] * 0.3) / Math.max(0.01, 1 - N[i] * 0.3) : 0, yy = roi > 0 ? 34 + (o.day - 48) * tre : y
      ctx.beginPath()
      ctx.arc(x + (N[i + 40] * 2 - 1) * (roi > 0 ? 24 : 36 - N[i + 80] * 14), yy - (roi > 0 ? 0 : N[i + 80] * 18), long ? 8 : 6, 0, TAU)
      ctx.fillStyle = rgb(i % 3 ? mau : pha(mau, DEN, 0.15))
      ctx.fill()
      if (i % 5 === 0) { ctx.lineWidth = net * 1.2; ctx.strokeStyle = rgb(DEN, 0.35); ctx.stroke() }
    }
  }
  if (!nguoc && roi > 0.75) khoi(g, o.x, o.day - muc, o.day - muc - 40, 20, TRANG, true, 1 - roi, k * 6)
}
/** Bình khí bên phải và ống dẫn. `toi` là điểm cuối ống dẫn. */
function binhGas(g: Ve, c: Chat, toiX: number, toiY: number, qua: number) {
  const { ctx, m, net, muc } = g, mau = m[c.mau], nhat = c.mau === 'khong-mau'
  ctx.lineJoin = ctx.lineCap = 'round'
  for (const [w, st] of [[13, muc], [13 - net * 5, rgb(pha(m.kinh, TRANG, 0.5))]] as [number, string][]) {
    ctx.beginPath()
    ctx.moveTo(735, 372)
    ctx.lineTo(735, qua)
    ctx.lineTo(toiX, qua)
    ctx.lineTo(toiX, toiY)
    ctx.lineWidth = w
    ctx.strokeStyle = st
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.moveTo(718, 372)
  ctx.lineTo(752, 372)
  ctx.lineTo(752, 412)
  ctx.lineTo(808, BAN - 26)
  ctx.quadraticCurveTo(814, BAN - 4, 792, BAN - 4)
  ctx.lineTo(678, BAN - 4)
  ctx.quadraticCurveTo(656, BAN - 4, 662, BAN - 26)
  ctx.lineTo(718, 412)
  ctx.closePath()
  ctx.fillStyle = rgb(pha(mau, TRANG, nhat ? 0.4 : 0.1), 0.85)
  ctx.fill()
  ctx.lineWidth = net * 3
  ctx.strokeStyle = muc
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(712, 360, 46, 20, 5)
  ctx.fillStyle = rgb(m['ban-dam'])
  ctx.fill()
  ctx.stroke()
}

// ---- Bình kín chứa khí ----
function binhKin(g: Ve, c: CanhVe, b: Buoc, chay: boolean) {
  const { ctx, m, net, muc } = g, canh = c.canh!, x = 420, r = 150, tren = 205, day = c.dun ? BAN - 122 : BAN - 4, q = em(c.p), haiKhi = canh.them?.the === 'k' || canh.them?.id === 'H2O'
  const kSan = canh.san.mau, k0 = haiKhi ? c.them : 1, dau = b.tu.khi ? m[b.tu.khi] : m['khong-mau'], san = c.i === 0 ? pha(m[canh.san.the === 'k' ? kSan : 'khong-mau'], dau, haiKhi ? k0 : 0) : dau
  const cuoi = b.den.khi ? m[b.den.khi] : m['khong-mau'], mau = pha(san, cuoi, q), coMau = (s: string | null) => s !== null && s !== 'khong-mau'
  const damTu = coMau(b.tu.khi) ? 0.6 : 0.28, damDen = coMau(b.den.khi) ? 0.6 : 0.22
  if (haiKhi) binhGas(g, canh.them!, x + 78, tren + 60, tren - 88)
  if (c.dun) {
    denCon(g, x, 0.72, c.t)
    kieng(g, x, day, r + 14)
  }
  const than = () => {
    ctx.beginPath()
    ctx.moveTo(x - r, tren + 26)
    ctx.quadraticCurveTo(x - r, tren, x - r + 34, tren)
    ctx.lineTo(x + r - 34, tren)
    ctx.quadraticCurveTo(x + r, tren, x + r, tren + 26)
    ctx.lineTo(x + r, day - 24)
    ctx.quadraticCurveTo(x + r, day, x + r - 24, day)
    ctx.lineTo(x - r + 24, day)
    ctx.quadraticCurveTo(x - r, day, x - r, day - 24)
    ctx.closePath()
  }
  than()
  ctx.fillStyle = rgb(mau, damTu + (damDen - damTu) * q)
  ctx.fill()
  ctx.save()
  than()
  ctx.clip()
  if (chay) for (let i = 0; i < 12; i++) {
    ctx.beginPath()
    ctx.arc(x + Math.sin(c.t * 0.9 + i * 1.7) * r * 0.75, tren + 60 + ((N[i] + c.t * 0.12) % 1) * (day - tren - 60), 34 + N[i + 9] * 26, 0, TAU)
    ctx.fillStyle = rgb(mau, 0.12)
    ctx.fill()
  }
  const bui = b.den.ran.filter((k) => !b.tu.ran.some((z) => z.id === k.id)), nuoc = b.nhan.khi === 'hơi nước' || b.pu?.phai.some((z) => z.chat.id === 'H2O')
  if (bui.length) {
    const cao = 30 * doan(c.p, 0.3, 1)
    const mb = m[bui[0].mau]
    ctx.beginPath()
    ctx.moveTo(x - r, day)
    ctx.quadraticCurveTo(x, day - cao * 2, x + r, day)
    ctx.fillStyle = rgb(mb)
    ctx.fill()
    ctx.lineWidth = net * 1.5
    ctx.strokeStyle = rgb(DEN, 0.35)
    ctx.stroke()
    if (chay) { ctx.fillStyle = rgb(pha(mb, DEN, 0.08), Math.min(1, c.p * 4, (1 - c.p) * 4)); for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(x + (N[i] * 2 - 1) * r * 0.9, tren + 90 + ((N[i + 60] + c.t * 0.3) % 1) * (day - tren - 90), 2 + N[i + 120] * 3, 0, TAU); ctx.fill() } }
  }
  if (nuoc) for (let i = 0; i < 26; i++) {
    const a = doan(c.p, 0.4 + N[i] * 0.4, 1)
    ctx.beginPath()
    ctx.arc(x + (i % 2 ? 1 : -1) * (r - 8 - N[i + 30] * 26), tren + 40 + N[i + 60] * (day - tren - 80), (3 + N[i + 90] * 4) * a, 0, TAU)
    ctx.fillStyle = rgb(pha(m['xanh-lam'], TRANG, 0.45), 0.8)
    ctx.fill()
  }
  if (haiKhi && chay && c.them < 1) khoi(g, x + 78, tren + 70, tren + 210, 60, m[canh.them!.mau], coMau(canh.them!.mau), 1, c.t)
  ctx.restore()
  // muôi đốt mang chất rắn
  if (!haiKhi && canh.them) {
    const xuong = em(c.them), y = 150 + (c.dun ? 190 : 250) * xuong, xx = x + (c.pha === 'cho' ? 0 : 0), kh = c.i === 0 ? b.tu.ran[0] : undefined
    ctx.beginPath()
    ctx.moveTo(xx + 34, y - 190)
    ctx.lineTo(xx + 34, y - 4)
    ctx.lineWidth = 7
    ctx.strokeStyle = rgb(m.thep)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(xx, y, 44, 12, 0, 0, Math.PI)
    ctx.closePath()
    ctx.fillStyle = rgb(m.thep)
    ctx.fill()
    ctx.lineWidth = net * 2.5
    ctx.strokeStyle = muc
    ctx.stroke()
    const con = b.den.ran.some((z) => z.id === kh?.id) ? 1 : 1 - q, hong = b.dun || c.dun ? (chay ? 1 : 0.5) : 0
    if (kh?.dang === 'mieng') mieng(g, xx, y - 1, con, m[kh.mau], hong * (chay ? 1 : 0))
    else if (kh) for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(xx + (N[i] * 2 - 1) * 32, y - 4 - N[i + 30] * 14, 5.5 * con, 0, TAU); ctx.fillStyle = rgb(i % 3 ? m[kh.mau] : pha(m[kh.mau], DEN, 0.15)); ctx.fill() }
    if (b.lua && chay && c.them >= 1) ngonLua(g, xx, y - 8, 120 * Math.min(1, c.p * 8, (1 - c.p) * 4), 80, m[`lua-${b.lua}`], m['lua-vang'], c.t)
  } else if (b.lua && chay && c.them >= 1) ngonLua(g, x, day - 80, 150 * Math.min(1, c.p * 9, (1 - c.p) * 4), 120, m[`lua-${b.lua}`], m['lua-xanh'], c.t)
  than()
  ctx.lineWidth = net * 3.5
  ctx.strokeStyle = muc
  ctx.stroke()
  ctx.beginPath()
  ctx.roundRect(x - r + 20, tren - 15, r * 2 - 40, 18, 7)
  ctx.fillStyle = rgb(m.kinh, 0.9)
  ctx.fill()
  ctx.lineWidth = net * 3
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x - r + 22, tren + 44)
  ctx.lineTo(x - r + 22, day - 60)
  ctx.lineWidth = 9
  ctx.strokeStyle = rgb(TRANG, 0.7)
  ctx.stroke()
  // nhãn
  const xong = c.pha === 'xong'
  if (!xong) {
    if (c.i === 0 && c.p < 0.12) nhan(g, canh.san.id === 'H2O' ? 'hơi nước' : `${canh.san.the === 'k' ? 'khí ' : ''}${chiSoDuoi(canh.san.ct)}`, x - r - 16, 330, 'right', [x - r + 40, 330])
    if (canh.them && c.them < 0.5) nhan(g, canh.them.id === 'H2O' ? 'hơi nước' : chiSoDuoi(canh.them.ct), haiKhi ? 735 : x + 74, haiKhi ? 470 : 110, haiKhi ? 'center' : 'left')
  } else {
    nhan(g, b.nhan.khi, x + r + 34, 300, 'left', [x + r - 46, 320])
    nhan(g, b.nhan.ran, x + r + 34, 470, 'left', [bui.length ? x + 60 : x + 20, bui.length ? day - 14 : c.dun ? 336 : 392])
  }
}

/** Vẽ một khung hình của bàn thí nghiệm. */
export function veBan(ctx: C, v: View, c: CanhVe): void {
  const s = Math.min(v.height / 620, v.width / 800), W = v.width / s, lech = (W - 900) / 2
  const g: Ve = { ctx, m: mauHoaChat(ctx), v, s, W, x0: -lech, x1: W - lech, net: v.palette.line, muc: v.palette.ink }
  ctx.save()
  ctx.scale(s, s)
  ctx.translate(0, (v.height / s - 620) * 0.5)
  // phần dư trên dưới (màn hình cao) tô tiếp màu tường và mặt bàn
  const du = (v.height / s - 620) / 2
  if (du > 0) { ctx.fillStyle = rgb(g.m.tuong); ctx.fillRect(0, -du - 1, W, du + 2); ctx.fillStyle = rgb(g.m['ban-dam']); ctx.fillRect(0, 619, W, du + 2) }
  nen(g)
  ctx.translate(lech, 0)
  const chay = c.pha === 'dang-chay', canh = c.canh
  if (!canh) {
    if (c.dun) denCon(g, ONG.x, 1, c.t)
    giaDo(g, ONG)
    kinhOng(g, ONG)
    ctx.restore()
    return
  }
  const b = canh.buoc[Math.min(c.i, canh.buoc.length - 1)]
  if (canh.cach === 'binh-khi') binhKin(g, c, b, chay)
  else {
    const o = ONG, uot = b.tu.long !== null, suc = canh.cach === 'suc-khi', themLong = canh.cach === 'rot-long'
    const muc = uot ? 118 + (themLong ? 62 * doan(c.them, 0.42, 0.86) : 0) : 0, coThem = c.them >= 1
    giaDo(g, o)
    if (c.dun) denCon(g, o.x, 1, c.t)
    if (suc) binhGas(g, canh.them!, o.x + 30, o.day - 42, 36)
    // trước khi cho chất thứ hai vào, trong ống chỉ có chất thứ nhất
    if (coThem || !canh.them) trongOng(g, o, b, c.p, muc, c.t, true, chay)
    else {
      const rieng: TrangThai = { long: b.tu.long && !themLong ? (canh.san.mau !== 'khong-mau' && canh.san.the !== 'r' ? b.tu.long : 'khong-mau') : b.tu.long, ran: b.tu.ran.filter((k) => k.id === canh.san.id), khi: null }
      if (uot) {
        const goc = pha(mauLong(g, canh.san), g.m[canh.san.the === 'dd' && canh.san.mau !== 'khong-mau' ? canh.san.mau : 'khong-mau'], canh.san.the === 'dd' ? 1 : 0)
        chatLong(g, o, muc, themLong ? pha(goc, g.m[b.tu.long!], doan(c.them, 0.42, 0.95)) : g.m[rieng.long!], dac(rieng.long!), c.t, chay && c.them > 0.45 ? 0.7 : 0)
      } else trongOng(g, o, { ...b, tu: rieng, den: rieng, sui: null, lua: null }, 0, 0, c.t, false, false)
    }
    if (themLong) rotVao(g, canh.them!, c.them, muc, o)
    else if (canh.them && !suc) thaVao(g, canh.them, b.tu.ran.find((k) => k.id === canh.them!.id), c.them, o, muc, !uot)
    if (suc && chay && c.i === 0) botKhi(g, o, muc, g.m[canh.them!.mau], Math.min(0.55, c.them), c.t, 30)
    kinhOng(g, o)
    if (c.pha !== 'xong') {
      if (c.i === 0 && c.p < 0.12) nhan(g, chiSoDuoi(canh.san.ct) + (canh.san.id.endsWith('-dac') ? ' đặc' : ''), o.x - o.r - 26, 330, 'right', [o.x - o.r + 22, uot ? 350 : 388])
      if (canh.them && c.them < 0.2) nhan(g, chiSoDuoi(canh.them.ct) + (canh.them.id.endsWith('-dac') ? ' đặc' : ''), suc ? 735 : themLong ? 720 : 710, suc ? 475 : themLong ? 290 : BAN - 70)
    } else {
      const X = o.x + o.r + (suc ? 10 : 40)
      nhan(g, b.nhan.khi, X, 112, 'left', [o.x + 18, 128])
      nhan(g, b.nhan.long, X, 258, 'left', [o.x + 30, o.day - muc + 34])
      nhan(g, b.nhan.ran, X, b.den.long ? 352 : 330, 'left', [o.x + 22, o.day - 20])
    }
  }
  ctx.restore()
}
