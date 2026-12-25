// Model: cách trang chủ chọn lớp, gom nhóm và tìm bài. Hàm thuần, chỉ dùng meta, không React.
import type { MonHoc, SimMeta } from '../../engine/models/types.ts'
import { nhanSgk, soThuTuSgk } from './baiSgk.ts'
import { locBai } from './catalogGroup.ts'
import { TEN_MON, TEN_MON_NGAN, THU_TU_MON } from './mon.ts'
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

/** Mã các bài người dùng đã tự đóng dấu "Đã xong". Mở bài ra xem thì không tính. */
export const daXongCodec: Codec<string[]> = {
  parse: (raw) => (raw ?? '').split(',').filter((id) => /^[a-z0-9-]+$/.test(id)).slice(0, 400),
  serialize: (ids) => ids.join(','),
}
/** Đóng dấu cho bài, đang có dấu thì bỏ. */
export const doiDaXong = (ids: readonly string[], id: string): string[] => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])

/** Bài hiện trên trang chủ: bỏ bài thử khung. */
export const baiHienThi = (metas: readonly SimMeta[]): SimMeta[] => metas.filter((m) => !m.an)

export const tenLop = (lop: LopChon): string => (lop === 'moi-lop' ? 'Mọi lớp' : `Lớp ${lop}`)

/** Một nhóm bài có tiêu đề. `mon` để tô màu tiêu đề và hiện biểu tượng, không có khi nhóm theo lớp hoặc là kết quả tìm. */
export interface NhomBai {
  ten: string
  mon?: MonHoc
  sims: SimMeta[]
  /** Nhóm nhiều bài thì chia thành các chặng; nhóm ít bài hoặc kết quả tìm thì để rỗng. */
  chang: Chang[]
}

/** Một chặng trên lộ trình: các bài cùng chủ đề, theo thứ tự học. */
export interface Chang {
  ten: string
  sims: SimMeta[]
}

/** Từ ngần này bài trở lên mới chia chặng. */
export const SO_BAI_CHIA_CHANG = 5

/** Tên chặng: bỏ phần chú trong ngoặc, gom mọi chuyên đề về một chặng. */
export const tenChang = (chuDe: string): string => (chuDe.startsWith('Chuyên đề:') ? 'Chuyên đề học tập' : chuDe.replace(/\s*\(.*\)$/, ''))

function chiaChang(sims: readonly SimMeta[], theoLop: boolean): Chang[] {
  if (sims.length < SO_BAI_CHIA_CHANG) return []
  const chang = new Map<string, SimMeta[]>()
  for (const s of sims) {
    const ten = theoLop ? `Lớp ${s.lop}` : tenChang(s.chuDe)
    chang.set(ten, [...(chang.get(ten) ?? []), s])
  }
  return [...chang].map(([ten, ds]) => ({ ten, sims: ds }))
}

/** Bài nên mở tiếp trong một nhóm: bài đầu tiên chưa đóng dấu. Null khi đã xong hết, hoặc khi chưa đóng dấu bài nào thì không nhắc gì. */
export const baiKeTiep = (nhom: NhomBai, daXong: readonly string[]): string | null => {
  const thuTu = nhom.chang.length > 0 ? nhom.chang.flatMap((c) => c.sims) : nhom.sims
  return thuTu.some((s) => daXong.includes(s.id)) ? (thuTu.find((s) => !daXong.includes(s.id))?.id ?? null) : null
}

/** Câu tiến độ của một nhóm. */
export function loiTienDo(nhom: NhomBai, daXong: readonly string[]): string {
  const so = nhom.sims.filter((s) => daXong.includes(s.id)).length
  if (so === 0) return `${nhom.sims.length} bài`
  return so === nhom.sims.length ? `đã xong cả ${so} bài` : `đã xong ${so} trong ${nhom.sims.length} bài`
}

function nhomTheo(sims: readonly SimMeta[], ten: (m: SimMeta) => string, coMon: boolean): NhomBai[] {
  const nhom = new Map<string, NhomBai>()
  for (const s of sims) {
    const t = ten(s)
    const co = nhom.get(t)
    if (co) co.sims.push(s)
    else nhom.set(t, coMon ? { ten: t, mon: s.mon, sims: [s], chang: [] } : { ten: t, sims: [s], chang: [] })
  }
  return [...nhom.values()]
}

/** Xếp theo thứ tự môn, rồi lớp tăng dần, rồi số bài trong SGK. Các chặng nhờ vậy cũng xếp theo bài đầu tiên của mình. */
const xepBai = (sims: readonly SimMeta[]): SimMeta[] =>
  [...sims].sort((a, b) => THU_TU_MON.indexOf(a.mon) - THU_TU_MON.indexOf(b.mon) || a.lop - b.lop || soThuTuSgk(a, b))

/** Các bài của lớp đang chọn, nhóm theo môn. Xem một môn ở mọi lớp thì nhóm theo lớp. */
export function nhomBai(metas: readonly SimMeta[], lop: LopChon, mon: MonHoc | null): NhomBai[] {
  if (lop === null) return []
  const sims = xepBai(locBai(metas, { lop: lop === 'moi-lop' ? null : lop, mon, tuKhoa: '' }))
  const nhom = lop === 'moi-lop' && mon !== null ? nhomTheo(sims, (s) => `Lớp ${s.lop}`, false) : nhomTheo(sims, (s) => TEN_MON[s.mon], true)
  return nhom.map((n) => ({ ...n, chang: chiaChang(n.sims, lop === 'moi-lop' && mon === null) }))
}

/** Kết quả tìm trong mọi lớp. Bài của lớp đang chọn xếp trước để học sinh thấy bài của mình đầu tiên. */
export function timBai(metas: readonly SimMeta[], tuKhoa: string, lop: LopChon): NhomBai[] {
  const sims = xepBai(locBai(metas, { lop: null, mon: null, tuKhoa }))
  if (typeof lop !== 'number') return sims.length > 0 ? [{ ten: `${sims.length} bài tìm thấy`, sims, chang: [] }] : []
  const cuaLop = sims.filter((s) => s.lop === lop)
  const khac = sims.filter((s) => s.lop !== lop)
  return [
    { ten: `Lớp ${lop}: ${cuaLop.length} bài`, sims: cuaLop, chang: [] },
    { ten: `Lớp khác: ${khac.length} bài`, sims: khac, chang: [] },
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

/** Nhãn phía trên tên bài: số bài trong SGK, thêm môn và lớp khi tiêu đề nhóm chưa nói. */
export function nhanThe(s: SimMeta, coMonLop: boolean): string {
  return [coMonLop && `${TEN_MON_NGAN[s.mon]} ${s.lop}`, nhanSgk(s)].filter(Boolean).join(' · ')
}

/** Câu nhắc về bản nháp, ghi một lần cho cả trang thay vì lặp trên từng thẻ. */
export function nhacBanNhap(metas: readonly SimMeta[]): string {
  const so = metas.filter((m) => m.chuaDuyet).length
  if (so === 0) return ''
  return so === metas.length ? 'Các bài đang là bản nháp, chờ đối chiếu với SGK.' : 'Bài có nhãn "Bản nháp" còn chờ đối chiếu với SGK.'
}
