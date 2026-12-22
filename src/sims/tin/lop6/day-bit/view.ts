import { NHIP_KE, type KichBan } from '../../../../engine/models/kichBan.ts'
import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { vatTai, veSan, type ChuSan, type San, type Vat } from '../../../../engine/views/veSan.ts'
import { CHU, DON_VI, doiO, type Canh } from './model.ts'

const HINH_BAC = ['tron', 'vanBan', 'anh', 'phim', 'oCung'] as const

function san(cd: Canh): San {
  if (cd.loai === 'doan') {
    const giua = (cd.dau + cd.cuoi) / 2
    const x = (i: number) => 0.09 + i * 0.117
    return {
      vat: [
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Vat => ({ k: `n${i}`, hinh: 'o', x: x(i), y: 0.38, r: 0.085, rong: 1, chu: String(i), mau: i === cd.so ? 'yellow' : i < giua ? 'blue' : 'red', mo: i >= cd.dau && i <= cd.cuoi ? 1 : 0.18, noi: i === cd.so && cd.dau === cd.cuoi })),
        { k: 'ban', hinh: 'dau1', x: x(cd.so), y: 0.14, r: 0.085, net: cd.dau === cd.cuoi ? 'cuoi' : 'vui' },
        ...[...cd.bit].map((b, i): Vat => ({ k: `b${i}`, hinh: 'tron', x: 0.36 + i * 0.14, y: 0.8, r: 0.1, chu: b, mau: b === '1' ? 'red' : 'blue', tu: `n${cd.so}` })),
      ],
      chu: cd.dau < cd.cuoi
        ? [
            { chu: `◀ ${CHU.trai}`, x: (x(cd.dau) + x((cd.dau + cd.cuoi - 1) / 2)) / 2, y: 0.57, co: 1.4, dam: true, mau: 'blue' },
            { chu: `${CHU.phai} ▶`, x: (x((cd.dau + cd.cuoi + 1) / 2) + x(cd.cuoi)) / 2, y: 0.57, co: 1.4, dam: true, mau: 'red' },
          ]
        : [],
    }
  }
  if (cd.loai === 'tranh') {
    const d = 0.108
    const vat: Vat[] = []
    const chu: ChuSan[] = [{ chu: CHU.dayBit, x: 0.76, y: 0.075, co: 1.05, dam: true }]
    cd.hang.forEach((h, i) => {
      const y = 0.17 + i * d
      ;[...h].forEach((b, j) => vat.push({ k: `o${i}${j}`, hinh: 'o', x: 0.28, dx: (j - 3.5) * d, y, r: d * 0.47, rong: 1, mau: b === '1' ? 'red' : 'surface', chu: cd.doc === i + 1 ? b : '' }))
      if (i < cd.doc) chu.push({ chu: h, x: 0.76, y, co: 1.2, dam: cd.doc === i + 1, ma: true, nen: cd.doc === i + 1 ? 'yellow' : undefined })
    })
    return { vat, chu }
  }
  if (cd.loai === 'donVi') {
    const x = (i: number) => 0.11 + i * 0.195
    const y = (i: number) => 0.78 - i * 0.1
    return {
      dat: 0.93,
      vat: DON_VI.flatMap((v, i): Vat[] => [
        { k: `cot${i}`, hinh: 'o', x: x(i), y: y(i), r: 0.075, rong: 1.7, chu: v.ten, mau: i === cd.bac ? 'yellow' : i < cd.bac ? 'green' : 'surface', mo: i <= cd.bac ? 1 : 0.35 },
        ...(i === cd.bac ? [{ k: 'vd', hinh: HINH_BAC[i], x: x(i), y: y(i) - 0.21, r: 0.11, chu: 'A', mau: 'sky' } satisfies Vat] : []),
      ]),
      noi: DON_VI.slice(1).map((_, i) => ({ a: `cot${i}`, b: `cot${i + 1}`, mau: 'muted' as const })),
      chu: DON_VI.slice(1, cd.bac + 1).map((_, i) => ({ chu: CHU.lan, x: (x(i) + x(i + 1)) / 2 + 0.035, y: y(i) + 0.09, co: 0.95, dam: true, mau: 'accent' as const, w: 0.3 })),
    }
  }
  return {
    vat: [
      { k: 'the', hinh: 'theNho', x: 0.2, y: 0.32, r: 0.23 },
      { k: 'mat', hinh: 'dau0', x: 0.86, y: 0.8, r: 0.12, net: 'cuoi' },
      ...[0, 1, 2, 3, 4, 5].map((i): Vat => ({ k: `a${i}`, hinh: 'anh', x: 0.5 + (i % 3) * 0.15, y: 0.2 + Math.floor(i / 3) * 0.23, r: 0.09 })),
    ],
    chu: [
      { chu: cd.dong[0], x: 0.42, y: 0.695, co: 1.15, dam: true, nen: 'surface', w: 0.74 },
      { chu: `${cd.dong[1]} ${CHU.anh}`, x: 0.42, y: 0.885, co: 1.15, dam: true, nen: 'yellow', w: 0.74 },
    ],
  }
}

export function draw(ctx: CanvasRenderingContext2D, s: KichBan<Canh>, _p: Params, view: View): void {
  const u = sangBuocSau(s, NHIP_KE, 0.35)
  const a = san(s.canh[s.i])
  veSan(ctx, view, a, u > 0 ? san(s.canh[s.i + 1]) : a, u)
}
export const keo: KeoDef<KichBan<Canh>> = {
  tim: (s, _p, d) => vatTai(san(s.canh[s.i]), d, (k) => /^(n\d|o\d\d)$/.test(k)),
  toi: (_s, p) => p,
  bam: (_s, p, k) => (k[0] === 'n' ? { ...p, so: Number(k[1]) } : doiO(p, Number(k[1]), Number(k[2]))),
}
