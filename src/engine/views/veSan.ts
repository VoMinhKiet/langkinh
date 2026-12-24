// Sân khấu nhỏ: mỗi cảnh là một danh sách vật có tên, vị trí theo tỉ lệ khung. Hai cảnh liền nhau thì vật cùng tên tự trượt từ chỗ cũ tới chỗ mới.
// Chỉ có hình học và màu; chữ do model của từng bài đưa vào.
import type { DiemVe, Palette, View } from '../models/types.ts'
import { BIEU_TUONG, dayBieuTuong, veBieuTuong, type TenBieuTuong } from './bieuTuong.ts'
import { drawArrow, mauChu, phaMau, rongChu } from './drawing.ts'
import type { NetMat } from './nhanVat.ts'
import { mauToi } from './khoi3d.ts'
import { giaySang } from './veKhoiXien.ts'
import { MAU_AO, veBanNho, veDau, veDauDungSai, veDienThoai, veKhoa, veLaptop, veLoiThoai, veMayChu, veMayTinh, veRobot, veRouter, veSwitch, veTep, veThu, veThuMuc } from './veDoVat.ts'
import { veBangNho, type BangNho } from './veBangNho.ts'
import { chuaNut, chuVua, coTo, nenPhang, ngatDong, phongChu, phongMa, PHONG_MA, veKhung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
export type MauVat = 'red' | 'blue' | 'green' | 'yellow' | 'accent' | 'particle2' | 'surface' | 'grid' | 'sky' | 'muted'
/** ban0–ban2: bạn nhỏ đứng; dau0–dau2: chỉ cái đầu; o: thẻ chữ nhật có chữ; tron: hình tròn có chữ. */
export type HinhVat = TenBieuTuong | 'ban0' | 'ban1' | 'ban2' | 'dau0' | 'dau1' | 'dau2' | 'mayTinh' | 'laptop' | 'dienThoai' | 'mayChu' | 'router' | 'switch' | 'robot' | 'tep' | 'thuMuc' | 'khoa' | 'moKhoa' | 'thu' | 'dung' | 'sai' | 'o' | 'tron'

export interface Vat {
  /** Tên riêng: cùng tên ở hai cảnh là cùng một vật. */
  k: string
  hinh: HinhVat
  /** Tâm, theo tỉ lệ bề rộng và chiều cao khung (0–1). */
  x: number
  y: number
  /** Độ lệch thêm so với (x, y), theo cạnh chuẩn S: để cụm nhiều vật (lưới ô) không bị kéo giãn khi khung rộng. */
  dx?: number
  dy?: number
  /** Nửa cỡ, theo cạnh chuẩn S của khung (khoảng bằng chiều cao). */
  r: number
  /** Chữ dưới vật. */
  nhan?: string
  /** Đặt nhãn phía trên vật, khi phía dưới có trục số hoặc chữ khác. */
  nhanTren?: boolean
  /** Đặt nhãn bên phải vật, căn giữa theo chiều dọc: tên tệp trong cây thư mục, dòng chú thích. */
  nhanBen?: boolean
  net?: NetMat | null
  /** Độ đậm, 0–1. */
  mo?: number
  mau?: MauVat
  /** Quầng vàng làm nổi vật. */
  noi?: boolean
  /** Chữ trong thẻ `o`, `tron`. Có \n thì xuống hàng. */
  chu?: string
  /** Bề ngang thẻ `o` so với chiều cao (mặc định 2). */
  rong?: number
  /** Bề ngang thẻ `o` không nhỏ hơn tỉ lệ này của bề rộng khung, để khung rộng và thấp (máy chiếu) thẻ vẫn đủ chỗ cho chữ. */
  rk?: number
  /** Chữ kiểu mã. */
  ma?: boolean
  /** Vật mới hiện ra thì đi từ chỗ của vật có tên này. */
  tu?: string
}
export interface NoiVat {
  a: string
  b: string
  mui?: boolean
  dut?: boolean
  dam?: boolean
  mau?: MauVat
  chu?: string
  /** Đi xuống rồi rẽ ngang như nhánh cây thư mục, không đi chéo. */
  gap?: boolean
}
export interface ChuSan {
  chu: string
  x: number
  y: number
  /** Bề rộng tối đa, theo tỉ lệ khung. */
  w?: number
  /** Cỡ so với cỡ chữ chuẩn. */
  co?: number
  dam?: boolean
  mau?: MauVat
  /** Có khung nền màu này. */
  nen?: MauVat
  trai?: boolean
  ma?: boolean
}
export interface ThoaiSan {
  /** Vật đang nói. */
  k: string
  chu: string
  x: number
  y: number
  w: number
}
export interface San {
  vat: readonly Vat[]
  noi?: readonly NoiVat[]
  chu?: readonly ChuSan[]
  thoai?: readonly ThoaiSan[]
  /** Bảng nhỏ đặt trong một ô chữ nhật (tỉ lệ khung, x y là góc trên bên trái). */
  bang?: readonly (BangNho & { x: number; y: number; w: number; h: number })[]
  /** Nét vẽ riêng của bài, nằm dưới các vật. `p` đổi tỉ lệ khung thành pixel, `s` là cạnh chuẩn. */
  rieng?(ctx: Ctx, p: (x: number, y: number) => readonly [number, number], s: number, c: Palette, co: number): void
  /** Chừa hàng nút ở trên cả khi chỉ mở một hình (cảnh có vật nằm sát góc trên bên phải). */
  chua?: boolean
  /** Phông nền bỏ đồ trang trí, cho cảnh kín vật hoặc có tấm bảng to. */
  vang?: boolean
  /** Mặt đất bắt đầu từ tỉ lệ này của chiều cao. */
  dat?: number
}

const laBan = (h: string): boolean => /^ban\d$/.test(h)
/** Hàng nút chừa ở lần vẽ gần nhất, để bấm trên hình khớp với chỗ đã vẽ. */
let trenVe = 0
const khungSan = (w: number, h: number, tren: number) => ({ s: Math.min(w * 0.62, h - tren), tren, w, h: h - tren })
const rongThe = (v: Vat, g: { s: number; w: number }) => Math.max(v.rong ?? 2, v.rk ? (v.rk * g.w) / (2 * v.r * g.s) : 0)
const lerp = (a: number, b: number, u: number) => a + (b - a) * u

/** Mép dưới của từng đồ vật so với tâm, theo nửa cỡ r. Biểu tượng nhỏ thì đo từ nét vẽ. */
const DAY_VAT: Partial<Record<HinhVat, number>> = { mayTinh: 1.04, laptop: 0.64, router: 0.53, switch: 0.38, robot: 0.8, thuMuc: 0.7, thu: 0.66, o: 1.1, dau0: 0.9, dau1: 0.9, dau2: 0.9 }
const dayVat = (v: Vat): number => Math.max(v.noi ? 1.28 : 0, DAY_VAT[v.hinh] ?? (v.hinh in BIEU_TUONG ? dayBieuTuong(v.hinh as TenBieuTuong) : 1.02))
/** Khoảng từ tâm vật xuống mép trên của nhãn. Các vật đứng cùng hàng thì nhãn cùng thẳng một hàng, dù vật cao thấp khác nhau. */
function choNhan(san: San, g: { s: number; h: number }, co: number): Map<string, number> {
  const ds = san.vat.filter((v) => v.nhan && !v.nhanTren && !v.nhanBen).map((v) => {
    const y = v.y * g.h + (v.dy ?? 0) * g.s
    return { k: v.k, y, day: y + dayVat(v) * v.r * g.s }
  })
  return new Map(ds.map((v) => [v.k, Math.max(...ds.filter((t) => Math.abs(t.y - v.y) < g.h * 0.03 && t.day - v.day < co * 2).map((t) => t.day)) - v.y]))
}

/** Chữ trong thẻ: một dòng mà phải thu nhỏ nhiều thì xuống hai dòng cho chữ to hơn. */
function xepChuThe(ctx: Ctx, v: Vat, w: number, r: number, co: number, c: Palette): string[] {
  const chu = v.chu ?? ''
  if (v.ma || chu.includes('\n') || !chu.includes(' ')) return chu.split('\n')
  const co_ = (n: number) => Math.min(co * 1.15, (r * 1.7) / n / 1.2)
  phongChu(ctx, c, co_(1), true)
  const mot = Math.min(1, (w - co_(1) * 0.7) / rongChu(ctx, chu)) * co_(1)
  phongChu(ctx, c, co_(2), true)
  const hai = ngatDong(ctx, chu, w - co_(2) * 0.7)
  return hai.length === 2 && co_(2) > mot * 1.12 ? hai : [chu]
}
function veVat(ctx: Ctx, v: Vat, x: number, y: number, r: number, co: number, c: Palette): void {
  let mau = v.mau ? c[v.mau] : undefined
  const net = v.net === undefined ? 'vui' : v.net
  const h = v.hinh
  if (laBan(h)) {
    const n = Number(h[3])
    return veBanNho(ctx, x, y + r, r * 2, r * 1.02, mau ?? c[MAU_AO[(n * 2 + 1) % MAU_AO.length]], net ?? 'vui', c, n)
  }
  if (/^dau\d$/.test(h)) return veDau(ctx, x, y, r * 0.9, net ?? 'vui', c, Number(h[3]))
  switch (h) {
    case 'mayTinh': return veMayTinh(ctx, x, y, r, net, c, mau)
    case 'laptop': return veLaptop(ctx, x, y, r, net, c, mau)
    case 'dienThoai': return veDienThoai(ctx, x, y, r, net, c, mau)
    case 'mayChu': return veMayChu(ctx, x, y, r, net, c, mau)
    case 'router': return veRouter(ctx, x, y, r, net, c, mau)
    case 'switch': return veSwitch(ctx, x, y, r, c, mau)
    case 'robot': return veRobot(ctx, x, y, r, net ?? 'vui', c, mau)
    case 'tep': return veTep(ctx, x, y, r, c, mau)
    case 'thuMuc': return veThuMuc(ctx, x, y, r, c, mau)
    case 'thu': return veThu(ctx, x, y, r, c, mau)
    case 'khoa': return veKhoa(ctx, x, y, r, true, c, mau)
    case 'moKhoa': return veKhoa(ctx, x, y, r, false, c, mau)
    case 'dung': return veDauDungSai(ctx, x, y, r, true, c)
    case 'sai': return veDauDungSai(ctx, x, y, r, false, c)
    case 'tron': {
      if (mau) c = giaySang(ctx, c)
      if (v.mau) mau = c[v.mau]
      ctx.fillStyle = phaMau(ctx, c.surface, mau ?? c.surface, 0.5)
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2.2 * c.line
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      if (v.chu) {
        ctx.fillStyle = c.text
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        chuVua(ctx, v.chu, x, y + r * 0.05, r * 1.7, Math.min(r * 1.05, co * 1.6), v.ma ? PHONG_MA : c.font, true)
      }
      return
    }
    case 'o': {
      const w = r * 2 * (v.rong ?? 2)
      if (mau && mau !== c.surface && mau !== c.muted) c = giaySang(ctx, c) // thẻ có màu luôn là giấy sáng, nổi lên trên phông tối
      if (v.mau) mau = c[v.mau]
      // Thẻ dày như miếng gỗ: cạnh dưới sẫm, mặt trên có vệt sáng.
      const [bo, day, nen] = [Math.min(r * 0.35, 12), Math.min(r * 0.16, 6 * c.line), phaMau(ctx, c.surface, mau ?? c.surface, 0.42)]
      veKhung(ctx, x - w / 2, y - r + day, w, r * 2, bo, phaMau(ctx, mau && mau !== c.surface ? mau : c.grid, c.ink, 0.28), c.ink, 2 * c.line)
      veKhung(ctx, x - w / 2, y - r, w, r * 2, bo, nen, c.ink, 2 * c.line)
      veKhung(ctx, x - w / 2 + bo * 0.6, y - r + 2.4 * c.line, w - bo * 1.2, 2.6 * c.line, 2, phaMau(ctx, nen, c.surface, 0.6), null)
      const dong = xepChuThe(ctx, v, w, r, co, c)
      ctx.fillStyle = c.text
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const cd = Math.min(co * 1.15, (r * 1.7) / dong.length / 1.2)
      dong.forEach((d, i) => chuVua(ctx, d, x, y + (i - (dong.length - 1) / 2) * cd * 1.25 + cd * 0.04, w - cd * 0.7, cd, v.ma ? PHONG_MA : c.font, true))
      return
    }
    default:
      if (h in BIEU_TUONG) veBieuTuong(ctx, h as TenBieuTuong, x, y, r, c)
  }
}

/** Vẽ cảnh `b` khi các vật mới đi được `u` phần đường từ cảnh trước `a`. Chữ, dây nối và bảng là của cảnh `b` ngay từ đầu, cho khớp lời kể. */
export function veSan(ctx: Ctx, view: View, a: San, b: San = a, u = 1): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view, b.vang)
  const tren = view.haiHinh ? chuaNut(view) * 0.8 : a.chua ? chuaNut(view) : 0
  if (!view.nhap) trenVe = tren
  const g = khungSan(w, h, tren)
  const co = coTo(view)
  ctx.save()
  if (a.dat !== undefined) {
    const y = g.tren + a.dat * g.h
    ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.75)
    ctx.fillRect(0, y, w, h - y)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  const canhVe = b
  if (canhVe.rieng) {
    ctx.save()
    canhVe.rieng(ctx, (x, y) => [x * g.w, g.tren + y * g.h], g.s, c, co)
    ctx.restore()
  }
  for (const t of canhVe.bang ?? []) veBangNho(ctx, { x: t.x * g.w, y: g.tren + t.y * g.h, w: t.w * g.w, h: t.h * g.h }, t, c, co)
  // Vị trí đang có của từng vật.
  const ma = new Map(a.vat.map((v) => [v.k, v]))
  const mb = new Map(b.vat.map((v) => [v.k, v]))
  /** Thẻ có `rk` thì nới bề ngang theo khung. */
  const noi_ = (v: Vat): Vat => (v.rk ? { ...v, rong: rongThe(v, g) } : v)
  const cho = new Map<string, { v: Vat; x: number; y: number; r: number; mo: number }>()
  const [nhanA, nhanB] = [choNhan(a, g, co), a === b ? null : choNhan(b, g, co)]
  /** Các dòng nhãn của một vật và chỗ đặt: giữa dòng đầu ở (x, y), rộng `w`, cách nhau `cao`. */
  const nhanCua = ({ v, x, y, r }: { v: Vat; x: number; y: number; r: number }) => {
    if (!v.nhan) return null
    phongChu(ctx, c, co, true)
    const dong = v.nhan.split('\n')
    const rong = Math.max(...dong.map((d) => rongChu(ctx, d)))
    const [ka, kb] = [nhanA.get(v.k), (nhanB ?? nhanA).get(v.k)]
    const cach = lerp(ka ?? kb ?? r, kb ?? ka ?? r, u) + co * 0.9
    // Nhãn ở sát đáy hay sát mép khung thì lùi vào cho khỏi bị cắt.
    if (v.nhanBen) return { dong, cao: co * 1.2, w: rong, y: y - ((dong.length - 1) * co * 1.2) / 2 + co * 0.04, x: x + r * 1.3 + co * 0.35 + rong / 2 }
    const yN = v.nhanTren ? y - r - co * 0.95 : Math.min(y + cach, h - co * (0.7 + (dong.length - 1) * 1.2))
    return { dong, cao: co * 1.2, w: rong, y: yN, x: rong + 10 > w ? w / 2 : Math.max(rong / 2 + 5, Math.min(w - rong / 2 - 5, x)) }
  }
  /** Dây đi từ tâm vật xuyên qua nhãn của chính vật đó: quãng phải bỏ để dây bắt đầu từ mép dưới của nhãn. */
  const quaNhan = (p: { v: Vat; x: number; y: number; r: number }, ux: number, uy: number): number => {
    const n = uy > 0.2 && !p.v.nhanTren && !p.v.nhanBen ? nhanCua(p) : null
    if (!n) return 0
    const t = (n.y + (n.dong.length - 1) * n.cao + co * 0.75 - p.y) / uy
    return Math.abs(p.x + ux * t - n.x) < n.w / 2 + 6 ? t : 0
  }
  const px = (v: Vat) => ({ x: v.x + ((v.dx ?? 0) * g.s) / g.w, y: v.y + ((v.dy ?? 0) * g.s) / g.h, r: v.r })
  const dat = (v: Vat, p: { x: number; y: number; r: number }, mo: number) => {
    const t = noi_(v)
    const r = p.r * g.s
    let x = p.x * g.w
    // Vật ở sát mép khung hẹp thì lùi vào, để cả thẻ rộng lẫn quầng nổi quanh vật không bị cắt.
    const nua = v.hinh === 'o' ? r * (t.rong ?? 2) + 5 : r * 1.28 + 4
    if (nua && nua * 2 < w && p.x > 0 && p.x < 1) x = Math.max(nua, Math.min(w - nua, x))
    cho.set(v.k, { v: t, x, y: g.tren + p.y * g.h, r, mo })
  }
  for (const v of a.vat) {
    const n = mb.get(v.k)
    const [p, q] = [px(v), n ? px(n) : null]
    if (!n || !q) dat(v, p, (v.mo ?? 1) * (1 - u))
    else dat(u < 0.3 ? { ...n, chu: v.chu, hinh: v.hinh } : n, { x: lerp(p.x, q.x, u), y: lerp(p.y, q.y, u), r: lerp(p.r, q.r, u) }, lerp(v.mo ?? 1, n.mo ?? 1, u))
  }
  if (u > 0) {
    for (const n of b.vat) {
      if (ma.has(n.k)) continue
      const goc = px(n.tu ? (ma.get(n.tu) ?? n) : n)
      const q = px(n)
      dat(n, { x: lerp(goc.x, q.x, u), y: lerp(goc.y, q.y, u), r: n.r * (0.6 + 0.4 * u) }, (n.mo ?? 1) * Math.min(1, u * 1.6))
    }
  }
  const canh = b
  // Dây nối ở dưới cùng.
  for (const d of canh.noi ?? []) {
    const [p, q] = [cho.get(d.a), cho.get(d.b)]
    if (!p || !q) continue
    const dai = Math.hypot(q.x - p.x, q.y - p.y)
    if (dai < 4) continue
    const [ux, uy] = [(q.x - p.x) / dai, (q.y - p.y) / dai]
    const rongCua = (v: { v: Vat; r: number }) => (v.v.hinh === 'o' ? Math.min(v.r / Math.max(0.01, Math.abs(uy)), (v.r * (v.v.rong ?? 2)) / Math.max(0.01, Math.abs(ux))) : v.r * (v.v.noi ? 1.36 : 1.08))
    const [k1, k2] = [Math.max(d.mui ? rongCua(p) + 4 : 0, quaNhan(p, ux, uy)), Math.max(d.mui ? rongCua(q) + 5 : 0, quaNhan(q, -ux, -uy))]
    if (k1 + k2 > dai - 6) continue
    ctx.globalAlpha = Math.min(p.mo, q.mo)
    const [x1, y1, x2, y2] = [p.x + ux * k1, p.y + uy * k1, q.x - ux * k2, q.y - uy * k2]
    const mau = d.mau ? c[d.mau] : c.ink
    if (d.gap) {
      ctx.strokeStyle = mau
      ctx.lineWidth = 2 * c.line
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x, q.y)
      ctx.lineTo(q.x, q.y)
      ctx.stroke()
    } else if (d.mui && !d.dut) drawArrow(ctx, x1, y1, x2, y2, mau, (d.dam ? 5 : 3) * c.line)
    else {
      ctx.strokeStyle = mau
      ctx.lineWidth = (d.dam ? 5 : 2.6) * c.line
      ctx.setLineDash(d.dut ? [7, 6] : [])
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      ctx.setLineDash([])
    }
    if (d.chu) {
      const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2]
      phongChu(ctx, c, co * 0.95, true)
      const wc = rongChu(ctx, d.chu) + co * 0.8
      veKhung(ctx, mx - wc / 2, my - co * 0.75, wc, co * 1.5, co * 0.5, c.surface, c.ink, 1.5 * c.line)
      ctx.fillStyle = c.text
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(d.chu, mx, my + co * 0.04)
    }
  }
  for (const vat of cho.values()) {
    const { v, x, y, r, mo } = vat
    if (mo <= 0.02 || r < 1) continue
    ctx.globalAlpha = mo
    if (v.noi) {
      const wn = v.hinh === 'o' ? r * (v.rong ?? 2) + 7 : r * 1.28
      const hn = v.hinh === 'o' ? r + 7 : r * 1.28
      veKhung(ctx, x - wn, y - hn, wn * 2, hn * 2, Math.min(18, hn * 0.4), c.ink === mauToi(ctx, c) ? phaMau(ctx, c.surface, c.yellow, 0.45) : phaMau(ctx, c.surface, c.ink, 0.22), c.accent, 2.6 * c.line)
    }
    veVat(ctx, v, x, y, r, co, c)
    const nhan = nhanCua(vat)
    if (nhan) {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = c.surface
      ctx.lineWidth = 4 * c.line
      ctx.fillStyle = c.text
      nhan.dong.forEach((d, i) => {
        ctx.strokeText(d, nhan.x, nhan.y + i * nhan.cao)
        ctx.fillText(d, nhan.x, nhan.y + i * nhan.cao)
      })
    }
  }
  ctx.globalAlpha = 1
  for (const t of canh.thoai ?? []) {
    const p = cho.get(t.k)
    if (!p) continue
    phongChu(ctx, c, co, true)
    const wT = t.w * g.w
    const dong = ngatDong(ctx, t.chu, wT - co * 1.4)
    const hT = co * (dong.length * 1.32 + 0.9)
    const [x, y] = [Math.max(4, Math.min(w - wT - 4, t.x * g.w - wT / 2)), Math.max(4, Math.min(h - hT - 4, g.tren + t.y * g.h - hT / 2))]
    // Đuôi chỉ tới mép vật.
    const [tx, ty] = [p.x, laBan(p.v.hinh) ? p.y - p.r * 0.5 : p.y]
    const [dx, dy] = [x + wT / 2 - tx, y + hT / 2 - ty]
    const d = Math.hypot(dx, dy) || 1
    const lui = p.r * (laBan(p.v.hinh) ? 0.62 : 0.95)
    veLoiThoai(ctx, x, y, wT, hT, tx + (dx / d) * lui, ty + (dy / d) * lui, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    phongChu(ctx, c, co, true)
    dong.forEach((s, i) => ctx.fillText(s, x + wT / 2, y + hT / 2 + (i - (dong.length - 1) / 2) * co * 1.32))
  }
  const chuCu = new Set(a.chu?.map((t) => t.chu))
  for (const t of canh.chu ?? []) {
    ctx.globalAlpha = chuCu.has(t.chu) ? 1 : Math.min(1, u * 2)
    const cc = co * (t.co ?? 1)
    const wM = (t.w ?? 0.9) * g.w
    if (t.ma) phongMa(ctx, cc, t.dam)
    else phongChu(ctx, c, cc, t.dam)
    const dong = t.chu.split('\n').flatMap((d) => (t.ma ? [d] : ngatDong(ctx, d, wM - (t.nen ? cc : 0))))
    const hT = cc * dong.length * 1.32
    const rong = Math.min(wM, Math.max(...dong.map((d) => rongChu(ctx, d))) + (t.nen ? cc * 1.2 : 0))
    const x = t.x * g.w
    const y = g.tren + t.y * g.h
    const cg = t.nen && t.nen !== 'surface' ? giaySang(ctx, c) : c
    if (t.nen) veKhung(ctx, t.trai ? x : x - rong / 2, y - hT / 2 - cc * 0.32, rong, hT + cc * 0.64, cc * 0.45, phaMau(ctx, cg.surface, cg[t.nen], 0.42), cg.ink, 1.8 * c.line)
    ctx.fillStyle = t.mau ? (t.mau === 'muted' ? cg.muted : mauChu(ctx, c[t.mau], cg)) : cg.text
    ctx.textAlign = t.trai ? 'left' : 'center'
    ctx.textBaseline = 'middle'
    dong.forEach((d, i) => chuVua(ctx, d, t.trai ? x + (t.nen ? cc * 0.6 : 0) : x, y + (i - (dong.length - 1) / 2) * cc * 1.32, rong, cc, t.ma ? PHONG_MA : c.font, t.dam))
  }
  ctx.restore()
}

/** Vật nằm dưới con trỏ (vật vẽ sau ở trên thì được ưu tiên), dùng cho bước không có hình thứ hai. */
export function vatTai(san: San, d: DiemVe, chon?: (k: string) => boolean): string | null {
  const g = khungSan(d.width, d.height, trenVe)
  for (let i = san.vat.length - 1; i >= 0; i--) {
    const v = san.vat[i]
    if (chon && !chon(v.k)) continue
    const r = Math.max(12, v.r * g.s * 1.1)
    const rx = v.hinh === 'o' ? r * rongThe(v, g) : r
    if (Math.abs(d.x - v.x * g.w - (v.dx ?? 0) * g.s) <= rx && Math.abs(d.y - g.tren - v.y * g.h - (v.dy ?? 0) * g.s) <= r) return v.k
  }
  return null
}
