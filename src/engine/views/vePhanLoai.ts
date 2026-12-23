// Vẽ trò chơi xếp thẻ (models/phanLoai.ts). Luật chơi chỉ có một, còn hình thì đổi theo phông nền của bài:
// giỏ mây, rương kho báu điểm ảnh, cửa ánh sáng, băng chuyền thùng hàng, quẹt thẻ hai bên. Bấm được vào chỗ chọn, vào thẻ và chấm tiến độ.
import { chonGio, chonSai, dangDap, moTheSo, NHIP_THE, soThe, type The, type TrangThaiThe } from '../models/phanLoai.ts'
import type { TenPhong } from '../models/phongNen.ts'
import type { DiemVe, Palette, Params, View } from '../models/types.ts'
import { BIEU_TUONG, veBieuTuong, type TenBieuTuong } from './bieuTuong.ts'
import { phaMau, rongChu, taoNho } from './drawing.ts'
import { datMay, mauSang, mauToi, veKhoi } from './khoi3d.ts'
import { veMat, type NetMat } from './nhanVat.ts'
import { veDauDungSai } from './veDoVat.ts'
import { CO_DOC, chuVua, coTo, nenPhang, ngatDong, phongChu, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
type KieuChoi = 'gio' | 'ruong' | 'cua' | 'bangChuyen' | 'quet'
const MAU_GIO = ['blue', 'yellow', 'green', 'red', 'particle2'] as const

const KIEU: Partial<Record<TenPhong, KieuChoi>> = {
  diemAnh: 'ruong', nuoc: 'ruong', dem: 'cua', mach: 'cua', banVe: 'cua', dongLenh: 'cua', sanKhau: 'cua', chat: 'quet', phanMem: 'quet', kho: 'bangChuyen', pho: 'bangChuyen', banDo: 'bangChuyen',
}
/** Kiểu đang vẽ, để bấm trên hình khớp với chỗ đã vẽ. */
let kieuVe: KieuChoi = 'gio'

/** Chỗ của các ô chọn, thẻ đang hỏi và chấm tiến độ. */
function boCuc(kieu: KieuChoi, w: number, h: number, soGio: number, tongThe: number) {
  const cham = Math.min(h * 0.028, 10)
  const chung = { cham: (i: number) => ({ x: w / 2 + (i - (tongThe - 1) / 2) * cham * 3.4, y: h * 0.05, r: cham }) }
  if (kieu === 'quet') {
    const trai = Math.ceil(soGio / 2)
    const wo = Math.min(w * 0.28, h * 0.6)
    const wt = Math.min(w * 0.38, h * 0.72)
    return {
      ...chung,
      gio: (i: number): Khung => {
        const [ben, hang, tong] = i < trai ? [-1, i, trai] : [1, i - trai, soGio - trai]
        const ho = Math.min(h * 0.6, (h * 0.8) / tong - h * 0.04)
        const giua = w / 2 + ben * (wt / 2 + (w / 2 - wt / 2) / 2)
        return { x: giua - wo / 2, y: h * 0.53 + (hang - (tong - 1) / 2) * (ho + h * 0.04) - ho / 2, w: wo, h: ho }
      },
      the: { x: w / 2 - wt / 2, y: h * 0.13, w: wt, h: h * 0.8 },
    }
  }
  const rongGio = Math.min((w * 0.96) / soGio, h * 0.95)
  const x0 = (w - rongGio * soGio) / 2
  const caoGio = h * (kieu === 'cua' ? 0.4 : 0.35)
  const caoThe = h * (kieu === 'bangChuyen' ? 0.4 : kieu === 'cua' ? 0.41 : 0.45)
  return {
    ...chung,
    gio: (i: number): Khung => ({ x: x0 + i * rongGio + rongGio * 0.05, y: h - caoGio - h * 0.025, w: rongGio * 0.9, h: caoGio }),
    the: { x: w / 2 - Math.min(w * 0.3, h * 0.52), y: h * 0.1, w: Math.min(w * 0.6, h * 1.04), h: caoThe },
  }
}

/** Biểu tượng trên thẻ nếu tên hình có trong bộ. */
const veHinhThe = (ctx: Ctx, ten: string, x: number, y: number, r: number, c: Palette) => {
  if (ten in BIEU_TUONG) veBieuTuong(ctx, ten as TenBieuTuong, x, y, r, c)
}

interface OChon {
  k: Khung
  ten: string
  mau: string
  dung: boolean
  nham: boolean
  net: NetMat
  /** Các thẻ đã nằm trong ô. */
  co: readonly The[]
}
const nhoTen = taoNho<{ cd: number; dong: string[] }>()
/** Tên ô chọn, mặt cười và các thẻ đã xếp, nằm trong vùng `k`. */
function veTen(ctx: Ctx, o: OChon, k: Khung, c: Palette, co: number, them: { mat?: number; chu?: string } = {}): void {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const x = k.x + k.w / 2
  const coMat = them.mat !== 0
  const rn = Math.min(k.h * 0.12, k.w / Math.max(4, o.co.length) / 2.3)
  const conLai = (r: number) => k.h - (coMat ? r * 2.1 : 0) - rn * 2.3
  let rm = Math.min(k.h * 0.2, k.w * 0.17) * 0.86
  // Ô thấp tới mức hai dòng tên phải thu nhỏ thì mọi ô cùng bỏ mặt cười, vì chữ phải đọc được.
  if (conLai(rm) / 2 / 1.18 < Math.min(co * 0.85, CO_DOC)) rm = 0
  // Cỡ chữ lớn nhất mà tên, sau khi ngắt dòng ở đúng cỡ đó, nằm gọn trong chỗ còn lại.
  const { cd, dong } = nhoTen([k.w.toFixed(1), conLai(rm).toFixed(1), co, c.font, o.ten].join('|'), () => {
    for (let cd = co; ; cd *= 0.95) {
      phongChu(ctx, c, cd, true)
      const dong = ngatDong(ctx, o.ten, k.w * 0.96)
      const rong = Math.max(...dong.map((d) => rongChu(ctx, d)))
      if (cd < 6 || (dong.length * cd * 1.18 <= conLai(rm) && rong <= k.w * 0.98)) return { cd, dong }
    }
  })
  if (coMat && rm) veMat(ctx, x, k.y + rm * 1.1, rm, o.net, c)
  ctx.fillStyle = them.chu ?? c.text
  const y = k.y + (!coMat ? k.h * 0.36 : rm ? rm * 2.1 + (dong.length * cd * 1.18) / 2 : conLai(0) / 2)
  dong.forEach((d, j) => chuVua(ctx, d, x, y + (j - (dong.length - 1) / 2) * cd * 1.18, k.w * 0.96, cd, c.font, true))
  o.co.forEach((t, j) => veHinhThe(ctx, t.hinh, x + (j - (o.co.length - 1) / 2) * rn * 2.3, k.y + k.h - rn * 1.1, rn, c))
}

const VE_O: Record<KieuChoi, (ctx: Ctx, o: OChon, view: View, co: number) => void> = {
  gio(ctx, o, { palette: c }, co) {
    const { k, mau } = o
    ctx.save()
    ctx.lineJoin = 'round'
    ctx.fillStyle = c.ink
    ctx.globalAlpha = 0.13
    ctx.beginPath()
    ctx.ellipse(k.x + k.w / 2, k.y + k.h, k.w * 0.46, k.h * 0.06, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
    const than = () => {
      ctx.beginPath()
      ctx.moveTo(k.x + k.w * 0.05, k.y + k.h * 0.05)
      ctx.lineTo(k.x + k.w * 0.95, k.y + k.h * 0.05)
      ctx.quadraticCurveTo(k.x + k.w * 0.93, k.y + k.h * 0.8, k.x + k.w * 0.84, k.y + k.h)
      ctx.lineTo(k.x + k.w * 0.16, k.y + k.h)
      ctx.quadraticCurveTo(k.x + k.w * 0.07, k.y + k.h * 0.8, k.x + k.w * 0.05, k.y + k.h * 0.05)
      ctx.closePath()
    }
    than()
    ctx.fillStyle = phaMau(ctx, c.surface, mau, o.dung ? 0.72 : 0.36)
    ctx.fill()
    // Nan đan.
    ctx.save()
    ctx.clip()
    ctx.strokeStyle = phaMau(ctx, c.surface, mau, o.dung ? 0.9 : 0.52)
    ctx.lineWidth = 2 * c.line
    ctx.setLineDash([k.w * 0.055, k.w * 0.035])
    for (let i = 1; i < 9; i++) {
      ctx.lineDashOffset = (i % 2) * k.w * 0.045
      ctx.beginPath()
      ctx.moveTo(k.x, k.y + (k.h * i) / 9)
      ctx.lineTo(k.x + k.w, k.y + (k.h * i) / 9)
      ctx.stroke()
    }
    ctx.restore()
    than()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.stroke()
    veKhung(ctx, k.x + k.w * 0.11, k.y + k.h * 0.17, k.w * 0.78, k.h * 0.6, k.h * 0.1, phaMau(ctx, c.surface, mau, o.dung ? 0.3 : 0.07), null)
    ctx.restore()
    veKhung(ctx, k.x, k.y - k.h * 0.05, k.w, k.h * 0.15, k.h * 0.07, mau, o.dung || o.nham ? c.accent : c.ink, (o.dung || o.nham ? 3.6 : 2.2) * c.line)
    veTen(ctx, o, { x: k.x + k.w * 0.13, y: k.y + k.h * 0.16, w: k.w * 0.74, h: k.h * 0.8 }, c, co)
  },
  /** Rương kho báu ghép từ ô vuông, nắp bật mở khi đúng. */
  ruong(ctx, o, { palette: c }, co) {
    const { k, mau } = o
    const e = Math.max(3, Math.round(Math.min(k.w / 26, k.h / 15)))
    const w = Math.floor(k.w / e)
    const h = Math.floor(k.h / e)
    const [x0, y0] = [k.x + (k.w - w * e) / 2, k.y + k.h - h * e]
    const to = (x: number, y: number, a: number, b: number, m: string) => {
      ctx.fillStyle = m
      ctx.fillRect(x0 + x * e, y0 + y * e, a * e, b * e)
    }
    const dam = phaMau(ctx, mau, c.ink, 0.38)
    const nhat = phaMau(ctx, c.surface, mau, 0.42)
    const nap = Math.max(3, Math.round(h * 0.2))
    const mo = o.dung ? 2 : 0
    if (o.nham) to(-1, nap - 1, w + 2, h - nap + 2, c.red)
    if (mo) to(2, nap - 2, w - 4, 3, c.yellow)
    to(0, nap, w, h - nap, c.ink)
    to(1, nap + 1, w - 2, h - nap - 2, mau)
    to(1, h - 2, w - 2, 1, dam)
    to(2, nap + 2, w - 4, h - nap - 4, o.dung ? phaMau(ctx, c.surface, c.yellow, 0.35) : nhat)
    to(1, -mo, w - 2, 1, c.ink)
    to(0, 1 - mo, w, nap - 1, c.ink)
    to(1, 1 - mo, w - 2, nap - 2, mau)
    to(1, 1 - mo, w - 2, 1, phaMau(ctx, mau, c.surface, 0.5))
    to(Math.floor(w / 2) - 1, nap - 2 - mo, 3, 3, c.yellow)
    veTen(ctx, o, { x: k.x + k.w * 0.12, y: y0 + (nap + 2) * e, w: k.w * 0.76, h: k.h - (nap + 3) * e }, c, co)
  },
  /** Cửa ánh sáng: khung vòm phát sáng, mở ra khi đúng. */
  cua(ctx, o, { palette: c }, co) {
    const { k, mau } = o
    const vom = (dem: number) => {
      const r = Math.min(k.w * 0.22, k.h * 0.35)
      ctx.beginPath()
      ctx.roundRect(k.x + dem, k.y + dem, k.w - 2 * dem, k.h - 2 * dem, [Math.max(0, r - dem), Math.max(0, r - dem), 6, 6])
    }
    ctx.save()
    const g = ctx.createLinearGradient(0, k.y, 0, k.y + k.h)
    g.addColorStop(0, phaMau(ctx, c.surface, mau, o.dung ? 0.6 : 0.34))
    g.addColorStop(1, phaMau(ctx, c.surface, mau, o.dung ? 0.32 : 0.1))
    vom(0)
    ctx.fillStyle = g
    ctx.fill()
    const vien = o.nham ? c.red : mau
    for (const [r, a] of o.dung ? [[14, 0.2], [8, 0.35], [3.4, 1]] : [[8, 0.16], [2.6, 1]]) {
      vom(0)
      ctx.globalAlpha = a
      ctx.strokeStyle = vien
      ctx.lineWidth = r * c.line
      ctx.stroke()
    }
    vom(6 * c.line)
    ctx.globalAlpha = 0.4
    ctx.lineWidth = 1.2 * c.line
    ctx.stroke()
    ctx.restore()
    veTen(ctx, o, { x: k.x + k.w * 0.1, y: k.y + k.h * 0.12, w: k.w * 0.8, h: k.h * 0.82 }, c, co)
  },
  /** Thùng hàng 3D mở nắp. */
  bangChuyen(ctx, o, view, co) {
    const { palette: c } = view
    const { k, mau } = o
    const [dai, cao] = [k.w / 100, (k.h * 0.86) / 100]
    const m = datMay(0, 13, { x: k.x, y: k.y, w: k.w, h: k.h }, { x1: -dai / 2, x2: dai / 2, y1: 0, y2: cao, z1: -0.35, z2: 0.35 }, 9)
    const thung = phaMau(ctx, mauSang(ctx, c), mau, 0.55)
    veKhoi(ctx, m, {
      x: 0, y: 0, z: 0, w: dai, h: cao, d: 0.7, mau: thung, sang: o.nham ? c.red : o.dung ? c.green : undefined,
      tren: (g, w, d) => {
        g.fillStyle = phaMau(g, thung, mauToi(g, c), 0.55)
        g.fillRect(w * 0.03, d * 0.12, w * 0.94, d * 0.76)
      },
      truoc: (g, w, h) => {
        g.fillStyle = phaMau(g, mauSang(g, c), mau, o.dung ? 0.3 : 0.1)
        g.beginPath()
        g.roundRect(w * 0.05, h * 0.08, w * 0.9, h * 0.84, 6)
        g.fill()
      },
    }, view)
    veTen(ctx, o, { x: k.x + k.w * 0.1, y: k.y + k.h * 0.27, w: k.w * 0.8, h: k.h * 0.64 }, c, co)
  },
  /** Ô lớn hai bên để quẹt thẻ sang. */
  quet(ctx, o, { palette: c }, co) {
    const { k, mau } = o
    veKhung(ctx, k.x, k.y + 5, k.w, k.h, 20, phaMau(ctx, mau, c.ink, 0.35), null)
    veKhung(ctx, k.x, k.y, k.w, k.h, 20, phaMau(ctx, c.surface, mau, o.dung ? 0.6 : 0.24), o.nham ? c.red : mau, (o.nham || o.dung ? 5 : 3) * c.line)
    veTen(ctx, o, { x: k.x + k.w * 0.07, y: k.y + k.h * 0.1, w: k.w * 0.86, h: k.h * 0.82 }, c, co)
  },
}

/** Thẻ đang hỏi, tâm ở (0, 0). */
function veThe(ctx: Ctx, the: The, k: Khung, c: Palette, co: number, kieu: KieuChoi, xong: boolean): void {
  const { w, h } = k
  const bo = kieu === 'ruong' ? 0 : kieu === 'quet' ? 22 : 14
  const nen = xong ? phaMau(ctx, c.surface, c.green, 0.24) : c.surface
  veKhung(ctx, -w / 2 + 3, -h / 2 + 6, w, h, bo, phaMau(ctx, c.surface, c.ink, 0.3), null)
  veKhung(ctx, -w / 2, -h / 2, w, h, bo, nen, kieu === 'cua' ? c.accent : c.ink, 2.6 * c.line)
  phongChu(ctx, c, co * 1.15, true)
  const dong = ngatDong(ctx, the.ten, w * 0.88)
  const hChu = dong.length * co * 1.4
  const r = Math.min(w * 0.3, (h - hChu - co) * 0.42)
  const yH = -h / 2 + (h - hChu) * 0.47
  // Đĩa màu sau biểu tượng cho hình nổi lên khỏi thẻ.
  ctx.fillStyle = phaMau(ctx, nen, c.accent, 0.14)
  ctx.beginPath()
  if (kieu === 'ruong') ctx.rect(-r * 1.25, yH - r * 1.12, r * 2.5, r * 2.24)
  else ctx.arc(0, yH, r * 1.16, 0, Math.PI * 2)
  ctx.fill()
  veHinhThe(ctx, the.hinh, 0, yH, r * 0.92, c)
  if (xong) veDauDungSai(ctx, r * 1.25, yH + r * 0.7, r * 0.36, true, c)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  dong.forEach((d, j) => chuVua(ctx, d, 0, h / 2 - hChu - co * 0.35 + (j + 0.5) * co * 1.4, w * 0.92, co * 1.15, c.font, true))
}

export function vePhanLoai(ctx: Ctx, s: TrangThaiThe, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const kieu = (kieuVe = KIEU[view.nen ?? 'tron'] ?? 'gio')
  const { bo } = s
  const g = boCuc(kieu, w, h, bo.gio.length, bo.the.length)
  const k = soThe(s)
  const the = bo.the[k]
  const dap = dangDap(s)
  const sai = chonSai(s)
  const co = coTo(view)
  const trong = s.t - s.i * NHIP_THE // thời gian từ đầu cảnh này
  ctx.save()
  ctx.textBaseline = 'middle'
  bo.the.forEach((_, i) => {
    const p = g.cham(i)
    ctx.beginPath()
    if (kieu === 'ruong') ctx.rect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2)
    else ctx.arc(p.x, p.y, p.r * (i === k ? 1.15 : 0.85), 0, Math.PI * 2)
    ctx.fillStyle = i < k || (i === k && dap) ? c.green : i === k ? c.yellow : c.surface
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
  })
  const o = g.the
  if (kieu === 'bangChuyen') veBang(ctx, w, o.y + o.h, h * 0.05, c)
  const u = dap ? Math.min(1, trong / 0.7) : 0
  const e = u * u * (3 - 2 * u)
  if (kieu === 'cua') {
    // Tia sáng từ thẻ rọi xuống cửa đúng.
    if (dap) {
      const d = g.gio(the.gio)
      ctx.globalAlpha = 0.35 * e
      ctx.fillStyle = c[MAU_GIO[the.gio % MAU_GIO.length]]
      ctx.beginPath()
      for (const [x, y] of [[w / 2 - o.w * 0.12, o.y + o.h], [w / 2 + o.w * 0.12, o.y + o.h], [d.x + d.w * 0.92, d.y + d.h * 0.2], [d.x + d.w * 0.08, d.y + d.h * 0.2]]) ctx.lineTo(x, y)
      ctx.fill()
      ctx.globalAlpha = 1
    }
  }
  bo.gio.forEach((ten, i) => {
    const dung = dap && the.gio === i
    const nham = sai === i
    ctx.save()
    ctx.translate(nham && trong < 0.5 ? Math.sin(trong * 40) * 4 : 0, 0)
    const co1 = bo.the.slice(0, k + (dap && trong > 0.7 ? 1 : 0)).filter((t) => t.gio === i)
    const khung = g.gio(i)
    VE_O[kieu](ctx, { k: khung, ten, mau: c[MAU_GIO[i % MAU_GIO.length]], dung, nham, net: nham ? 'ngac' : dung ? 'cuoi' : 'vui', co: co1 }, view, co)
    if (nham || dung) veDauDungSai(ctx, khung.x + khung.w * 0.93, khung.y + khung.h * 0.03, Math.min(h * 0.045, 16 * c.line), dung, c)
    ctx.restore()
  })
  // Thẻ đang hỏi; ở cảnh đáp thì bay vào ô đúng, chỗ cũ hiện lại thẻ có dấu đúng cho người học đọc.
  const dich = g.gio(the.gio)
  if (e < 1) {
    ctx.save()
    ctx.translate(o.x + o.w / 2 + (dich.x + dich.w / 2 - o.x - o.w / 2) * e, o.y + o.h / 2 + (dich.y + dich.h * 0.6 - o.y - o.h / 2) * e)
    ctx.scale(1 - e * 0.78, 1 - e * 0.78)
    if (kieu === 'quet') ctx.rotate(Math.sign(dich.x + dich.w / 2 - w / 2) * e * 0.35)
    veThe(ctx, the, o, c, co, kieu, false)
    ctx.restore()
  } else {
    ctx.save()
    ctx.translate(o.x + o.w / 2, o.y + o.h / 2)
    veThe(ctx, the, o, c, co, kieu, true)
    ctx.restore()
  }
  ctx.restore()
}

/** Băng chuyền chở thẻ. */
function veBang(ctx: Ctx, w: number, y: number, cao: number, c: Palette): void {
  veKhung(ctx, -20, y - cao * 0.1, w + 40, cao, 4, phaMau(ctx, c.ink, c.surface, 0.12), c.ink, 2 * c.line)
  for (let x = cao * 0.8; x < w; x += cao * 2.1) {
    ctx.fillStyle = phaMau(ctx, c.ink, c.surface, 0.55)
    ctx.beginPath()
    ctx.arc(x, y + cao * 0.4, cao * 0.32, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Phần bấm chuột của trò chơi, để bài gọi trong `keo`. */
export const keoPhanLoai = {
  tim(s: TrangThaiThe, d: DiemVe): string | null {
    const g = boCuc(kieuVe, d.width, d.height, s.bo.gio.length, s.bo.the.length)
    for (let i = 0; i < s.bo.gio.length; i++) {
      const o = g.gio(i)
      if (d.x >= o.x && d.x <= o.x + o.w && d.y >= o.y - o.h * 0.1 && d.y <= o.y + o.h) return `gio${i}`
    }
    for (let i = 0; i < s.bo.the.length; i++) {
      const p = g.cham(i)
      if (Math.hypot(d.x - p.x, d.y - p.y) < p.r * 1.8) return `the${i}`
    }
    const t = g.the
    return dangDap(s) && d.x > t.x && d.x < t.x + t.w && d.y > t.y && d.y < t.y + t.h ? 'tiep' : null
  },
  bam: (s: TrangThaiThe, p: Params, ten: string): Params => (ten === 'tiep' ? chonGio(s, p, 0) : ten.startsWith('gio') ? chonGio(s, p, Number(ten.slice(3))) : moTheSo(p, Number(ten.slice(3)))),
}
