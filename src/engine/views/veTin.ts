// Hàm vẽ dùng chung cho các bài Tin học: khung chương trình có dòng đang chạy, hộp biến, dãy ô, màn hình kết quả. Chỉ có hình học và màu.
import type { BienHien, KhungHien } from '../models/python/chay.ts'
import { toMauWeb } from '../models/keTrang.ts'
import { toMau, type LoaiChu, type MauChu } from '../models/python/cuPhap.ts'
import type { Palette, View } from '../models/types.ts'
import { mauChu, phaMau } from './drawing.ts'

export const PHONG_MA = "Consolas, 'Cascadia Mono', Menlo, 'DejaVu Sans Mono', monospace"
/** Bề ngang một chữ của phông mã so với cỡ chữ (Consolas 0,55; phông khác rộng tới 0,6). */
const RONG_CHU = 0.6

export interface Khung {
  x: number
  y: number
  w: number
  h: number
}

/** Cỡ chữ chung của hình: theo giao diện, nhưng không quá to so với khung (điện thoại). */
export const coChu = ({ width, height, palette }: View, chia = 26): number => Math.min(palette.fontPx, width / chia, height / 15)

/** Cỡ chữ lớn hơn `coChu`, cho cảnh ít chữ: to rõ trên màn hình rộng mà vẫn vừa điện thoại. */
export const coTo = ({ width, height, palette }: View): number => Math.min(palette.fontPx * 1.3, width / 25, height / 13)

/** Khoảng trống phía trên hình dành cho nhãn tên hình và nút đóng mở hình thứ hai (HTML nằm đè lên canvas). */
export const chuaNut = ({ width, palette, haiHinh }: View): number => (width < 480 ? (haiHinh ? 40 : 56) : 18 + palette.fontPx * 2.2)
/** Khoảng trống phía trên của hình thứ hai: ở đó có nút đóng, trên điện thoại nút này to. */
export const chuaNutPhu = (view: View): number => (view.width < 480 ? 48 : chuaNut(view))

export function phongChu(ctx: CanvasRenderingContext2D, c: Palette, co: number, dam = false): void {
  ctx.font = `${dam ? 'bold ' : ''}${co}px ${c.font}`
}
export function phongMa(ctx: CanvasRenderingContext2D, co: number, dam = false): void {
  ctx.font = `${dam ? 'bold ' : ''}${co}px ${PHONG_MA}`
}

/** Hình chữ nhật bo góc có nền và viền. */
export function veKhung(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, nen: string | null, vien: string | null, net = 2): void {
  if (!(w > 0 && h > 0)) return // khung vẽ chưa có kích thước (trang vừa mở)
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2))
  if (nen) {
    ctx.fillStyle = nen
    ctx.fill()
  }
  if (vien) {
    ctx.strokeStyle = vien
    ctx.lineWidth = net
    ctx.stroke()
  }
}

/** Viết chữ, tự thu nhỏ để không rộng quá `rong`. Trả về cỡ chữ đã dùng. Phải đặt textAlign, textBaseline trước. */
export function chuVua(ctx: CanvasRenderingContext2D, chu: string, x: number, y: number, rong: number, co: number, phong: string, dam = false): number {
  const dat = (s: number) => {
    ctx.font = `${dam ? 'bold ' : ''}${s}px ${phong}`
  }
  dat(co)
  const w = ctx.measureText(chu).width
  const s = w > rong ? Math.max(co * 0.45, (co * rong) / w) : co
  if (s !== co) dat(s)
  ctx.fillText(chu, x, y)
  return s
}

/** Ngắt chữ thành nhiều dòng không rộng quá `rong`, theo phông đang đặt. */
export function ngatDong(ctx: CanvasRenderingContext2D, chu: string, rong: number): string[] {
  const kq: string[] = []
  for (const doan of chu.split('\n')) {
    let dong = ''
    for (const tu of doan.split(' ')) {
      const thu = dong ? `${dong} ${tu}` : tu
      if (dong && ctx.measureText(thu).width > rong) {
        kq.push(dong)
        dong = tu
      } else dong = thu
    }
    kq.push(dong)
  }
  return kq
}

const mauLoai = (loai: LoaiChu, c: Palette): string => {
  switch (loai) {
    case 'tu-khoa': return c.accent
    case 'so': return c.blue
    case 'chuoi': return c.green
    case 'ham': return c.red
    case 'ghi-chu': return c.muted
    default: return c.text
  }
}

