import { dongDang } from '../../../../engine/models/python/baiPython.ts'
import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import type { NetMat } from '../../../../engine/views/nhanVat.ts'
import { MAU_AO, veBanNho } from '../../../../engine/views/veDoVat.ts'
import { chuaNut, coChu, nenPhang, veChuongTrinh, veDayBien, veDayO, veKhung } from '../../../../engine/views/veTin.ts'
import { canhDang, canhSau, conTro, danhSachA, NHIP, theBien, type TrangThai } from './model.ts'

/** Hình chính: các bạn xếp hàng, dưới chân là danh sách A với các mũi tên chỉ số, dưới cùng là các biến. */
export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const n = s.cao.length
  const co = coChu(view, 24)
  const tren = chuaNut(view)
  const canh = Math.min((w - co * 1.6) / n, h * 0.3)
  const x0 = (w - canh * n) / 2
  const dat = h * 0.585
  ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.55)
  ctx.fillRect(0, dat, w, h - dat)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, dat)
  ctx.lineTo(w, dat)
  ctx.stroke()

  // Dãy số A trong máy, mũi tên i, j, iMin và thẻ biến.
  const mau = { i: c.red, j: c.blue, iMin: c.green } as Record<string, string>
  const oCao = Math.min(canh * 0.6, h * 0.105)
  const a = danhSachA(s)
  const cd = canhDang(s)
  const cs = canhSau(s)
  const to = new Map(cd.dungCho.flatMap((d, i) => (d ? [[i, c.green] as const] : [])))
  veDayO(ctx, a, x0, dat + h * 0.022, canh, c, { cao: oCao, to, conTro: conTro(s).map((k) => ({ ...k, mau: mau[k.ten] })) })
  const cc = Math.min(co, h * 0.07)
  veDayBien(ctx, { x: co * 0.6, y: h - cc * 2.1, w: w - co * 1.2, h: cc * 1.8 }, theBien(s), c, cc)

  // Các bạn: chênh lệch chiều cao được phóng to cho dễ thấy.
  const u = sangBuocSau(s, NHIP)
  const [thap, caoN] = [Math.min(...s.cao), Math.max(...s.cao)]
  const ghe = h * 0.075
  const toiDa = dat - tren - ghe - h * 0.03
  const dau = Math.min(canh * 0.62, toiDa * 0.38)
  const cao = (v: number) => (caoN === thap ? 0.8 : 0.6 + (0.4 * (v - thap)) / (caoN - thap)) * toiDa
  // Bạn đang đứng trên ghế vẽ sau cùng để không bị che.
  const thuTu = s.cao.map((_, i) => i).sort((p, q) => Number(p === cd.giu || p === cs.giu) - Number(q === cd.giu || q === cs.giu))
  for (const b of thuTu) {
    const di = cs.cho[b] - cd.cho[b]
    const x = x0 + (cd.cho[b] + di * u + 0.5) * canh
    const tren1 = b === cd.giu ? 1 : 0
    const tren2 = b === cs.giu ? 1 : 0
    const nang = ghe * (tren1 + (tren2 - tren1) * u) + (di < 0 && !tren1 ? Math.sin(Math.PI * u) * h * 0.05 : 0)
    if (tren1 || tren2) veKhung(ctx, x - canh * 0.34, dat - ghe * (tren1 + (tren2 - tren1) * u), canh * 0.68, ghe * (tren1 + (tren2 - tren1) * u), 3, c.yellow, c.ink, 2 * c.line)
    const dangSo = cd.so.includes(b)
    if (dangSo) {
      // Vệt sáng dưới chân hai bạn đang được so.
      ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.7)
      ctx.beginPath()
      ctx.ellipse(x, dat - nang, canh * 0.44, h * 0.022, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
    const net: NetMat = dangSo ? 'ngac' : cd.dungCho[cd.cho[b]] ? 'cuoi' : 'vui'
    veBanNho(ctx, x, dat - nang, cao(s.cao[b]), dau, c[MAU_AO[b % MAU_AO.length]], net, c, b % 3)
    if (b === cd.thapNhat) {
      // Mũi tên chỉ bạn thấp nhất đang được nhớ.
      const y = dat - nang - cao(s.cao[b]) - dau * 0.12
      ctx.fillStyle = c.green
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.6 * c.line
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x - dau * 0.28, y - dau * 0.38)
      ctx.lineTo(x + dau * 0.28, y - dau * 0.38)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
  }
}

export function drawMa(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coChu(view, 24)
  const le = Math.max(8, co * 0.8)
  const tren = chuaNut(view)
  veChuongTrinh(ctx, { x: le, y: tren, w: w - 2 * le, h: h - tren - le }, { dong: s.dong, dang: dongDang(s) }, c, co * 1.1)
}
