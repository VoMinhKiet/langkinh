import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import type { San } from '../../../../engine/views/veSan.ts'
import { chuVua, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CANH_VIDEO, CHAT_LUONG, CHU, PHU_DE, SO_ANH } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'hoat-hinh') {
    const cao = (i: number) => Math.abs(Math.cos((i / (SO_ANH - 1)) * Math.PI * 2))
    return {
      rieng(ctx, p, _s, nen) {
        const c = giaySang(ctx, nen)
        const [x0, y0] = p(0.03, 0.8)
        const [x1, y1] = p(0.97, 0.97)
        const o = (x1 - x0) / SO_ANH
        const [a, b] = p(0.22, 0.05)
        const [d, e] = p(0.78, 0.74)
        veKhung(ctx, a, b, d - a, e - b, 8, phaMau(ctx, c.surface, c.sky, 0.7), c.ink, 3 * c.line)
        ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.8)
        ctx.fillRect(a + 2, e - (e - b) * 0.14, d - a - 4, (e - b) * 0.14 - 2)
        for (let i = 0; i < SO_ANH; i++) {
          const dang = i === cd.i
          veKhung(ctx, x0 + i * o + 1.5, y0, o - 3, y1 - y0, 4, dang ? phaMau(ctx, c.surface, c.yellow, 0.7) : c.surface, dang ? c.red : c.ink, (dang ? 3 : 1.5) * c.line)
          ctx.fillStyle = c.red
          ctx.beginPath()
          ctx.arc(x0 + (i + 0.5) * o, y1 - (y1 - y0) * (0.2 + 0.55 * cao(i)), Math.min(o, y1 - y0) * 0.12, 0, Math.PI * 2)
          ctx.fill()
        }
      },
      vat: [{ k: 'bong', hinh: 'bong', x: 0.3 + (cd.i / (SO_ANH - 1)) * 0.4, y: 0.57 - 0.36 * cao(cd.i), r: 0.075 }],
    }
  }
  if (cd.loai === 'xuat') {
    const q = CHAT_LUONG[cd.pg ?? 0]
    return {
      vat: [
        { k: 'da', hinh: 'baiHoc', x: 0.2, y: 0.4, r: 0.14, nhan: `${CHU.duAn}\n${CHU.duAnGhi}` },
        { k: 'vd', hinh: 'phim', x: 0.72, y: 0.36, r: 0.13 + 0.05 * (cd.pg ?? 0), noi: true },
        { k: 'mb', hinh: 'o', x: 0.72, y: 0.82, r: 0.085, rk: 0.3, chu: `${q.ten}: ${cd.mb}`, mau: 'yellow' },
      ],
      noi: [{ a: 'da', b: 'vd', mui: true }],
    }
  }
  const dai = cd.dai ?? [1, 1, 1]
  const k = cd.canh ?? 0
  const tong = dai[0] + dai[1] + dai[2]
  // Thước dài vừa đủ cho cả video để các đoạn càng rộng càng tốt.
  const thuoc = Math.max(tong, 6)
  const nhac = Math.min(cd.nhac ?? 0, tong)
  return {
    rieng(ctx, p, _s, c, co) {
      const [a, b] = p(0.27, 0.03)
      const [d, e] = p(0.73, 0.5)
      veKhung(ctx, a, b, d - a, e - b, 8, phaMau(ctx, c.surface, c.sky, 0.6), c.ink, 3 * c.line)
      const [x0, y0] = p(0.13, 0.62)
      const [x1, y1] = p(0.985, 0.985)
      const o = (x1 - x0) / thuoc
      const hH = (y1 - y0) / 3
      ctx.textBaseline = 'middle'
      ctx.fillStyle = c.text
      for (let t = 0; t <= thuoc; t += thuoc > 9 ? 3 : 2) {
        phongChu(ctx, c, co * 0.9)
        ctx.textAlign = 'center'
        ctx.fillText(CHU.giay(t), Math.min(x0 + t * o, x1 - co * 0.7), y0 - co * 0.75)
      }
      const dai1 = (x: number, w: number, hang: number, mau: string, chu: string) => {
        veKhung(ctx, x0 + x * o + 1, y0 + hang * hH + 2, w * o - 2, hH - 4, 5, phaMau(ctx, c.surface, mau, 0.5), c.ink, 1.8 * c.line)
        ctx.fillStyle = c.text
        ctx.textAlign = 'center'
        chuVua(ctx, chu, x0 + (x + w / 2) * o, y0 + (hang + 0.52) * hH, w * o - 8, co, c.font, true)
      }
      const nhanDai = [CHU.hinh, CHU.chu, CHU.nhac]
      nhanDai.forEach((n, i) => {
        ctx.fillStyle = c.text
        ctx.textAlign = 'right'
        chuVua(ctx, n, x0 - co * 0.4, y0 + (i + 0.52) * hH, x0 - co * 0.4 - 4, co, c.font, true)
      })
      let x = 0
      dai.forEach((w, i) => {
        dai1(x, w, 0, [c.green, c.blue, c.particle2][i], CANH_VIDEO[i].ten)
        dai1(x, w, 1, c.yellow, CHU.doan(i + 1))
        x += w
      })
      dai1(0, nhac, 2, c.red, CHU.nhac)
      if (nhac < tong) {
        ctx.globalAlpha = 0.6
        dai1(nhac, tong - nhac, 2, c.surface, CHU.im)
        ctx.globalAlpha = 1
      }
      const xV = x0 + (cd.i >= tong ? tong : cd.i + 0.5) * o
      ctx.strokeStyle = c.red
      ctx.fillStyle = c.red
      ctx.lineWidth = 3.4 * c.line
      ctx.beginPath()
      ctx.moveTo(xV, y0 - co * 0.2)
      ctx.lineTo(xV, y1)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(xV - co * 0.45, y0 - co * 0.5)
      ctx.lineTo(xV + co * 0.45, y0 - co * 0.5)
      ctx.lineTo(xV, y0 + co * 0.15)
      ctx.fill()
    },
    vat: [{ k: `c${k}`, hinh: CANH_VIDEO[k].hinh, x: 0.5, y: 0.18, r: 0.105 }],
    chu: [{ chu: PHU_DE[k], x: 0.5, y: 0.41, w: 0.42, dam: true }],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san)
