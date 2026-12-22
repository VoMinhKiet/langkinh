import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { ChuSan, HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { veKhung } from '../../../../engine/views/veTin.ts'
import { bamVat, type Canh, CHU, dayNoi, DUONG, MAY, nhomMay, SO_MAY, TRAM, VAN_PHONG, VIEC } from './model.ts'

const CHO_MAY: [number, number][] = [[0.13, 0.3], [0.87, 0.3], [0.13, 0.74], [0.87, 0.74]]
function sanHub(cd: Canh): San {
  const cho = (t: string): [number, number] => {
    const i = MAY.indexOf(t)
    return i < 0 ? [0.5, 0.5] : [i % 2 ? 0.7 : 0.3, CHO_MAY[i][1] - 0.02]
  }
  const vat: Vat[] = [
    { k: 'h', hinh: 'switch', x: 0.5, y: 0.52, r: 0.12, nhan: cd.sw ? 'Switch' : 'Hub' },
    ...MAY.map((m, i): Vat => ({ k: `m${i}`, hinh: 'mayTinh', x: CHO_MAY[i][0], y: CHO_MAY[i][1], r: 0.12, nhan: `Máy ${m}`, noi: cd.dung?.includes(m), mo: cd.bo?.includes(m) ? 0.5 : 1 })),
    ...(cd.goi ?? []).map((g, i): Vat => { const [x, y] = cho(g.tai); const dx = g.tai === 'H' && cd.dung2 ? (i ? 0.055 : -0.055) : 0; return { k: g.k, hinh: 'thu', x: x + dx, y: g.tai === 'H' ? 0.33 : y, r: 0.055, tu: 'h' } }),
    ...(cd.dung ?? []).map((m): Vat => ({ k: `v${m}`, hinh: 'dung', x: cho(m)[0], y: cho(m)[1] - 0.15, r: 0.04 })),
    ...(cd.bo ?? []).map((m): Vat => ({ k: `v${m}`, hinh: 'sai', x: cho(m)[0], y: cho(m)[1], r: 0.05 })),
    ...(cd.dung2 && !cd.sw ? [{ k: 'no', hinh: 'canhBao' as const, x: 0.5, y: 0.16, r: 0.07, noi: true }] : []),
  ]
  return { vat, chua: true, noi: MAY.map((_, i) => ({ a: `m${i}`, b: 'h', dam: true, mau: cd.dung?.includes(MAY[i]) ? 'accent' as const : undefined })) }
}
function sanRa(cd: Canh): San {
  const X = [0.09, 0.29, 0.5, 0.71, 0.91]
  const t = cd.tram ?? 0
  const y = 0.47
  const hinh: Vat[] = [
    { k: 't0', hinh: 'laptop', x: X[0], y, r: 0.11, nhan: TRAM[0] },
    { k: 't1', hinh: 'wifi', x: X[1], y, r: 0.09, nhan: TRAM[1] },
    { k: 't2', hinh: 'router', x: X[2], y, r: 0.1, nhan: TRAM[2] },
    { k: 't3', hinh: 'o', x: X[3], y, r: 0.075, rong: 2.1, chu: CHU.modem, nhan: TRAM[3], mau: 'yellow' },
    { k: 't4', hinh: 'quaCau', x: X[4], y, r: 0.1, nhan: TRAM[4] },
  ]
  return {
    vat: [
      ...(cd.gop ? [{ k: 'hop', hinh: 'o' as const, x: 0.5, y: 0.53, r: 0.24, rk: 0.6, rong: 2, chu: '', mau: 'grid' as const, tu: 't2' }] : []),
      ...hinh.map((v, i) => ({ ...v, noi: !cd.gop && i === t })),
      ...(cd.gop ? [] : [{ k: 'g', hinh: 'thu' as const, x: X[t], y: 0.24, r: 0.06 }]),
    ],
    noi: [{ a: 't0', b: 't1', dut: true }, { a: 't1', b: 't2' }, { a: 't2', b: 't3' }, { a: 't3', b: 't4', dut: cd.ra === 2, dam: true, mau: cd.ra === 0 ? 'yellow' : undefined }],
    chu: cd.gop ? [{ chu: CHU.hop, x: 0.5, y: 0.19, w: 0.6, co: 1.2, dam: true }] : [{ chu: CHU.so, x: 0.4, y: 0.9, w: 0.36, nen: 'green', dam: true }, { chu: CHU.dai[cd.ra ?? 0], x: 0.82, y: 0.9, w: 0.26, nen: 'yellow', dam: true }],
    chua: true,
  }
}
function sanDuong(cd: Canh): San {
  const V = VIEC[cd.viec ?? 0]
  const k = cd.chon
  const D = k === undefined ? undefined : DUONG[k]
  return {
    chua: true,
    // Vệ tinh: thân tròn (vật 'vt') thêm hai cánh pin mặt trời.
    rieng: k === 6 ? (ctx, p, s, c) => {
      const [x, y] = p(0.5, 0.2)
      const r = s * 0.07
      for (const d of [-1, 1]) {
        veKhung(ctx, x + d * r * 2.3 - r, y - r * 0.55, r * 2, r * 1.1, 2, c.blue, c.ink, 2 * c.line)
        ctx.strokeStyle = c.ink
        ctx.lineWidth = 1.4 * c.line
        ctx.beginPath()
        for (const t of [-0.33, 0.33]) {
          ctx.moveTo(x + d * r * 2.3 + t * r * 2, y - r * 0.55)
          ctx.lineTo(x + d * r * 2.3 + t * r * 2, y + r * 0.55)
        }
        ctx.moveTo(x + d * r, y)
        ctx.lineTo(x + d * r * 1.3, y)
        ctx.stroke()
      }
    } : undefined,
    vat: [
      { k: 'a', hinh: V.a[0] as HinhVat, x: 0.16, y: 0.5, r: 0.17, nhan: V.a[1] },
      { k: 'b', hinh: V.b[0] as HinhVat, x: 0.84, y: 0.5, r: 0.17, nhan: V.b[1] },
      ...(k === 6 ? [{ k: 'vt', hinh: 'tron' as const, x: 0.5, y: 0.2, r: 0.07, chu: '', mau: 'yellow' as const, nhan: D!.ten }] : []),
    ],
    noi: D ? (k === 6 ? [{ a: 'a', b: 'vt', dut: true, dam: true, mau: 'accent' }, { a: 'vt', b: 'b', dut: true, dam: true, mau: 'accent' }] : [{ a: 'a', b: 'b', dut: !D.day, dam: true, mau: 'accent' }]) : [],
    chu: [
      { chu: `${CHU.cach} ${V.xaChu}`, x: 0.5, y: k === 6 ? 0.62 : D ? 0.68 : 0.5, w: 0.32, co: 1.15, dam: true },
      ...(D && k !== 6 ? [{ chu: D.ten, x: 0.5, y: 0.34, w: 0.36, co: 1.3, dam: true, nen: 'yellow' as const }] : []),
    ],
  }
}
function sanKieu(cd: Canh): San {
  const kieu = cd.kieu ?? 0
  const dut = cd.dut ?? 0
  const goc = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / SO_MAY
  const cho = (i: number): [number, number] => (i === SO_MAY ? [0.5, 0.54] : kieu === 0 ? [0.1 + i * 0.2, 0.36] : [0.5 + Math.cos(goc(i)) * 0.36, 0.53 + Math.sin(goc(i)) * 0.33])
  const nhom = cd.hien ? nhomMay(kieu, dut) : [[0, 1, 2, 3, 4]]
  const lon = nhom.reduce((a, b) => (b.length > a.length ? b : a))
  const mau = ['blue', 'yellow', 'green', 'sky', 'muted'] as const
  const day = dayNoi(kieu)
  const tren = cd.duongDi ? [[0, 1, 2], [3, 4], [0, 3]][kieu] : []
  const vat: Vat[] = []
  if (kieu === 0) for (let i = 0; i < SO_MAY; i++) vat.push({ k: `j${i}`, hinh: 'tron', x: cho(i)[0], y: 0.72, r: 0.018, chu: '', mau: 'muted' })
  if (kieu === 2) vat.push({ k: 'h', hinh: 'switch', x: 0.5, y: 0.54, r: 0.1, mo: dut === 5 ? 0.45 : 1 })
  for (let i = 0; i < SO_MAY; i++) {
    const [x, y] = cho(i)
    const g = nhom.findIndex((n) => n.includes(i))
    vat.push({ k: `m${i}`, hinh: 'mayTinh', x, y, r: 0.095, mo: cd.hien && nhom[g] !== lon && nhom[g].length === 1 ? 0.5 : 1 })
    vat.push({ k: `s${i}`, hinh: 'tron', x, y, dy: -0.125, dx: kieu === 0 ? 0 : 0, r: 0.036, chu: String(i + 1), mau: mau[g] })
  }
  day.forEach(([a, b], i) => {
    if (i > 3) return
    const [p, q] = kieu === 0 ? [[cho(a)[0], 0.72], [cho(b)[0], 0.72]] : [cho(a), cho(b)]
    const t = kieu === 2 ? 0.52 : 0.5
    const [x, y] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    vat.push(dut === i + 1 ? { k: `d${i + 1}`, hinh: 'sai', x, y, r: 0.05 } : { k: `d${i + 1}`, hinh: 'tron', x, y, r: 0.032, chu: String(i + 1), mau: 'surface' })
  })
  if (dut === 5) vat.push({ k: 'hong', hinh: 'sai', x: 0.5, y: 0.54, r: 0.06 })
  const ten = (i: number) => (kieu === 0 ? `j${i}` : i === SO_MAY ? 'h' : `m${i}`)
  return {
    chua: true,
    vat,
    noi: [
      ...(kieu === 0 ? Array.from({ length: SO_MAY }, (_, i) => ({ a: `m${i}`, b: `j${i}`, mau: cd.duongDi && (i === 0 || i === 3) ? 'accent' as const : undefined, dam: cd.duongDi && (i === 0 || i === 3) })) : []),
      ...day.map(([a, b], i) => ({ a: ten(a), b: ten(b), dam: true, dut: dut === i + 1 || dut === 5, mau: dut === i + 1 || dut === 5 ? 'red' as const : tren.includes(i) ? 'accent' as const : undefined })),
    ],
  }
}
function sanTk(cd: Canh): San {
  const n = cd.phong ?? 1
  const b = cd.buocTk ?? 1
  const x = (i: number) => (i + 0.5) / (n + 1)
  const cot = n + 1
  const vat: Vat[] = []
  const chu: ChuSan[] = b >= 2 ? [{ chu: CHU.trung, x: 0.19, y: 0.22, w: 0.32, dam: true }, { chu: CHU.router, x: 0.82, y: 0.365, w: 0.3, dam: true }] : [{ chu: `${CHU.tong}: ${n * (cd.may ?? 0) + VAN_PHONG} ${CHU.may}`, x: 0.5, y: 0.24, w: 0.6, co: 1.5, dam: true, nen: 'yellow' }]
  for (let i = 0; i <= n; i++) {
    const vp = i === n
    if (b >= 2) vat.push({ k: `b${i}`, hinh: 'switch', x: x(i), y: 0.53, r: 0.065 })
    else vat.push({ k: `b${i}`, hinh: 'mayTinh', x: x(i), y: 0.53, r: 0.1 })
    if (b >= 3) chu.push({ chu: `× ${vp ? 1 : cd.chia}`, x: x(i) + 0.052, y: 0.645, w: 0.09, dam: true })
    vat.push({ k: `p${i}`, hinh: 'o', x: x(i), y: 0.83, r: 0.105, rong: 1.5, rk: 0.88 / cot, chu: vp ? `${CHU.vp}\n${VAN_PHONG} ${CHU.may}` : `${CHU.phong} ${i + 1}\n${cd.may} ${CHU.may}`, mau: vp ? 'yellow' : b === 5 ? (['green', 'sky', 'green', 'sky'] as const)[i] : 'sky' })
  }
  if (b >= 2) {
    vat.push({ k: 'h', hinh: 'switch', x: 0.45, y: 0.22, r: 0.09, noi: b === 4 })
    vat.push({ k: 'r', hinh: 'router', x: 0.72, y: 0.22, r: 0.08 })
    vat.push({ k: 'i', hinh: 'quaCau', x: 0.92, y: 0.22, r: 0.07 })
  }
  return { chua: true, vat, chu, noi: b >= 2 ? [...Array.from({ length: n + 1 }, (_, i) => [{ a: 'h', b: `b${i}`, dam: b === 4 }, { a: `b${i}`, b: `p${i}` }]).flat(), { a: 'h', b: 'r' }, { a: 'r', b: 'i' }] : [] }
}
const san = (cd: Canh): San => ({ hub: sanHub, ra: sanRa, duong: sanDuong, kieu: sanKieu, tk: sanTk })[cd.loai](cd)
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(san, bamVat)
