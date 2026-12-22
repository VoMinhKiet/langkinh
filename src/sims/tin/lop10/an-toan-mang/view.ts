import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, COT, daVa, giayDo, matKhauMau, MUC, mucManh, SO_KI_TU, SO_MAY, vietGiay } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'lay') {
    const v = daVa(p.va)
    const troj = p.loai === 2
    const X = (i: number) => 0.11 + (i % COT) * (troj ? 0.17 : 0.26)
    const Y = (i: number) => 0.17 + Math.floor(i / COT) * 0.31
    return {
      vat: [
        ...Array.from({ length: SO_MAY }, (_, i): Vat => {
          const n = cd.nhiem?.includes(i)
          return { k: `m${i}`, hinh: 'mayTinh', x: X(i), y: Y(i), r: 0.1, net: n ? 'ngac' : 'vui', mau: n ? 'red' : v.has(i) ? 'green' : 'sky' }
        }),
        ...Array.from({ length: SO_MAY }, (_, i) => i).filter((i) => v.has(i)).map((i): Vat => ({ k: `kh${i}`, hinh: 'khien', x: X(i), y: Y(i), dx: 0.1, dy: 0.06, r: 0.045 })),
        ...(cd.nhiem ?? []).map((i): Vat => ({ k: `v${i}`, hinh: troj ? 'troChoi' : 'virus', x: X(i), y: Y(i), dx: -0.1, dy: -0.06, r: 0.05, tu: 'v0' })),
        ...(troj ? [{ k: 'trom', hinh: 'ban0', x: 0.9, y: 0.36, r: 0.17, mau: 'muted', net: (cd.lo ?? 0) ? 'cuoi' : 'vui', nhan: CHU.trom } as Vat] : []),
        ...(troj ? Array.from({ length: Math.min(cd.lo ?? 0, 6) }, (_, i): Vat => ({ k: `l${i}`, hinh: 'matKhau', x: 0.82 + (i % 3) * 0.075, y: 0.74 + Math.floor(i / 3) * 0.13, r: 0.045, tu: 'm0' })) : []),
      ],
      noi: Array.from({ length: SO_MAY }, (_, i) => [...(i % COT < COT - 1 ? [{ a: `m${i}`, b: `m${i + 1}`, mau: 'grid' as const }] : []), ...(i < SO_MAY - COT ? [{ a: `m${i}`, b: `m${i + COT}`, mau: 'grid' as const }] : [])]).flat(),
    }
  }
  const s = giayDo(p.dai, p.bo)
  const m = mucManh(s)
  return {
    rieng(ctx, q, _s, c, co) {
      const [x0, y0] = q(0.08, 0.72)
      const [x1, y1] = q(0.92, 0.84)
      const o = (x1 - x0) / 4
      for (let i = 0; i < 4; i++) {
        veKhung(ctx, x0 + i * o + 3, y0, o - 6, y1 - y0, 6, i <= m ? phaMau(ctx, c.surface, [c.red, c.yellow, c.blue, c.green][m], 0.75) : c.surface, c.ink, 2 * c.line)
        ctx.fillStyle = i === m ? c.text : c.muted
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        chuVua(ctx, MUC[i], x0 + (i + 0.5) * o, y1 + co, o, co * (i === m ? 1.15 : 0.95), c.font, i === m)
      }
    },
    vat: [
      { k: 'kh', hinh: m >= 2 ? 'khoa' : 'moKhoa', x: 0.1, y: 0.2, r: 0.11 },
      { k: 'mk', hinh: 'o', x: 0.58, y: 0.2, r: 0.1, rk: 0.74, chu: matKhauMau(p.dai, p.bo), ma: true },
      { k: 'kn', hinh: 'o', x: 0.28, y: 0.5, r: 0.09, rk: 0.4, chu: `${CHU.kha}\n${CHU.mu(SO_KI_TU[p.bo], p.dai)}`, mau: 'sky' },
      { k: 'tg', hinh: 'o', x: 0.72, y: 0.5, r: 0.09, rk: 0.4, chu: `${CHU.do}\n${vietGiay(s)}`, mau: 'yellow' },
    ],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const keo = keoKe<Canh>(() => ({ vat: [] }))
