// Model: cách trang chủ chọn lớp, gom nhóm và tìm bài. Hàm thuần, chỉ dùng meta, không React.
import type { MonHoc, SimMeta } from '../../engine/models/types.ts'
import { locBai } from './catalogGroup.ts'
import { TEN_MON, THU_TU_MON } from './mon.ts'
import type { Codec } from './storage.ts'

/** Lớp người dùng đang xem: một lớp, mọi lớp (giáo viên dạy nhiều khối), hoặc null khi chưa chọn. */
export type LopChon = number | 'moi-lop' | null

/** Các lớp trong chương trình phổ thông, là các ô để chọn ở trang chủ. */
export const CAC_LOP = [6, 7, 8, 9, 10, 11, 12] as const

/** Hai cấp học, để xếp ô chọn lớp thành hai hàng. */
export const CAC_CAP: { ten: string; lop: readonly (typeof CAC_LOP)[number][] }[] = [
  { ten: 'Cấp 2', lop: [6, 7, 8, 9] },
  { ten: 'Cấp 3', lop: [10, 11, 12] },
]

export const lopCodec: Codec<LopChon> = {
  parse: (raw) => (raw === 'moi-lop' ? 'moi-lop' : (CAC_LOP.find((l) => String(l) === raw) ?? null)),
  serialize: (v) => String(v ?? ''),
}

/** Nhớ nhiều nhất ngần này bài vừa xem. */
export const SO_BAI_VUA_XEM = 3

export const vuaXemCodec: Codec<string[]> = {
  parse: (raw) => (raw ?? '').split(',').filter((id) => /^[a-z0-9-]+$/.test(id)).slice(0, SO_BAI_VUA_XEM),
  serialize: (ids) => ids.join(','),
}

/** Đưa bài vừa mở lên đầu danh sách vừa xem. */
export const themVuaXem = (ids: readonly string[], id: string): string[] => [id, ...ids.filter((x) => x !== id)].slice(0, SO_BAI_VUA_XEM)

/** Bài hiện trên trang chủ: bỏ bài thử khung. */
export const baiHienThi = (metas: readonly SimMeta[]): SimMeta[] => metas.filter((m) => !m.an)

export const tenLop = (lop: LopChon): string => (lop === 'moi-lop' ? 'Mọi lớp' : `Lớp ${lop}`)

/** Một nhóm bài có tiêu đề. `mon` để tô màu tiêu đề và hiện biểu tượng, không có khi nhóm theo lớp hoặc là kết quả tìm. */
export interface NhomBai {
  ten: string
  mon?: MonHoc
  sims: SimMeta[]
}

function nhomTheo(sims: readonly SimMeta[], ten: (m: SimMeta) => string, coMon: boolean): NhomBai[] {
  const nhom = new Map<string, NhomBai>()
  for (const s of sims) {
    const t = ten(s)
    const co = nhom.get(t)
    if (co) co.sims.push(s)
    else nhom.set(t, coMon ? { ten: t, mon: s.mon, sims: [s] } : { ten: t, sims: [s] })
  }
  return [...nhom.values()]
}

/** Xếp theo thứ tự môn, rồi lớp tăng dần; cùng môn cùng lớp thì giữ thứ tự danh mục (thứ tự bài trong SGK). */
const xepBai = (sims: readonly SimMeta[]): SimMeta[] =>
  [...sims].sort((a, b) => THU_TU_MON.indexOf(a.mon) - THU_TU_MON.indexOf(b.mon) || a.lop - b.lop)

/** Các bài của lớp đang chọn, nhóm theo môn. Xem một môn ở mọi lớp thì nhóm theo lớp. */
export function nhomBai(metas: readonly SimMeta[], lop: LopChon, mon: MonHoc | null): NhomBai[] {
  if (lop === null) return []
  const sims = xepBai(locBai(metas, { lop: lop === 'moi-lop' ? null : lop, mon, tuKhoa: '' }))
  return lop === 'moi-lop' && mon !== null ? nhomTheo(sims, (s) => `Lớp ${s.lop}`, false) : nhomTheo(sims, (s) => TEN_MON[s.mon], true)
}

/** Kết quả tìm trong mọi lớp. Bài của lớp đang chọn xếp trước để học sinh thấy bài của mình đầu tiên. */
export function timBai(metas: readonly SimMeta[], tuKhoa: string, lop: LopChon): NhomBai[] {
  const sims = xepBai(locBai(metas, { lop: null, mon: null, tuKhoa }))
  if (typeof lop !== 'number') return sims.length > 0 ? [{ ten: `${sims.length} bài tìm thấy`, sims }] : []
  const cuaLop = sims.filter((s) => s.lop === lop)
  const khac = sims.filter((s) => s.lop !== lop)
  return [
    { ten: `Lớp ${lop}: ${cuaLop.length} bài`, sims: cuaLop },
    { ten: `Lớp khác: ${khac.length} bài`, sims: khac },
  ].filter((n) => n.sims.length > 0)
}

export interface MonCuaLop {
  mon: MonHoc
  ten: string
  so: number
}

/** Các môn có bài trong lớp đang chọn, kèm số bài. */
export function monCuaLop(metas: readonly SimMeta[], lop: LopChon): MonCuaLop[] {
  return THU_TU_MON.map((mon) => ({ mon, ten: TEN_MON[mon], so: metas.filter((m) => m.mon === mon && (lop === 'moi-lop' || m.lop === lop)).length })).filter((m) => m.so > 0)
}

/** Dòng chữ nhỏ dưới tên bài: chỉ ghi điều tiêu đề nhóm chưa nói. */
export function dongPhu(s: SimMeta, coMonLop: boolean): string {
  return coMonLop ? `${TEN_MON[s.mon]}, lớp ${s.lop}` : s.chuDe
}

/** Câu nhắc về bản nháp, ghi một lần cho cả trang thay vì lặp trên từng thẻ. */
export function nhacBanNhap(metas: readonly SimMeta[]): string {
  const so = metas.filter((m) => m.chuaDuyet).length
  if (so === 0) return ''
  return so === metas.length ? 'Các bài đang là bản nháp, chờ đối chiếu với SGK.' : 'Bài có nhãn "Bản nháp" còn chờ đối chiếu với SGK.'
}