export interface ChuongTrinhVe {
  /** Các dòng chương trình. `thuong`: chữ thường (mã giả, các bước bằng lời), không tô màu theo cú pháp Python. */
  dong: readonly string[]
  thuong?: boolean
  /** Mã HTML hoặc CSS: tô màu theo thẻ và thuộc tính. */
  web?: boolean
  /** Dòng đang chạy, đếm từ 1; 0 là chưa chạy dòng nào. */
  dang: number
  /** Dòng đang chạy gây lỗi. */
  loi?: boolean
  /** Thanh tên phía trên. Hình thứ hai đã có nhãn tên nên thường không cần. */
  tieuDe?: string
}

/** Tách sẵn màu của từng dòng, khỏi phân tích lại mỗi khung hình. */
const nhoMau = new Map<string, MauChu[]>()
const mauDong = (d: string, web = false): MauChu[] => {
  const khoa = web ? `web|${d}` : d
  let kq = nhoMau.get(khoa)
  if (!kq) nhoMau.set(khoa, (kq = web ? toMauWeb(d) : toMau(d)))
  return kq
}

/** Khung chương trình: thanh tên (nếu có), số dòng, dòng đang chạy được tô nền và có mũi tên. Dài quá thì tự cuộn theo dòng đang chạy. */
export function veChuongTrinh(ctx: CanvasRenderingContext2D, k: Khung, p: ChuongTrinhVe, c: Palette, coLonNhat: number): void {
  if (k.w < 20 || k.h < 20) return
  const r = coLonNhat * 0.6
  const dau = p.tieuDe ? coLonNhat * 1.9 : r * 0.5
  ctx.save()
  veKhung(ctx, k.x, k.y, k.w, k.h, r, c.surface, null)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(k.x, k.y, k.w, k.h, r)
  ctx.clip()
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  if (p.tieuDe) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.accent, 0.16)
    ctx.fillRect(k.x, k.y, k.w, dau)
    ctx.fillStyle = mauChu(ctx, c.accent, c)
    chuVua(ctx, p.tieuDe, k.x + r * 1.3, k.y + dau / 2, k.w - r * 2, coLonNhat * 0.92, c.font, true)
  }

  // Cỡ chữ: vừa bề ngang dòng dài nhất và vừa chiều cao, nhưng không nhỏ quá 60% cỡ lớn nhất rồi mới cuộn.
  const phongDung = p.thuong ? c.font : PHONG_MA
  let dai = 8
  if (p.thuong) {
    ctx.font = `10px ${phongDung}`
    for (const d of p.dong) dai = Math.max(dai, ctx.measureText(d).width / 10 / RONG_CHU)
  } else {
    // Riêng một dòng quá dài (thường là dòng gán danh sách) thì chỉ thu nhỏ dòng đó, các dòng khác giữ chữ to.
    const doDai = p.dong.map((d) => d.length).sort((a, b) => b - a)
    const vua = k.w / ((doDai[0] + 6) * RONG_CHU) > coLonNhat * 0.75
    dai = Math.max(dai, vua ? doDai[0] : Math.max(doDai[1] ?? 0, doDai[0] * 0.68))
  }
  const cotSo = String(p.dong.length).length + 3.4
  const caoTrong = k.h - dau - r
  let co = Math.min(coLonNhat, k.w / ((dai + cotSo + 1) * RONG_CHU))
  if (p.dong.length * co * 1.55 > caoTrong) co = Math.max(co * 0.68, caoTrong / (p.dong.length * 1.55))
  const cao = co * 1.55
  const thay = Math.max(1, Math.floor(caoTrong / cao + 0.01))
  const dauTien = p.dong.length <= thay ? 0 : Math.max(0, Math.min(p.dong.length - thay, p.dang - 1 - Math.floor(thay / 2)))
  const xMa = k.x + cotSo * co * RONG_CHU
  const y0 = k.y + dau + r * 0.5
  for (let i = dauTien; i < Math.min(p.dong.length, dauTien + thay); i++) {
    const y = y0 + (i - dauTien + 0.5) * cao
    const dang = i + 1 === p.dang
    if (dang) {
      ctx.fillStyle = phaMau(ctx, c.surface, p.loi ? c.red : c.yellow, 0.55)
      ctx.fillRect(k.x, y - cao / 2, k.w, cao)
      ctx.fillStyle = p.loi ? c.red : c.accent
      const m = co * 0.42
      ctx.beginPath()
      ctx.moveTo(k.x + m * 0.8, y - m)
      ctx.lineTo(k.x + m * 2.4, y)
      ctx.lineTo(k.x + m * 0.8, y + m)
      ctx.closePath()
      ctx.fill()
    }
    ctx.font = `${co * 0.82}px ${PHONG_MA}`
    ctx.textAlign = 'right'
    ctx.fillStyle = dang ? c.text : c.muted
    ctx.fillText(String(i + 1), xMa - co * 0.62, y)
    ctx.textAlign = 'left'
    const coDong = p.thuong ? co : co * Math.min(1, dai / Math.max(1, p.dong[i].length))
    ctx.font = `${dang ? 'bold ' : ''}${coDong}px ${phongDung}`
    if (p.thuong) {
      ctx.fillStyle = c.text
      ctx.fillText(p.dong[i], xMa, y)
      continue
    }
    let x = xMa
    const o = ctx.measureText('0').width
    for (const m of mauDong(p.dong[i], p.web)) {
      ctx.fillStyle = mauChu(ctx, mauLoai(m.loai, c), c)
      ctx.fillText(m.chu, x, y)
      x += [...m.chu].length * o
    }
  }
  if (dauTien + thay < p.dong.length) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + k.h - r * 0.9, co, c)
  if (dauTien > 0) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + dau + r * 0.7, co, c)
  ctx.restore()
  veKhung(ctx, k.x, k.y, k.w, k.h, r, null, c.ink, 2 * c.line)
  ctx.restore()
}
function dauBaCham(ctx: CanvasRenderingContext2D, x: number, y: number, co: number, c: Palette): void {
  ctx.fillStyle = c.muted
  for (const d of [-1, 0, 1]) {
    ctx.beginPath()
    ctx.arc(x + d * co * 0.35, y, co * 0.11, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Màn hình kết quả của chương trình: nền sẫm chữ sáng, luôn thấy các dòng cuối. `loi` là dòng báo lỗi in cuối cùng. */
export function veManHinh(ctx: CanvasRenderingContext2D, k: Khung, dong: readonly string[], c: Palette, co: number, them: { tieuDe?: string; loi?: string; moi?: boolean } = {}): void {
  if (k.w < 20 || k.h < 20) return
  ctx.save()
  const r = co * 0.6
  veKhung(ctx, k.x, k.y, k.w, k.h, r, c.ink, them.moi ? c.yellow : c.ink, (them.moi ? 4 : 2) * c.line)
  ctx.beginPath()
  ctx.roundRect(k.x, k.y, k.w, k.h, r)
  ctx.clip()
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillStyle = phaMau(ctx, c.ink, c.surface, 0.72)
  phongChu(ctx, c, co * 0.8, true)
  ctx.fillText(them.tieuDe ?? 'Màn hình', k.x + r, k.y + co * 0.85)
  const cao = co * 1.35
  const soDong = Math.max(1, Math.floor((k.h - co * 1.6 - r * 0.4) / cao))
  // Dòng quá dài thì xuống hàng như cửa sổ thật.
  phongMa(ctx, co)
  const rongChu = ctx.measureText('0').width
  const toiDa = Math.max(6, Math.floor((k.w - 2 * r) / rongChu))
  const cat = (d: string): string[] => {
    const kt = [...d]
    const kq: string[] = []
    for (let i = 0; i < Math.max(1, kt.length); i += toiDa) kq.push(kt.slice(i, i + toiDa).join(''))
    return kq
  }
  const tatCa = [...dong.slice(-soDong).flatMap(cat).map((d) => [d, false] as const), ...(them.loi ? ngatDong(ctx, them.loi, k.w - 2 * r).map((d) => [d, true] as const) : [])].slice(-soDong)
  tatCa.forEach(([d, loi], i) => {
    ctx.fillStyle = loi ? phaMau(ctx, c.red, c.surface, 0.35) : c.surface
    ctx.fillText(d, k.x + r, k.y + co * 1.75 + cao * (i + 0.35))
  })
  ctx.restore()
}

/** Hộp đựng giá trị của một biến: thẻ tên ở trên, giá trị ở giữa, tên kiểu ở dưới. `noi`: biến vừa đổi. */
export function veHopBien(ctx: CanvasRenderingContext2D, k: Khung, b: { ten: string; giaTri: string; kieu?: string }, c: Palette, co: number, noi = false): void {
  ctx.save()
  const cao = co * 1.35
  const y = k.y + cao * 0.62
  const h = k.h - cao * 0.62
  veKhung(ctx, k.x, y, k.w, h, co * 0.4, phaMau(ctx, c.surface, c.yellow, noi ? 0.75 : 0.3), noi ? c.accent : c.ink, (noi ? 4 : 2) * c.line)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  // Thẻ tên dán lên mép trên của hộp.
  phongMa(ctx, co * 0.95, true)
  const wTen = Math.min(k.w - co * 0.3, ctx.measureText(b.ten).width + co)
  veKhung(ctx, k.x + (k.w - wTen) / 2, k.y, wTen, cao, co * 0.35, noi ? c.accent : c.surface, noi ? c.accent : c.ink, 1.6 * c.line)
  ctx.fillStyle = noi ? c.surface : c.text
  chuVua(ctx, b.ten, k.x + k.w / 2, k.y + cao * 0.53, wTen - co * 0.4, co * 0.95, PHONG_MA, true)
  const coKieu = b.kieu ? co * 0.95 : 0
  ctx.fillStyle = c.text
  chuVua(ctx, b.giaTri, k.x + k.w / 2, k.y + cao + (k.h - cao - coKieu) / 2, k.w - co * 0.7, co * 1.3, PHONG_MA, true)
  if (b.kieu) {
    ctx.fillStyle = c.muted
    chuVua(ctx, b.kieu, k.x + k.w / 2, k.y + k.h - co * 0.7, k.w - co * 0.4, co * 0.82, c.font)
  }
  ctx.restore()
}

export interface ConTro {
  i: number
  ten: string
  mau: string
}
/** Dãy ô của danh sách: chỉ số ở dưới, giá trị trong ô, các con trỏ i, j... đứng dưới ô của nó. `to`: màu nền riêng của từng ô. */
export function veDayO(
  ctx: CanvasRenderingContext2D,
  muc: readonly string[],
  x: number,
  y: number,
  canh: number,
  c: Palette,
  them: { cao?: number; to?: ReadonlyMap<number, string>; conTro?: readonly ConTro[]; vien?: ReadonlySet<number>; anChiSo?: boolean } = {},
): void {
  const h = them.cao ?? canh
  const co = Math.min(canh, h) * 0.46
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  muc.forEach((g, i) => {
    const ox = x + i * canh
    const to = them.to?.get(i)
    ctx.beginPath()
    ctx.rect(ox, y, canh, h)
    ctx.fillStyle = to ? phaMau(ctx, c.surface, to, 0.5) : c.surface
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
    ctx.fillStyle = c.text
    chuVua(ctx, g, ox + canh / 2, y + h / 2, canh * 0.88, co, PHONG_MA, true)
    if (!them.anChiSo) {
      ctx.fillStyle = c.muted
      phongMa(ctx, co * 0.72)
      ctx.fillText(String(i), ox + canh / 2, y + h + co * 0.55)
    }
  })
  for (const i of them.vien ?? []) if (i >= 0 && i < muc.length) veKhung(ctx, x + i * canh + 1, y + 1, canh - 2, h - 2, 3, null, c.accent, 4 * c.line)
  // Con trỏ cùng một ô thì viết chung một dòng: "i, j".
  const nhom = new Map<number, ConTro[]>()
  for (const p of them.conTro ?? []) nhom.set(p.i, [...(nhom.get(p.i) ?? []), p])
  for (const [i, ds] of nhom) {
    const ox = x + (i + 0.5) * canh
    const oy = y + h + co * (them.anChiSo ? 0.2 : 1.1)
    ctx.fillStyle = ds[0].mau
    ctx.beginPath()
    ctx.moveTo(ox, oy)
    ctx.lineTo(ox - co * 0.35, oy + co * 0.45)
    ctx.lineTo(ox + co * 0.35, oy + co * 0.45)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = mauChu(ctx, ds[0].mau, c)
    phongMa(ctx, co * 0.85, true)
    ctx.fillText(ds.map((p) => p.ten).join(','), ox, oy + co * 0.95)
  }
  ctx.restore()
}

const TEN_KIEU_NGAN: Record<string, string> = { int: 'int (số nguyên)', float: 'float (số thực)', str: 'str (xâu)', bool: 'bool (lôgic)' }

interface MucVe {
  k: Khung
  b: BienHien
  kieu: 'hop' | 'day' | 'bang'
  noi: boolean
  /** Phần tử vừa đổi. */
  chiSo?: number
}
interface VungVe {
  k: Khung
  ten: string
  dang: boolean
  muc: MucVe[]
}

/** Xếp chỗ cho mọi biến trong khung rộng `w` với cỡ chữ `co`. Trả về cả chiều cao cần dùng. */
function xepBoNho(ctx: CanvasRenderingContext2D, khung: readonly KhungHien[], doi: readonly { ten: string; chiSo?: number }[], w: number, co: number, hienTen: boolean): { vung: VungVe[]; cao: number } {
  const vung: VungVe[] = []
  let y = 0
  khung.forEach((f, fi) => {
    const dang = fi === khung.length - 1
    const le = hienTen ? co * 0.6 : 0
    const y0 = y
    y += hienTen ? co * 1.7 : 0
    const muc: MucVe[] = []
    let x = le
    let caoHang = 0
    const xuong = () => {
      if (x > le) {
        y += caoHang + co * 0.6
        x = le
        caoHang = 0
      }
    }
    for (const b of f.bien) {
      const d = dang ? doi.filter((v) => v.ten === b.ten) : []
      const noi = d.length > 0
      const chiSo = d.find((v) => v.chiSo !== undefined)?.chiSo
      if (b.hang) {
        xuong()
        const canh = Math.min(co * 2.1, (w - 2 * le) / Math.max(1, ...b.hang.map((h) => h.length)))
        const h = b.hang.length * canh * 0.8 + co * 1.5
        muc.push({ k: { x: le, y, w: w - 2 * le, h }, b, kieu: 'bang', noi, chiSo })
        y += h + co * 0.6
      } else if (b.muc) {
        xuong()
        const h = co * 4.3
        muc.push({ k: { x: le, y, w: w - 2 * le, h }, b, kieu: 'day', noi, chiSo })
        y += h + co * 0.4
      } else {
        phongMa(ctx, co * 1.3, true)
        const rong = Math.min(w - 2 * le, Math.max(co * 5.4, ctx.measureText(b.giaTri).width + co * 1.4))
        if (x > le && x + rong > w - le) xuong()
        muc.push({ k: { x, y, w: rong, h: co * 4.7 }, b, kieu: 'hop', noi })
        x += rong + co * 0.7
        caoHang = co * 4.7
      }
    }
    xuong()
    if (f.bien.length === 0) y += co * (hienTen ? 0.6 : 0)
    vung.push({ k: { x: 0, y: y0, w, h: y - y0 }, ten: f.ten, dang, muc })
    y += hienTen ? co * 0.5 : 0
  })
  return { vung, cao: y }
}

/** Cỡ chữ lớn nhất (tới 1,5 lần cỡ thường) để mọi biến còn nằm gọn trong khung. */
export function coVuaBoNho(ctx: CanvasRenderingContext2D, k: Khung, khung: readonly KhungHien[], coLonNhat: number, hienTen: boolean): number {
  let co = coLonNhat * 1.5
  while (co > 6 && xepBoNho(ctx, khung, [], k.w, co, hienTen).cao > k.h) co *= 0.93
  return co
}

/** Bộ nhớ: mỗi biến một hộp, danh sách là dãy ô, mỗi lần gọi hàm là một vùng riêng. Tự thu nhỏ cho vừa khung. */
export function veBoNho(
  ctx: CanvasRenderingContext2D,
  k: Khung,
  khung: readonly KhungHien[],
  doi: readonly { ten: string; chiSo?: number }[],
  c: Palette,
  coLonNhat: number,
  them: { trong?: string; hienTen?: boolean; co?: number; conTro?: Readonly<Record<string, readonly string[]>> } = {},
): void {
  const hienTen = them.hienTen ?? khung.length > 1
  let co = them.co ?? coVuaBoNho(ctx, k, khung, coLonNhat, hienTen)
  let xep = xepBoNho(ctx, khung, doi, k.w, co, hienTen)
  while (xep.cao > k.h && co > 6) {
    co *= 0.93
    xep = xepBoNho(ctx, khung, doi, k.w, co, hienTen)
  }
  ctx.save()
  ctx.translate(k.x, k.y + Math.max(0, Math.min((k.h - xep.cao) / 2, co * 1.2)))
  if (khung.every((f) => f.bien.length === 0) && them.trong) {
    ctx.fillStyle = c.muted
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, them.trong, k.w / 2, k.h * 0.4, k.w * 0.94, coLonNhat, c.font)
  }
  for (const v of xep.vung) {
    if (hienTen) {
      veKhung(ctx, v.k.x, v.k.y, v.k.w, v.k.h, co * 0.5, phaMau(ctx, c.surface, v.dang ? c.accent : c.grid, v.dang ? 0.1 : 0.3), v.dang ? c.accent : c.muted, (v.dang ? 2.4 : 1.4) * c.line)
      ctx.fillStyle = v.dang ? mauChu(ctx, c.accent, c) : c.muted
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      chuVua(ctx, v.ten, v.k.x + co * 0.7, v.k.y + co * 0.9, v.k.w - co * 1.4, co * 0.95, c.font, true)
    }
    const giaTri = new Map(v.muc.map((m) => [m.b.ten, m.b.giaTri]))
    for (const m of v.muc) {
      if (m.kieu === 'hop') {
        veHopBien(ctx, m.k, { ten: m.b.ten, giaTri: m.b.giaTri, kieu: TEN_KIEU_NGAN[m.b.kieu] ?? m.b.kieu }, c, co, m.noi)
        continue
      }
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = m.noi ? mauChu(ctx, c.accent, c) : c.text
      phongMa(ctx, co * 1.05, true)
      ctx.fillText(m.b.ten, m.k.x, m.k.y + co * 0.6)
      const rongTen = ctx.measureText(m.b.ten).width
      ctx.fillStyle = c.muted
      phongChu(ctx, c, co * 0.78)
      const n = (m.b.hang ?? m.b.muc!).length
      chuVua(ctx, m.kieu === 'bang' ? `mảng ${n} hàng` : `${m.b.kieu === 'tuple' ? 'bộ' : 'list (danh sách)'}, ${n} phần tử`, m.k.x + rongTen + co * 0.6, m.k.y + co * 0.62, Math.max(co * 2, k.x + k.w - m.k.x - rongTen - co * 0.8), co * 0.72, c.font)
      if (m.kieu === 'bang') {
        const cot = Math.max(1, ...m.b.hang!.map((h) => h.length))
        const canh = Math.min(co * 2.1, m.k.w / cot)
        m.b.hang!.forEach((h, i) => veDayO(ctx, h, m.k.x, m.k.y + co * 1.3 + i * canh * 0.8, canh, c, { cao: canh * 0.8, anChiSo: true }))
      } else if (n === 0) {
        veKhung(ctx, m.k.x, m.k.y + co * 1.3, co * 2, co * 1.9, 3, null, c.muted, 1.5 * c.line)
        ctx.fillStyle = c.muted
        ctx.fillText('rỗng', m.k.x + co * 2.5, m.k.y + co * 2.25)
      } else {
        const canh = Math.min(co * 2.6, m.k.w / n)
        const conTro: ConTro[] = []
        for (const t of them.conTro?.[m.b.ten] ?? []) {
          const i = Number(giaTri.get(t))
          if (giaTri.has(t) && Number.isInteger(i) && i >= 0 && i < n) conTro.push({ i, ten: t, mau: conTro.length === 0 ? c.red : c.blue })
        }
        veDayO(ctx, m.b.muc!, m.k.x, m.k.y + co * 1.3, canh, c, { cao: Math.min(canh, co * 1.9), conTro, vien: m.chiSo === undefined ? undefined : new Set([m.chiSo]) })
      }
    }
  }
  ctx.restore()
}

/** Nền phẳng của cả khung hình. */
export function nenPhang(ctx: CanvasRenderingContext2D, { width, height, palette: c }: View, dam = 0.35): void {
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, dam)
  ctx.fillRect(0, 0, width, height)
}

/** Một hàng thẻ biến gọn `ten = giaTri`, căn giữa trong khung, tự thu nhỏ cho vừa. Dùng khi hình chính là một cảnh khác, bộ nhớ chỉ là phần phụ. */
export function veDayBien(ctx: CanvasRenderingContext2D, k: Khung, bien: readonly { ten: string; giaTri: string; noi?: boolean }[], c: Palette, coLonNhat: number): void {
  if (bien.length === 0 || k.w < 20) return
  ctx.save()
  const dai = bien.reduce((t, b) => t + (b.ten.length + b.giaTri.length + 3) * RONG_CHU + 1.2, 0) + (bien.length - 1) * 0.6
  const co = Math.min(coLonNhat, k.h * 0.6, k.w / dai)
  const h = Math.min(k.h, co * 1.75)
  let x = k.x + (k.w - dai * co) / 2
  const y = k.y + (k.h - h) / 2
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  for (const b of bien) {
    const w = ((b.ten.length + b.giaTri.length + 3) * RONG_CHU + 1.2) * co
    veKhung(ctx, x, y, w, h, co * 0.4, phaMau(ctx, c.surface, c.yellow, b.noi ? 0.8 : 0.3), b.noi ? c.accent : c.ink, (b.noi ? 3.4 : 1.8) * c.line)
    phongMa(ctx, co, true)
    ctx.fillStyle = c.text
    ctx.fillText(`${b.ten} = ${b.giaTri}`, x + w / 2, y + h * 0.53)
    x += w + co * 0.6
  }
  ctx.restore()
}

/** Thuật toán viết bằng lời: mỗi bước một đoạn, tự xuống hàng, bước đang làm được tô và có mũi tên. `phu`: số cấp thụt vào của từng bước. */
export function veCacBuoc(ctx: CanvasRenderingContext2D, k: Khung, p: { buoc: readonly string[]; dang: number; phu?: readonly number[] }, c: Palette, coLonNhat: number): void {
  if (k.w < 20 || k.h < 20) return
  ctx.save()
  const r = coLonNhat * 0.6
  veKhung(ctx, k.x, k.y, k.w, k.h, r, c.surface, null)
  let co = coLonNhat
  let doan: string[][] = []
  const thut = (i: number) => (p.phu?.[i] ?? 0) * co * 1.1
  const xep = () => {
    phongChu(ctx, c, co, true) // đo bằng chữ đậm cho chắc vì bước đang làm in đậm
    doan = p.buoc.map((b, i) => ngatDong(ctx, b, k.w - co * 2.4 - thut(i)))
    return doan.reduce((t, d) => t + d.length * co * 1.28 + co * 0.62, 0)
  }
  while (xep() > k.h - r && co > 6) co *= 0.95
  const du = Math.max(0, k.h - r - xep()) / (p.buoc.length + 1)
  const them = Math.min(du, co * 0.5)
  let y = k.y + r * 0.5 + them
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  doan.forEach((d, i) => {
    const h = d.length * co * 1.28 + co * 0.62
    const dang = i + 1 === p.dang
    if (dang) {
      ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.55)
      ctx.fillRect(k.x, y, k.w, h)
      ctx.fillStyle = c.accent
      const m = co * 0.4
      const ym = y + h / 2
      ctx.beginPath()
      ctx.moveTo(k.x + m, ym - m)
      ctx.lineTo(k.x + m * 2.6, ym)
      ctx.lineTo(k.x + m, ym + m)
      ctx.closePath()
      ctx.fill()
    }
    ctx.fillStyle = c.text
    phongChu(ctx, c, co, dang)
    d.forEach((chu, j) => ctx.fillText(chu, k.x + co * 1.6 + thut(i), y + co * 0.31 + (j + 0.5) * co * 1.28))
    y += h + them
  })
  veKhung(ctx, k.x, k.y, k.w, k.h, r, null, c.ink, 2 * c.line)
  ctx.restore()
}

/** Khung lớn nhất của hình thứ hai: chừa hàng nhãn ở trên và lề ba phía. */
export function khungPhu(view: View): Khung {
  const le = Math.max(8, coChu(view, 24) * 0.8)
  const tren = chuaNutPhu(view)
  return { x: le, y: tren, w: view.width - 2 * le, h: view.height - tren - le }
}
