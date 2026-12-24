// Hàm vẽ dùng chung cho các bài Tin học: khung chương trình có dòng đang chạy, hộp biến, dãy ô, màn hình kết quả. Chỉ có hình học và màu.
import type { BienHien, KhungHien } from '../models/python/chay.ts'
import { coTrenLuoi } from '../models/coPhong.ts'
import { toMauWeb } from '../models/keTrang.ts'
import { toMau, type LoaiChu, type MauChu } from '../models/python/cuPhap.ts'
import type { Palette, View } from '../models/types.ts'
import { mauChu, phaMau, rongChu, rongChuCo, taoNho } from './drawing.ts'
import { mauSang, mauToi } from './khoi3d.ts'
import { giaySang, veHopXien } from './veKhoiXien.ts'
import { vePhongNen } from './vePhongNen.ts'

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

/** Hình trên điện thoại: cầm dọc, hoặc cầm ngang (hình chiếm nửa trái màn, thấp dưới 480 px). */
const oDienThoai = ({ width, height }: View): boolean => width < 480 || (width < 620 && height < 480)
/** Nửa khung thấp và dài, khi điện thoại mở hai hình chồng nhau. */
export const nuaManDT = (view: View): boolean => !!view.haiHinh && oDienThoai(view) && view.width > view.height * 1.3
/** Khoảng trống phía trên hình dành cho nhãn tên hình và nút đóng mở hình thứ hai (HTML nằm đè lên canvas). */
export const chuaNut = (view: View): number => (oDienThoai(view) ? Math.max(view.haiHinh ? 40 : 56, view.palette.fontPx * 2.7) : 14 + view.palette.fontPx * 2)
/** Khoảng trống phía trên của hình thứ hai: ở đó có nút đóng, trên điện thoại nút này to. */
export const chuaNutPhu = (view: View): number => Math.max(oDienThoai(view) ? 54 : 0, chuaNut(view))
/** Cỡ chữ nhỏ nhất còn đọc được trên điện thoại (px). Không đủ chỗ ở cỡ này thì cuộn theo chỗ đang xem, không thu nhỏ thêm. */
export const CO_DOC = 10.5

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
  if (!chu) return co
  const luoi = coTrenLuoi(co) // cỡ chữ thật trên canvas, xem models/coPhong.ts
  const w = rongChuCo(ctx, chu, dam, luoi, phong)
  const s = w > rong ? Math.max(co * 0.45, (luoi * rong) / w) : co
  ctx.font = `${dam ? 'bold ' : ''}${s}px ${phong}`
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
      if (dong && rongChu(ctx, thu) > rong) {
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

/** Một hàng hiện trên khung: phần từ kí tự `tu` tới `den` của dòng `dong`, thụt vào `thut` kí tự. */
interface HangMa {
  dong: number
  tu: number
  den: number
  thut: number
}
const nhoXep = new Map<string, { co: number; hang: HangMa[]; cotSo: number }>()
/** Chọn cỡ chữ lớn nhất còn vừa khung. Dòng mã quá dài thì gập xuống hàng dưới, thụt vào, chứ không thu nhỏ chữ tới mức khó đọc. */
function xepDong(ctx: CanvasRenderingContext2D, p: ChuongTrinhVe, w: number, cao: number, coLon: number, phong: string): { co: number; hang: HangMa[]; cotSo: number } {
  const khoa = [Math.round(w), Math.round(cao), coLon.toFixed(1), p.thuong ? phong : ''].join('|') + p.dong.join('\n')
  const cu = nhoXep.get(khoa)
  if (cu) return cu
  const cotSo = String(p.dong.length).length + 3.4
  // Nhân 0,9 ở vòng thu nhỏ bên dưới vẫn còn từ CO_DOC trở lên.
  const nho = Math.max(coLon * 0.68, Math.min(coLon, CO_DOC / 0.9))
  let rong = 8
  if (p.thuong) {
    ctx.font = `10px ${phong}`
    for (const d of p.dong) rong = Math.max(rong, rongChu(ctx, d) / 10 / RONG_CHU)
  } else {
    // Vài dòng dài lẻ loi (thường là dòng gán danh sách) không được kéo nhỏ chữ của cả bài: chúng sẽ gập hàng.
    const dai = p.dong.map((d) => d.length).sort((a, b) => b - a)
    rong = Math.max(rong, dai[Math.min(dai.length - 1, Math.max(1, Math.floor(dai.length * 0.12)))])
  }
  let co = Math.min(coLon, w / ((rong + cotSo + 1) * RONG_CHU))
  if (!p.thuong) co = Math.max(co, nho)
  const chia = (co: number): HangMa[] => {
    const toi = Math.max(12, Math.floor(w / (co * RONG_CHU) - cotSo - 0.6))
    return p.dong.flatMap((d, dong) => {
      if (p.thuong || d.length <= toi) return [{ dong, tu: 0, den: d.length, thut: 0 }]
      const kq: HangMa[] = []
      const lui = Math.min(8, d.length - d.trimStart().length) + 2
      for (let tu = 0; tu < d.length; ) {
        const thut = tu ? lui : 0
        let den = Math.min(d.length, tu + toi - thut)
        // Gập ở dấu cách gần nhất cho khỏi cắt đôi một từ.
        const cach = den < d.length ? d.lastIndexOf(' ', den) : -1
        if (cach > tu + (toi - thut) * 0.5) den = cach + 1
        kq.push({ dong, tu, den, thut })
        tu = den
      }
      return kq
    })
  }
  let hang = chia(co)
  while (co > nho * 0.9 && hang.length * co * 1.55 > cao) {
    co *= 0.95
    hang = chia(co)
  }
  if (nhoXep.size > 200) nhoXep.clear()
  const kq = { co, hang, cotSo }
  nhoXep.set(khoa, kq)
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

  const phongDung = p.thuong ? c.font : PHONG_MA
  const caoTrong = k.h - dau - r
  const { co, hang, cotSo } = xepDong(ctx, p, k.w, caoTrong, coLonNhat, phongDung)
  const cao = co * 1.55
  const thay = Math.max(1, Math.floor(caoTrong / cao + 0.01))
  const hDang = Math.max(0, hang.findIndex((h) => h.dong === p.dang - 1))
  const dauTien = hang.length <= thay ? 0 : Math.max(0, Math.min(hang.length - thay, hDang - Math.floor(thay / 2)))
  const xMa = k.x + cotSo * co * RONG_CHU
  const y0 = k.y + dau + r * 0.5
  ctx.font = `${co}px ${phongDung}`
  const o = rongChu(ctx, '0')
  for (let i = dauTien; i < Math.min(hang.length, dauTien + thay); i++) {
    const y = y0 + (i - dauTien + 0.5) * cao
    const h = hang[i]
    const dang = h.dong + 1 === p.dang
    if (dang) {
      ctx.fillStyle = phaMau(ctx, c.surface, p.loi ? c.red : c.yellow, 0.55)
      ctx.fillRect(k.x, y - cao / 2 - 0.5, k.w, cao + 1)
      if (h.tu === 0) {
        ctx.fillStyle = p.loi ? c.red : c.accent
        const m = co * 0.42
        ctx.beginPath()
        ctx.moveTo(k.x + m * 0.8, y - m)
        ctx.lineTo(k.x + m * 2.4, y)
        ctx.lineTo(k.x + m * 0.8, y + m)
        ctx.closePath()
        ctx.fill()
      }
    }
    if (h.tu === 0) {
      ctx.font = `${co * 0.82}px ${PHONG_MA}`
      ctx.textAlign = 'right'
      ctx.fillStyle = dang ? c.text : c.muted
      ctx.fillText(String(h.dong + 1), xMa - co * 0.62, y)
    }
    ctx.textAlign = 'left'
    ctx.font = `${dang ? 'bold ' : ''}${co}px ${phongDung}`
    if (p.thuong) {
      ctx.fillStyle = c.text
      ctx.fillText(p.dong[h.dong], xMa, y)
      continue
    }
    // Mỗi mẩu cùng màu chỉ vẽ phần nằm trong hàng này (dòng dài được gập xuống).
    let cot = 0
    for (const m of mauDong(p.dong[h.dong], p.web)) {
      const kt = [...m.chu]
      const [a, b] = [Math.max(cot, h.tu), Math.min(cot + kt.length, h.den)]
      if (b > a) {
        ctx.fillStyle = mauChu(ctx, mauLoai(m.loai, c), c)
        ctx.fillText(kt.slice(a - cot, b - cot).join(''), xMa + (a - h.tu + h.thut) * o, y)
      }
      cot += kt.length
    }
  }
  if (dauTien + thay < hang.length) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + k.h - r * 0.9, co, c)
  if (dauTien > 0) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + dau + r * 0.7, co, c)
  ctx.restore()
  veKhung(ctx, k.x, k.y, k.w, k.h, r, null, c.ink, 2 * c.line)
  ctx.restore()
}
function dauBaCham(ctx: CanvasRenderingContext2D, x: number, y: number, co: number, c: Palette): void {
  for (const [d, mau] of [[-1, c.red], [0, c.yellow], [1, c.green]] as const) {
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.arc(x + d * co * 0.6, y, co * 0.19, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Màn hình kết quả của chương trình: nền sẫm chữ sáng, luôn thấy các dòng cuối. `loi` là dòng báo lỗi in cuối cùng. */
export function veManHinh(ctx: CanvasRenderingContext2D, k: Khung, dong: readonly string[], c: Palette, co: number, them: { tieuDe?: string; loi?: string; moi?: boolean } = {}): void {
  if (k.w < 20 || k.h < 20) return
  ctx.save()
  const r = co * 0.6
  c = { ...c, ink: mauToi(ctx, c), surface: mauSang(ctx, c) } // màn hình luôn nền sẫm chữ sáng, kể cả khi hình có phông tối
  veKhung(ctx, k.x + 3, k.y + 5, k.w, k.h, r, phaMau(ctx, c.ink, c.surface, 0.25), null)
  veKhung(ctx, k.x, k.y, k.w, k.h, r, phaMau(ctx, c.ink, c.surface, 0.03), them.moi ? c.yellow : phaMau(ctx, c.ink, c.surface, 0.3), (them.moi ? 4 : 2) * c.line)
  ctx.beginPath()
  ctx.roundRect(k.x, k.y, k.w, k.h, r)
  ctx.clip()
  // Thanh tiêu đề của cửa sổ.
  ctx.fillStyle = phaMau(ctx, c.ink, c.surface, 0.16)
  ctx.fillRect(k.x, k.y, k.w, co * 1.5)
  dauBaCham(ctx, k.x + k.w - co * 2.6, k.y + co * 0.75, co, c)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillStyle = phaMau(ctx, c.ink, c.surface, 0.72)
  phongChu(ctx, c, co * 0.8, true)
  ctx.fillText(them.tieuDe ?? 'Màn hình', k.x + r, k.y + co * 0.8)
  const cao = co * 1.35
  const soDong = Math.max(1, Math.floor((k.h - co * 1.7 - r * 0.4) / cao))
  // Dòng quá dài thì xuống hàng như cửa sổ thật.
  phongMa(ctx, co)
  const motChu = rongChu(ctx, '0')
  const toiDa = Math.max(6, Math.floor((k.w - 2 * r) / motChu))
  const cat = (d: string): string[] => {
    const kt = [...d]
    const kq: string[] = []
    for (let i = 0; i < Math.max(1, kt.length); i += toiDa) kq.push(kt.slice(i, i + toiDa).join(''))
    return kq
  }
  const tatCa = [...dong.slice(-soDong).flatMap(cat).map((d) => [d, false] as const), ...(them.loi ? ngatDong(ctx, them.loi, k.w - 2 * r).map((d) => [d, true] as const) : [])].slice(-soDong)
  tatCa.forEach(([d, loi], i) => {
    ctx.fillStyle = loi ? phaMau(ctx, c.red, c.surface, 0.35) : c.surface
    ctx.fillText(d, k.x + r, k.y + co * 1.85 + cao * (i + 0.35))
  })
  ctx.restore()
}

/** Hộp đựng giá trị của một biến: thẻ tên ở trên, giá trị ở giữa, tên kiểu ở dưới. `noi`: biến vừa đổi. */
export function veHopBien(ctx: CanvasRenderingContext2D, k: Khung, b: { ten: string; giaTri: string; kieu?: string }, c: Palette, co: number, noi = false): void {
  ctx.save()
  c = giaySang(ctx, c)
  const cao = co * 1.35
  const y = k.y + cao * 0.62
  const h = k.h - cao * 0.62
  // Thùng giấy nhìn xiên: mặt trước ghi giá trị, nhãn tên dán trên mép.
  const day = co * 0.5
  k = { ...k, w: k.w - day }
  veHopXien(ctx, k.x, y, k.w, h, day, phaMau(ctx, c.surface, c.yellow, noi ? 0.85 : 0.38), c, noi ? c.accent : c.ink, (noi ? 3 : 1.6) * c.line)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  // Thẻ tên dán lên mép trên của hộp.
  phongMa(ctx, co * 0.95, true)
  const wTen = Math.min(k.w - co * 0.3, rongChu(ctx, b.ten) + co)
  veKhung(ctx, k.x + (k.w - wTen) / 2, k.y, wTen, cao, co * 0.35, noi ? c.accent : c.surface, noi ? c.accent : c.ink, 1.6 * c.line)
  ctx.fillStyle = noi ? c.surface : c.text
  chuVua(ctx, b.ten, k.x + k.w / 2, k.y + cao * 0.53, wTen - co * 0.4, co * 0.95, PHONG_MA, true)
  const coKieu = b.kieu ? co * 0.95 : 0
  ctx.fillStyle = c.text
  chuVua(ctx, b.giaTri, k.x + k.w / 2, k.y + cao + (k.h - cao - coKieu) / 2, k.w - co * 0.7, co * 1.3, PHONG_MA, true)
  if (b.kieu) {
    ctx.fillStyle = c.muted
    chuVua(ctx, b.kieu, k.x + k.w / 2, k.y + k.h - co * 0.7, k.w - co * 0.5, co * 0.8, c.font)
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
  them: { cao?: number; to?: ReadonlyMap<number, string>; conTro?: readonly ConTro[]; vien?: ReadonlySet<number>; anChiSo?: boolean; co?: number } = {},
): void {
  const h = them.cao ?? canh
  const co = them.co ?? Math.min(canh, h) * 0.46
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

/** Hộp biến nhỏ hơn cỡ này thì bỏ dòng tên kiểu, dành chỗ cho giá trị. */
const boKieu = (co: number) => co < 9
/** Xếp chỗ cho mọi biến trong khung rộng `w` với cỡ chữ `co`. Trả về cả chiều cao cần dùng. */
function xepCot(ctx: CanvasRenderingContext2D, khung: readonly KhungHien[], doi: readonly { ten: string; chiSo?: number }[], w: number, co: number, hienTen: boolean): { vung: VungVe[]; cao: number } {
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
        const rong = Math.min(w - 2 * le, Math.max(co * (boKieu(co) ? 3.8 : 5.4), rongChu(ctx, b.giaTri) + co * 1.4))
        if (x > le && x + rong > w - le) xuong()
        const cao = co * (boKieu(co) ? 3.7 : 4.7)
        muc.push({ k: { x, y, w: rong, h: cao }, b, kieu: 'hop', noi })
        x += rong + co * 0.7
        caoHang = cao
      }
    }
    xuong()
    if (f.bien.length === 0) y += co * (hienTen ? 0.6 : 0)
    vung.push({ k: { x: 0, y: y0, w, h: y - y0 }, ten: f.ten, dang, muc })
    y += hienTen ? co * 0.5 : 0
  })
  return { vung, cao: y }
}

/** Như `xepCot`, nhưng khung dẹt mà có hai vùng (chương trình chính và hàm) thì đặt cạnh nhau, chia bề ngang theo số biến. */
function xepBoNho(ctx: CanvasRenderingContext2D, khung: readonly KhungHien[], doi: readonly { ten: string; chiSo?: number }[], k: Khung, co: number, hienTen: boolean): { vung: VungVe[]; cao: number } {
  if (!hienTen || khung.length !== 2 || k.w < k.h * 1.8) return xepCot(ctx, khung, doi, k.w, co, hienTen)
  const [n1, n2] = khung.map((f) => Math.max(1.2, f.bien.length))
  const ho = co * 0.6
  const w1 = ((k.w - ho) * n1) / (n1 + n2)
  const [a, b] = [xepCot(ctx, [khung[0]], [], w1, co, true), xepCot(ctx, [khung[1]], doi, k.w - ho - w1, co, true)]
  const cao = Math.max(a.cao, b.cao)
  const doiCho = (v: VungVe, dx: number, dang: boolean): VungVe => ({ ...v, dang, k: { ...v.k, x: v.k.x + dx, h: cao - co * 0.5 }, muc: v.muc.map((m) => ({ ...m, k: { ...m.k, x: m.k.x + dx } })) })
  return { vung: [...a.vung.map((v) => doiCho(v, 0, false)), ...b.vung.map((v) => doiCho(v, w1 + ho, true))], cao }
}

const nhoCoBoNho = taoNho<number>()
/** Cỡ chữ lớn nhất (tới 1,5 lần cỡ thường) để mọi biến còn nằm gọn trong khung. */
export function coVuaBoNho(ctx: CanvasRenderingContext2D, k: Khung, khung: readonly KhungHien[], coLonNhat: number, hienTen: boolean): number {
  const bien = khung.map((f) => f.bien.map((b) => (b.hang ? `B${b.hang.length}x${Math.max(...b.hang.map((h) => h.length))}` : b.muc ? 'D' : b.giaTri)).join('\t')).join('\n')
  return nhoCoBoNho([k.w.toFixed(1), k.h.toFixed(1), coLonNhat, hienTen, bien].join('|'), () => {
    let co = coLonNhat * 1.5
    while (co > 6 && xepBoNho(ctx, khung, [], k, co, hienTen).cao > k.h) co *= 0.93
    return co
  })
}

/** Tấm kệ gỗ để các thùng biến đứng lên. */
function veKe(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, co: number, c: Palette): void {
  const g = giaySang(ctx, c)
  veHopXien(ctx, x, y, w - co * 0.5, co * 0.34, co * 0.5, phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.35), g.ink, 0.28), g, g.ink, 1.4 * c.line)
}

