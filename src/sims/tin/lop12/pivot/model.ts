// Model: bảng tổng hợp hai chiều (PivotTable). Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 3 về phân tích dữ liệu, Bài 12: PivotTable, biến định tính chỉ dùng Count. TODO-KIEMTRA: số trang.
// 12 lượt bán hàng ở hội chợ của lớp là số tự đặt.
// Mỗi bản ghi thuộc đúng một ô (hàng, cột). Giá trị một ô: Count = số bản ghi, Sum = tổng số lượng, Average = Sum : Count.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { roi: 0, xoay: 1, ham: 2 }
export type Truong = 'mon' | 'buoi' | 'to'
export interface Ban extends Record<Truong, string> {
  sl: number
}
const b_ = (mon: string, buoi: string, to: string, sl: number): Ban => ({ mon, buoi, to, sl })
export const DU_LIEU: readonly Ban[] = [
  b_('Vở', 'Sáng', 'Tổ 1', 4), b_('Bút', 'Sáng', 'Tổ 2', 6), b_('Vở', 'Chiều', 'Tổ 1', 2), b_('Thước', 'Sáng', 'Tổ 3', 3),
  b_('Bút', 'Chiều', 'Tổ 2', 5), b_('Vở', 'Sáng', 'Tổ 3', 6), b_('Thước', 'Chiều', 'Tổ 1', 1), b_('Bút', 'Sáng', 'Tổ 1', 4),
  b_('Vở', 'Chiều', 'Tổ 2', 3), b_('Bút', 'Chiều', 'Tổ 3', 8), b_('Vở', 'Sáng', 'Tổ 2', 5), b_('Bút', 'Chiều', 'Tổ 1', 1),
]
export const GIA_TRI: Record<Truong, readonly string[]> = { mon: ['Vở', 'Bút', 'Thước'], buoi: ['Sáng', 'Chiều'], to: ['Tổ 1', 'Tổ 2', 'Tổ 3'] }
export const TEN_TRUONG: Record<Truong, string> = { mon: 'Mặt hàng', buoi: 'Buổi', to: 'Tổ' }
export const BANG: readonly (readonly [Truong, Truong])[] = [['mon', 'buoi'], ['mon', 'to'], ['to', 'buoi']]
export const HAM = ['Count', 'Sum', 'Average'] as const

export interface O {
  /** Số lượng của từng bản ghi rơi vào ô, theo thứ tự. */
  gom: number[]
  dem: number
  tong: number
}
export function lapBang(ds: readonly Ban[], hang: Truong, cot: Truong): O[][] {
  return GIA_TRI[hang].map((h) =>
    GIA_TRI[cot].map((c) => {
      const gom = ds.filter((r) => r[hang] === h && r[cot] === c).map((r) => r.sl)
      return { gom, dem: gom.length, tong: gom.reduce((s, x) => s + x, 0) }
    }),
  )
}
/** Ô trống (không có bản ghi) thì trung bình không xác định: null. */
export const giaTri = (o: O, ham: number): number | null => (ham === 0 ? o.dem : ham === 1 ? o.tong : o.dem ? o.tong / o.dem : null)
const so = (x: number | null): string => (x === null ? '' : String(Math.round(x * 10) / 10).replace('.', ','))

