import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { mauChu } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuaNut, chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { batO, type Canh, CHU, KET_LUAN, KHA_NANG, MAU, N } from './model.ts'
import { veRobot } from '../../../../engine/views/veDoVat.ts'

/** Chỗ lưới của lần vẽ gần nhất, để biết đang bấm vào ô nào. */
const choLuoi = new WeakMap<object, { x: number; y: number; o: number }>()
function veLuoi(ctx: CanvasRenderingContext2D, l: string, x: number, y: number, o: number, c: Palette, khac?: string): void {
  for (let i = 0; i < N * N; i++) {
    const [ox, oy] = [x + (i % N) * o, y + Math.floor(i / N) * o]
    ctx.fillStyle = l[i] === '#' ? c.ink : c.surface
    ctx.fillRect(ox, oy, o, o)
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 1.2 * c.line
    ctx.strokeRect(ox, oy, o, o)
  }
  if (khac) for (let i = 0; i < N * N; i++) if (khac[i] !== l[i]) {
    ctx.strokeStyle = c.red
    ctx.lineWidth = 3.4 * c.line
    ctx.strokeRect(x + (i % N) * o + 2.5, y + Math.floor(i / N) * o + 2.5, o - 5, o - 5)
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.strokeRect(x, y, o * N, o * N)
}
const san = (cd: Canh): San => {
  if (cd.loai === 'gi') {
    const kn = cd.kn ?? -1
    if (kn === 5) return { dat: 0.84, vat: [{ k: 'r', hinh: 'robot', x: 0.27, y: 0.56, r: 0.2, net: 'cuoi' }, { k: 'n', hinh: 'ban0', x: 0.73, y: 0.6, r: 0.22, net: 'vui' }], chu: [{ chu: `AI ${CHU.robot.toLowerCase()}`, x: 0.27, y: 0.12, w: 0.4, co: 1.2, dam: true, nen: 'green' }, { chu: `AI ${CHU.nguoi.toLowerCase()}`, x: 0.73, y: 0.12, w: 0.4, co: 1.2, dam: true, nen: 'muted' }, { chu: CHU.hepVD, x: 0.27, y: 0.92, w: 0.44, dam: true }, { chu: CHU.tongVD, x: 0.73, y: 0.92, w: 0.44, dam: true }] }
    const vat: Vat[] = [{ k: 'r', hinh: 'robot', x: 0.5, y: 0.74, r: 0.17, net: kn < 0 ? 'vui' : 'cuoi' }]
    const cho = [[0.13, 0.66], [0.24, 0.22], [0.5, 0.17], [0.76, 0.22], [0.87, 0.66]]
    KHA_NANG.forEach((k, i) => vat.push({ k: `k${i}`, hinh: k.hinh, x: cho[i][0], y: cho[i][1], r: i === kn ? 0.115 : 0.09, nhan: k.ten, noi: i === kn, mo: kn >= 0 && i !== kn ? 0.55 : 1 }))
    return { vat, noi: kn >= 0 ? [{ a: 'r', b: `k${kn}`, dam: true, mau: 'accent' }] : [] }
  }
  // Hệ chuyên gia.
  const sang = cd.ketLuan === 1 || cd.ketLuan === 2
  return {
    dat: 0.86,
    vat: [{ k: 'r', hinh: 'robot', x: 0.16, y: 0.66, r: 0.17, net: 'vui' }, { k: 'd', hinh: 'den', x: 0.5, y: 0.7, r: 0.13, mo: sang ? 1 : 0.5, noi: sang }, { k: 'n', hinh: 'ban1', x: 0.84, y: 0.66, r: 0.18, net: cd.ketLuan === undefined ? 'ngac' : 'cuoi' }],
    thoai: [...(cd.hoi && cd.ketLuan === undefined ? [{ k: 'r', chu: cd.hoi, x: 0.28, y: 0.24, w: 0.42 }] : []), ...(cd.dap ? [{ k: 'n', chu: cd.dap, x: 0.76, y: 0.24, w: 0.34 }] : []), ...(cd.ketLuan !== undefined ? [{ k: 'r', chu: KET_LUAN[cd.ketLuan], x: 0.46, y: 0.22, w: 0.78 }] : []), ...(!cd.hoi && cd.ketLuan === undefined ? [{ k: 'n', chu: CHU.den, x: 0.72, y: 0.24, w: 0.4 }] : [])],
  }
}
export function draw(ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  const cd = s.canh[s.i]
  if (s.the || cd.loai !== 'chu' || !cd.luoi) return veKe(ctx, s, view, san)
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const tren = chuaNut(view)
  const co = coTo(view)
  const o = Math.min((h - tren - co * 2.4) / N, (w * 0.4) / N)
  const y = tren + co * 1.8
  const [x1, x2] = [w * 0.25 - (o * N) / 2, w * 0.75 - (o * N) / 2]
  choLuoi.set(s, { x: x1, y, o })
  veLuoi(ctx, cd.luoi, x1, y, o, c)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, CHU.em, w * 0.25, y - co, w * 0.4, co * 1.15, c.font, true)
  if (cd.mau !== undefined) {
    veLuoi(ctx, MAU[cd.mau].hang, x2, y, o, c, cd.luoi)
    ctx.fillStyle = c.text
    chuVua(ctx, `${CHU.mau} ${MAU[cd.mau].so}`, w * 0.75, y - co, w * 0.4, co * 1.15, c.font, true)
  } else veRobot(ctx, w * 0.75, y + o * N * 0.5, o * N * 0.4, cd.kq ? 'ngac' : 'vui', c)
  if (cd.kq) {
    const r = Math.min(co * 1.7, w * 0.06)
    veKhung(ctx, w / 2 - r, y + (o * N) / 2 - r, r * 2, r * 2, r * 0.4, c.yellow, c.ink, 3 * c.line)
    ctx.fillStyle = mauChu(ctx, c.ink, c)
    chuVua(ctx, cd.kq, w / 2, y + (o * N) / 2 + 1, r * 1.8, r * 1.5, c.font, true)
  }
}
export const drawPhu = vePhuKe<Canh>
const goc = keoKe<Canh>(() => ({ vat: [] }))
export const keo: KeoDef<KeVaChoi<Canh>> = {
  ...goc,
  tim: (s, p, d) => {
    if (s.the) return goc.tim(s, p, d)
    const k = choLuoi.get(s)
    if (s.canh[s.i].loai !== 'chu' || !k) return null
    const [cot, hang] = [Math.floor((d.x - k.x) / k.o), Math.floor((d.y - k.y) / k.o)]
    return cot >= 0 && cot < N && hang >= 0 && hang < N ? `o${hang * N + cot}` : null
  },
  bam: (s, p, ten) => (s.the ? goc.bam!(s, p, ten) : ten[0] === 'o' ? batO(p, Number(ten.slice(1))) : p),
}