/** Bộ nhớ: mỗi biến một hộp, danh sách là dãy ô, mỗi lần gọi hàm là một vùng riêng. Tự thu nhỏ cho vừa khung. */
export function veBoNho(
  ctx: CanvasRenderingContext2D,
  k: Khung,
  khung: readonly KhungHien[],
  doi: readonly { ten: string; chiSo?: number }[],
  c: Palette,
  coLonNhat: number,
  them: { trong?: string; hienTen?: boolean; co?: number; conTro?: Readonly<Record<string, readonly string[]>>; u?: number } = {},
): void {
  const hienTen = them.hienTen ?? khung.length > 1
  let co = them.co ?? coVuaBoNho(ctx, k, khung, coLonNhat, hienTen)
  let xep = xepBoNho(ctx, khung, doi, k, co, hienTen)
  while (xep.cao > k.h && co > 6) {
    co *= 0.93
    xep = xepBoNho(ctx, khung, doi, k, co, hienTen)
  }
  ctx.save()
  ctx.translate(k.x, k.y + Math.max(0, Math.min((k.h - xep.cao) / 2, co * 1.2)))
  if (khung.every((f) => f.bien.length === 0) && them.trong) {
    if (!hienTen && k.h > coLonNhat * 4) veKe(ctx, 0, k.h * 0.5 + coLonNhat * 1.2, k.w, coLonNhat, c)
    ctx.fillStyle = c.muted
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, them.trong, k.w / 2, k.h * 0.5, k.w * 0.94, coLonNhat, c.font)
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
    // Các thùng cùng hàng đứng trên một tấm kệ gỗ.
    if (!hienTen) for (const y of new Set(v.muc.flatMap((m) => (m.kieu === 'hop' ? [m.k.y + m.k.h] : [])))) veKe(ctx, 0, y, k.w, co, c)
    for (const m of v.muc) {
      if (m.kieu === 'hop') {
        veHopBien(ctx, m.noi ? { ...m.k, y: m.k.y - (1 - (them.u ?? 1)) * co * 0.7 } : m.k, { ten: m.b.ten, giaTri: m.b.giaTri, kieu: boKieu(co) ? undefined : (TEN_KIEU_NGAN[m.b.kieu] ?? m.b.kieu) }, c, co, m.noi)
        continue
      }
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = m.noi ? mauChu(ctx, c.accent, c) : c.text
      phongMa(ctx, co * 1.05, true)
      ctx.fillText(m.b.ten, m.k.x, m.k.y + co * 0.6)
      const rongTen = rongChu(ctx, m.b.ten)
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

/** Nền của cả khung hình: phông mà bài đã chọn. `vang`: bỏ đồ trang trí, cho cảnh có tấm bảng to che gần hết phông. */
export const nenPhang = (ctx: CanvasRenderingContext2D, view: View, vang = false): void => vePhongNen(ctx, view, vang)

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
const nhoXepBuoc = taoNho<{ co: number; doan: string[][]; tong: number }>()
export function veCacBuoc(ctx: CanvasRenderingContext2D, k: Khung, p: { buoc: readonly string[]; dang: number; phu?: readonly number[] }, c: Palette, coLonNhat: number): void {
  if (k.w < 20 || k.h < 20) return
  ctx.save()
  const r = coLonNhat * 0.6
  veKhung(ctx, k.x, k.y, k.w, k.h, r, c.surface, null)
  const { co, doan, tong } = nhoXepBuoc([k.w.toFixed(1), k.h.toFixed(1), coLonNhat, c.font, p.phu?.join(), ...p.buoc].join('|'), () => {
    let co = coLonNhat
    for (;;) {
      phongChu(ctx, c, co, true) // đo bằng chữ đậm cho chắc vì bước đang làm in đậm
      const doan = p.buoc.map((b, i) => ngatDong(ctx, b, k.w - co * 2.4 - (p.phu?.[i] ?? 0) * co * 1.1))
      const tong = doan.reduce((t, d) => t + d.length * co * 1.28 + co * 0.62, 0)
      if (tong <= k.h - r || co <= CO_DOC) return { co, doan, tong }
      co *= 0.95
    }
  })
  const thut = (i: number) => (p.phu?.[i] ?? 0) * co * 1.1
  const du = Math.max(0, k.h - r - tong) / (p.buoc.length + 1)
  const them = Math.min(du, co * 0.5)
  const caoCua = (d: readonly string[]) => d.length * co * 1.28 + co * 0.62
  // Dài hơn khung thì cuộn cho bước đang làm nằm giữa.
  const thua = tong - (k.h - r)
  const truocDo = doan.slice(0, Math.max(0, p.dang - 1)).reduce((t, d) => t + caoCua(d), 0)
  const cuon = thua > 0 ? Math.max(0, Math.min(thua, truocDo + caoCua(doan[Math.max(0, p.dang - 1)]) / 2 - (k.h - r) / 2)) : 0
  let y = k.y + r * 0.5 + them - cuon
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(k.x, k.y, k.w, k.h, r)
  ctx.clip()
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  doan.forEach((d, i) => {
    const h = caoCua(d)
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
  if (cuon < thua - 1) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + k.h - r * 0.9, co, c)
  if (cuon > 1) dauBaCham(ctx, k.x + k.w - r * 1.6, k.y + r * 0.7, co, c)
  ctx.restore()
  veKhung(ctx, k.x, k.y, k.w, k.h, r, null, c.ink, 2 * c.line)
  ctx.restore()
}

/** Khung lớn nhất của hình thứ hai: chừa hàng nhãn ở trên và lề ba phía. */
export function khungPhu(view: View): Khung {
  const le = Math.max(8, coChu(view, 24) * 0.8)
  const tren = chuaNutPhu(view)
  return { x: le, y: tren, w: view.width - 2 * le, h: view.height - tren - le }
}
