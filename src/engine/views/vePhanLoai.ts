// Vẽ trò chơi xếp thẻ vào giỏ (models/phanLoai.ts): thẻ đang hỏi ở trên, các giỏ có mặt ở dưới, chấm tiến độ trên cùng. Bấm được vào giỏ và chấm.
import { chonGio, chonSai, dangDap, moTheSo, NHIP_THE, soThe, type TrangThaiThe } from '../models/phanLoai.ts'
import type { DiemVe, Params, View } from '../models/types.ts'
import { BIEU_TUONG, veBieuTuong, type TenBieuTuong } from './bieuTuong.ts'
import { phaMau } from './drawing.ts'
import { veMat } from './nhanVat.ts'
import { veDauDungSai } from './veDoVat.ts'
import { chuVua, coTo, nenPhang, ngatDong, phongChu, veKhung } from './veTin.ts'

const MAU_GIO = ['blue', 'yellow', 'green', 'red', 'particle2'] as const

function hinhPhanLoai(w: number, h: number, soGio: number, tongThe: number) {
  const rongGio = Math.min((w * 0.96) / soGio, h * 0.95)
  const x0 = (w - rongGio * soGio) / 2
  const caoGio = h * 0.34
  const cham = Math.min(h * 0.03, 10)
  return {
    gio: (i: number) => ({ x: x0 + i * rongGio + rongGio * 0.05, y: h - caoGio - h * 0.025, w: rongGio * 0.9, h: caoGio }),
    the: { x: w / 2 - Math.min(w * 0.3, h * 0.55), y: h * 0.1, w: Math.min(w * 0.6, h * 1.1), h: h * 0.46 },
    cham: (i: number) => ({ x: w / 2 + (i - (tongThe - 1) / 2) * cham * 3.4, y: h * 0.05, r: cham }),
  }
}

/** Biểu tượng trên thẻ nếu tên hình có trong bộ. */
const veHinhThe = (ctx: CanvasRenderingContext2D, ten: string, x: number, y: number, r: number, c: View['palette']) => {
  if (ten in BIEU_TUONG) veBieuTuong(ctx, ten as TenBieuTuong, x, y, r, c)
}