export type Canh = LoiKe & { phu: PhuKe } & {
  hang: readonly string[]
  cot: readonly string[]
  tenHang: string
  tenCot: string
  /** Chiều cao cột ở từng ô, chia thành các khúc (mỗi bản ghi một khúc nếu là tổng hoặc đếm). */
  khuc: readonly (readonly (readonly number[])[])[]
  chu: string
  nhanO: readonly (readonly string[])[]
  dang: readonly [number, number] | null
  max: number
  /** Bản ghi vừa rơi: chữ trên thẻ. */
  the: string | null
}
function canh(nhan: string, chu: string, ds: readonly Ban[], [h, c]: readonly [Truong, Truong], ham: number, o: { dang?: readonly [number, number]; the?: string; phu?: PhuKe } = {}): Canh {
  const b = lapBang(ds, h, c)
  const day = lapBang(DU_LIEU, h, c)
  const gt = b.map((r) => r.map((x) => giaTri(x, ham)))
  const cuoiHang = (r: readonly O[]): string => so(giaTri({ gom: [], dem: r.reduce((s, x) => s + x.dem, 0), tong: r.reduce((s, x) => s + x.tong, 0) }, ham))
  const phu: PhuKe = o.phu ?? {
    bang: {
      dau: [HAM[ham], ...GIA_TRI[c], 'Cả hàng'],
      hang: [...b.map((r, i) => [GIA_TRI[h][i], ...gt[i].map(so), cuoiHang(r)]), ['Cả cột', ...GIA_TRI[c].map((_, j) => cuoiHang(b.map((r) => r[j]))), cuoiHang(b.flat())]],
      dang: o.dang?.[0],
    },
  }
  return {
    nhan, chu, phu, hang: GIA_TRI[h], cot: GIA_TRI[c], tenHang: TEN_TRUONG[h], tenCot: TEN_TRUONG[c],
    khuc: b.map((r) => r.map((x) => (ham === 2 ? (x.dem ? [x.tong / x.dem] : []) : ham === 0 ? x.gom.map(() => 1) : x.gom))),
    nhanO: gt.map((r) => r.map((x) => (x ? so(x) : ''))), dang: o.dang ?? null, max: Math.max(...day.flat().map((x) => giaTri(x, ham) ?? 0)), the: o.the ?? null,
  }
}
/** Hàng, cột có giá trị lớn nhất trong bảng. */
export function oLonNhat(h: Truong, c: Truong, ham: number): readonly [number, number] {
  let kq: readonly [number, number] = [0, 0]
  const b = lapBang(DU_LIEU, h, c)
  b.forEach((r, i) => r.forEach((x, j) => { if ((giaTri(x, ham) ?? -1) > (giaTri(b[kq[0]][kq[1]], ham) ?? -1)) kq = [i, j] }))
  return kq
}
export function init(p: Params): KeVaChoi<Canh> {
  const tatCa = DU_LIEU.reduce((s, r) => s + r.sl, 0)
  if (p.buoc === BUOC.roi) {
    const hc = BANG[0]
    const goc = (n: number): PhuKe => ({ bang: { dau: ['Mặt hàng', 'Buổi', 'Tổ', 'Số lượng'], hang: DU_LIEU.map((r) => [r.mon, r.buoi, r.to, String(r.sl)]), dang: n } })
    const roi = (n: number, chu: string): Canh => {
      const r = DU_LIEU[n - 1]
      return canh(`Dòng ${n}`, chu, DU_LIEU.slice(0, n), hc, 1, { dang: [GIA_TRI.mon.indexOf(r.mon), GIA_TRI.buoi.indexOf(r.buoi)], the: `${r.mon}, ${r.buoi.toLowerCase()}, ${r.sl}`, phu: goc(n - 1) })
    }
    const b = lapBang(DU_LIEU, ...hc)
    return moKe<Canh>([
      canh('Bảng trống', 'Hàng là mặt hàng, cột là buổi. Có 3 × 2 = 6 ô chờ dữ liệu.', [], hc, 1, { phu: goc(-1) }),
      roi(1, 'Lượt bán đầu tiên: 4 quyển vở, buổi sáng. Nó rơi vào ô Vở, Sáng.'),
      roi(2, '6 cây bút, buổi sáng. Rơi vào ô Bút, Sáng.'),
      roi(6, 'Lại là vở buổi sáng: chồng thêm 6 lên khúc 4 đã có, thành 10.'),
      canh('Đủ 12 dòng', `Mỗi dòng chỉ rơi vào đúng một ô, nên cộng mọi ô lại vẫn đủ ${tatCa}.`, DU_LIEU, hc, 1, { phu: goc(-1) }),
      canh('Đọc bảng', `Vở bán chạy buổi sáng (${b[0][0].tong}), bút bán chạy buổi chiều (${b[1][1].tong}). Nhìn bảng gốc khó thấy điều này.`, DU_LIEU, hc, 1),
    ])
  }
  const hc = BANG[p.bang]
  const [h, c] = hc
  if (p.buoc === BUOC.xoay) {
    const m = oLonNhat(h, c, 1)
    const b = lapBang(DU_LIEU, h, c)
    const hangTong = b.map((r) => r.reduce((s, x) => s + x.tong, 0))
    const k = hangTong.indexOf(Math.max(...hangTong))
    return moKe<Canh>([
      canh('Bảng cũ', 'Bảng ở bước trước: hàng là mặt hàng, cột là buổi.', DU_LIEU, BANG[0], 1),
      canh('Kéo trường', p.bang === 0 ? 'Vẫn giữ mặt hàng ở hàng, buổi ở cột.' : `Kéo ${TEN_TRUONG[h].toLowerCase()} vào hàng, ${TEN_TRUONG[c].toLowerCase()} vào cột. Dữ liệu gốc không đổi, chỉ xếp lại.`, DU_LIEU, hc, 1),
      canh('Ô cao nhất', `${GIA_TRI[h][m[0]]}, ${GIA_TRI[c][m[1]].toLowerCase()}: ${b[m[0]][m[1]].tong}. Đây là ô bán được nhiều nhất.`, DU_LIEU, hc, 1, { dang: m }),
      canh('Cả hàng', `Cộng theo hàng thì ${GIA_TRI[h][k].toLowerCase()} đứng đầu với ${hangTong[k]}. Tổng cả bảng vẫn là ${tatCa}.`, DU_LIEU, hc, 1),
    ])
  }
  const m = oLonNhat(h, c, 1)
  const o = lapBang(DU_LIEU, h, c)[m[0]][m[1]]
  const ten = `${GIA_TRI[h][m[0]]}, ${GIA_TRI[c][m[1]].toLowerCase()}`
  const g = so(giaTri(o, p.ham))
  return moKe<Canh>([
    canh('Một ô', `Ô ${ten} gom ${o.dem} lượt bán: ${o.gom.join(', ')}.`, DU_LIEU, hc, 1, { dang: m }),
    canh(HAM[p.ham], [`Đếm số lượt: ${g}. Không quan tâm mỗi lượt bán mấy cái.`, `Cộng lại: ${o.gom.join(' + ')} = ${g}.`, `Tổng ${o.tong} chia cho ${o.dem} lượt, được ${g} mỗi lượt.`][p.ham], DU_LIEU, hc, p.ham, { dang: m }),
    canh('Trả lời gì', ['Có bao nhiêu lượt mua? Cột chữ như mặt hàng chỉ đếm được, không cộng được.', 'Bán được tất cả bao nhiêu cái? Chỉ dùng được với cột số.', 'Mỗi lượt khách thường mua mấy cái? Ô trống thì không có trung bình.'][p.ham], DU_LIEU, hc, p.ham),
  ])
}
