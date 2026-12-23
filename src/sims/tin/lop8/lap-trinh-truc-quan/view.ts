import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { giaySang, veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { veThanMeo } from '../../../../engine/views/veDoVat.ts'
import { type Canh, CHU, LON_NHAT } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Hình tròn đang tính: viền đậm khi đã có chu vi, tô kín khi đã có diện tích. */
function veHinhTron(ctx: Ctx, x: number, y: number, r: number, t: NonNullable<Canh['tron']>, c: Palette, co: number): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = t.to ? phaMau(ctx, c.surface, c.green, 0.6) : c.surface
  ctx.fill()
  ctx.strokeStyle = t.vien ? c.red : c.ink
  ctx.lineWidth = (t.vien ? 6 : 2) * c.line
  ctx.setLineDash(t.vien ? [] : [5, 5])
  ctx.stroke()
  ctx.setLineDash([])
  ctx.strokeStyle = c.ink
  ctx.fillStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + r, y)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, 3.4 * c.line, 0, Math.PI * 2)
  ctx.fill()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, t.r, x, y - co * 0.95, r * 1.7, co * 1.1, c.font, true)
}
/** Mỗi số đã cộng là một chồng khối vuông; số bị mất chỉ còn viền đứt. */
function veChong(ctx: Ctx, x: number, y: number, w: number, h: number, ds: NonNullable<Canh['chong']>, c: Palette, co: number): void {
  const n = Math.max(4, ds.length, ...ds.map((v) => v.so))
  const o = Math.min(w / n / 1.12, (h - co * 1.6) / n)
  const g = giaySang(ctx, c)
  const day = y + h - co * 1.6
  ds.forEach((v, i) => {
    const ox = x + i * o * 1.12
    for (let j = 0; j < v.so; j++) {
      const oy = day - (j + 1) * o
      if (v.mat) {
        ctx.setLineDash([3, 3])
        veKhung(ctx, ox + 1, oy + 1, o - 3, o - 3, 2, null, c.muted, 1.5 * c.line)
        ctx.setLineDash([])
      } else veHopXien(ctx, ox, oy + o * 0.14, o * 0.84, o * 0.84, o * 0.16, [c.blue, c.green, c.yellow, c.particle2, c.red, c.sky][i % 6], g)
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = v.mat ? c.muted : c.text
    chuVua(ctx, `+${v.so}`, ox + o / 2, day + co * 0.8, o * 1.1, co, c.font, true)
  })
}

export function san(cd: Canh): San {
  const m = cd.may
  if (cd.loai === 've') {
    const [a, b, d, e] = cd.bao
    const tl = Math.min(0.62 / Math.max(b - a, 60), 0.62 / Math.max(e - d, 60))
    const cho = (x: number, y: number) => ({ dx: (x - (a + b) / 2) * tl, dy: -(y - (d + e) / 2) * tl })
    return {
      rieng(ctx, p, s, c) {
        const [x0, y0] = p(0.5, 0.5)
        ctx.strokeStyle = c.red
        ctx.lineCap = 'round'
        ctx.lineWidth = 5 * c.line
        for (const [x1, y1, x2, y2] of m.net) {
          const [q, r] = [cho(x1, y1), cho(x2, y2)]
          ctx.beginPath()
          ctx.moveTo(x0 + q.dx * s, y0 + q.dy * s)
          ctx.lineTo(x0 + r.dx * s, y0 + r.dy * s)
          ctx.stroke()
        }
      },
      vat: [{ k: 'meo', hinh: 'meo', x: 0.5, y: 0.5, ...cho(m.x, m.y), r: 0.08 }],
    }
  }
  if (cd.loai === 'doan') {
    const [lo, hi] = cd.khoang
    const doan = Number(m.traLoi || 0)
    return {
      dat: 0.86,
      rieng(ctx, p, _s, c, co) {
        const [x0, y0] = p(0.04, 0.06)
        const [x1, y1] = p(0.96, 0.34)
        const [o, cao] = [(x1 - x0) / 15, (y1 - y0) / 2]
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        for (let i = 1; i <= LON_NHAT; i++) {
          const [x, y] = [x0 + ((i - 1) % 15) * o, y0 + Math.floor((i - 1) / 15) * cao]
          const con = i >= lo && i <= hi
          const dang = i === doan
          veKhung(ctx, x + 1.5, y + 1.5, o - 3, cao - 3, 4, con || dang ? phaMau(ctx, c.surface, dang ? c.yellow : c.green, dang ? 0.8 : 0.4) : null, dang ? c.ink : c.grid, dang ? 2.4 * c.line : 1.2)
          ctx.fillStyle = con || dang ? c.text : c.muted
          ctx.globalAlpha = con || dang ? 1 : 0.55
          phongChu(ctx, c, Math.min(co, o * 0.55, cao * 0.6), con || dang)
          ctx.fillText(String(i), x + o / 2, y + cao / 2)
          ctx.globalAlpha = 1
        }
      },
      vat: [
        { k: 'meo', hinh: 'meo', x: 0.2, y: 0.76, r: 0.13 },
        { k: 'khoa', hinh: 'ban1', x: 0.84, y: 0.74, r: 0.18, net: m.noi.startsWith('Đúng') ? 'cuoi' : 'vui' },
      ],
      chu: [{ chu: CHU.con(lo, hi), x: 0.5, y: 0.93, dam: true }],
      thoai: [...(m.noi ? [{ k: 'meo', chu: m.noi, x: 0.32, y: 0.5, w: 0.3 }] : []), ...(doan ? [{ k: 'khoa', chu: String(doan), x: 0.66, y: 0.5, w: 0.16 }] : [])],
    }
  }
  return {
    dat: 0.86,
    rieng(ctx, p, s, c, co) {
      veThanMeo(ctx, ...p(0.12, 0.8), s * 0.14, c)
      if (cd.tron) {
        const [x, y] = p(0.25, 0.3)
        veHinhTron(ctx, x, y, Math.min(s * 0.25, p(0.19, 0)[0]), cd.tron, c, co)
      }
      if (cd.chong) {
        const [x0, y0] = p(0.04, 0.06)
        const [x1, y1] = p(0.44, 0.6)
        veChong(ctx, x0, y0, x1 - x0, y1 - y0, cd.chong, c, co)
      }
    },
    vat: [
      { k: 'meo', hinh: 'meo', x: 0.12, y: 0.8, dy: -0.135, r: 0.125 },
      ...cd.bien.map(({ ten, gt, kieu }, i): Vat => ({ k: `b${ten}`, hinh: 'o', x: 0.74, y: 0.12 + i * 0.155, r: 0.066, rk: 0.48, chu: `${ten}: ${gt}  (${kieu})`, mau: kieu === CHU.logic ? 'yellow' : 'accent' })),
    ],
    thoai: m.noi ? [{ k: 'meo', chu: m.noi, x: 0.5, y: 0.87, w: 0.5 }] : [],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