export function vePhanLoai(ctx: CanvasRenderingContext2D, s: TrangThaiThe, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const { bo } = s
  const g = hinhPhanLoai(w, h, bo.gio.length, bo.the.length)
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
    ctx.arc(p.x, p.y, p.r * (i === k ? 1.15 : 0.85), 0, Math.PI * 2)
    ctx.fillStyle = i < k || (i === k && dap) ? c.green : i === k ? c.yellow : c.surface
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
  })
  bo.gio.forEach((ten, i) => {
    const o = g.gio(i)
    const mau = c[MAU_GIO[i % MAU_GIO.length]]
    const dung = dap && the.gio === i
    const nham = sai === i
    const lac = nham && trong < 0.5 ? Math.sin(trong * 40) * 4 : 0
    ctx.save()
    ctx.translate(lac, 0)
    // Quai và thân giỏ.
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.beginPath()
    ctx.moveTo(o.x + o.w * 0.06, o.y)
    ctx.lineTo(o.x + o.w * 0.94, o.y)
    ctx.lineTo(o.x + o.w * 0.87, o.y + o.h)
    ctx.lineTo(o.x + o.w * 0.13, o.y + o.h)
    ctx.closePath()
    ctx.fillStyle = phaMau(ctx, c.surface, mau, dung ? 0.75 : 0.4)
    ctx.lineJoin = 'round'
    ctx.fill()
    ctx.stroke()
    veKhung(ctx, o.x, o.y - o.h * 0.07, o.w, o.h * 0.15, o.h * 0.06, mau, dung || nham ? c.accent : c.ink, (dung || nham ? 3.4 : 2.2) * c.line)
    // Các thẻ đã xếp nằm thành hàng nhỏ trong giỏ.
    const cu = bo.the.slice(0, k + (dap && trong > 0.7 ? 1 : 0)).filter((t) => t.gio === i)
    const rn = Math.min(o.h * 0.12, (o.w * 0.64) / Math.max(4, cu.length) / 2.2)
    cu.forEach((t, j) => veHinhThe(ctx, t.hinh, o.x + o.w / 2 + (j - (cu.length - 1) / 2) * rn * 2.3, o.y + o.h * 0.84, rn, c))
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    phongChu(ctx, c, co, true)
    // Tên hơi dài thì thu nhỏ cho vừa một dòng, dài hẳn mới xuống dòng.
    const dong = ctx.measureText(ten).width < o.w * 0.92 ? [ten] : ngatDong(ctx, ten, o.w * 0.74)
    // Tên ba dòng thì mặt cười nhỏ lại, dời lên để chữ không đè mặt và các thẻ đã xếp.
    const dai = dong.length > 2
    veMat(ctx, o.x + o.w / 2, o.y + o.h * (dai ? 0.18 : 0.27), Math.min(o.h * 0.2, o.w * 0.15) * (dai ? 0.7 : 1), nham ? 'ngac' : dung ? 'cuoi' : 'vui', c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    const cd = dong.length > 1 ? Math.min(co, o.h * (dai ? 0.14 : 0.15)) : co
    dong.forEach((d, j) => chuVua(ctx, d, o.x + o.w / 2, o.y + o.h * (dai ? 0.51 : 0.56) + (j - (dong.length - 1) / 2) * cd * 1.15, o.w * 0.76, cd, c.font, true))
    if (nham || dung) veDauDungSai(ctx, o.x + o.w * 0.92, o.y - o.h * 0.02, Math.min(o.h * 0.13, 16 * c.line), dung, c)
    ctx.restore()
  })
  // Thẻ đang hỏi; ở cảnh đáp thì bay vào giỏ trong 0,7 giây đầu.
  const o = g.the
  const u = dap ? Math.min(1, trong / 0.7) : 0
  const e = u * u * (3 - 2 * u)
  const dich = g.gio(the.gio)
  if (e < 1) {
    const z = 1 - e * 0.75
    ctx.save()
    ctx.translate(o.x + o.w / 2 + (dich.x + dich.w / 2 - o.x - o.w / 2) * e, o.y + o.h / 2 + (dich.y + dich.h * 0.8 - o.y - o.h / 2) * e)
    ctx.scale(z, z)
    veKhung(ctx, -o.w / 2, -o.h / 2, o.w, o.h, 14, c.surface, c.ink, 2.6 * c.line)
    phongChu(ctx, c, co * 1.15, true)
    const dong = ngatDong(ctx, the.ten, o.w * 0.9)
    const hChu = dong.length * co * 1.45
    const r = Math.min(o.w * 0.3, (o.h - hChu) * 0.42)
    veHinhThe(ctx, the.hinh, 0, -o.h / 2 + r * 1.15 + 2, r, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    dong.forEach((d, j) => chuVua(ctx, d, 0, o.h / 2 - hChu - co * 0.1 + (j + 0.5) * co * 1.45, o.w * 0.92, co * 1.15, c.font, true))
    ctx.restore()
  } else {
    // Đã vào giỏ: chỗ cũ hiện tên thẻ và dấu đúng.
    veKhung(ctx, o.x, o.y, o.w, o.h, 14, phaMau(ctx, c.surface, c.green, 0.22), c.ink, 2.6 * c.line)
    const r = o.h * 0.2
    veHinhThe(ctx, the.hinh, o.x + o.w / 2, o.y + o.h * 0.33, r * 1.2, c)
    veDauDungSai(ctx, o.x + o.w / 2 + r * 1.5, o.y + o.h * 0.5, r * 0.5, true, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    phongChu(ctx, c, co * 1.05, true)
    const dong = ngatDong(ctx, the.ten, o.w * 0.9)
    dong.forEach((d, j) => chuVua(ctx, d, o.x + o.w / 2, o.y + o.h * 0.8 + (j - (dong.length - 1) / 2) * co * 1.3, o.w * 0.92, co * 1.05, c.font, true))
  }
  ctx.restore()
}

/** Phần bấm chuột của trò chơi, để bài gọi trong `keo`. */
export const keoPhanLoai = {
  tim(s: TrangThaiThe, d: DiemVe): string | null {
    const g = hinhPhanLoai(d.width, d.height, s.bo.gio.length, s.bo.the.length)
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
