// Model: những câu đã làm đúng, bài viết dở và kiểu bàn phím được nhớ trên máy. Thuần TS.
// Chỉ ghi câu người dùng tự làm đúng, không tự kết luận là đã học xong.
import type { Codec } from '../storage.ts'
import type { Ngu } from './may/coSo.ts'
import { CAC_BAI, CHANG, NGON_NGU, type MucBai } from './mucLuc.ts'

export const SO_CAU = 10
/** Khóa "py:for" -> các câu đã đúng, mỗi câu một bit. */
export type TienDo = Readonly<Record<string, number>>
const khoa = (ngu: Ngu, bai: string): string => `${ngu}:${bai}`

export const tienDoCodec: Codec<TienDo> = {
  parse: (raw) => {
    const kq: Record<string, number> = {}
    for (const m of (raw ?? '').split(',')) {
      const [, k, v] = m.match(/^((?:py|cpp|java):[a-z-]{1,30})=(\d{1,4})$/) ?? []
      if (k && +v > 0 && +v < 1 << SO_CAU) kq[k] = +v
    }
    return kq
  },
  serialize: (t) => Object.entries(t).map(([k, v]) => `${k}=${v}`).join(','),
}
export const daDung = (t: TienDo, ngu: Ngu, bai: string, cau: number): boolean => Boolean((t[khoa(ngu, bai)] ?? 0) & (1 << cau))
export const ghiDung = (t: TienDo, ngu: Ngu, bai: string, cau: number): TienDo => ({ ...t, [khoa(ngu, bai)]: (t[khoa(ngu, bai)] ?? 0) | (1 << cau) })
export function xoaBai(t: TienDo, ngu: Ngu, bai: string): TienDo {
  const kq = { ...t }
  delete kq[khoa(ngu, bai)]
  return kq
}
export function soDung(t: TienDo, ngu: Ngu, bai: string): number {
  let n = 0
  for (let v = t[khoa(ngu, bai)] ?? 0; v; v >>= 1) n += v & 1
  return n
}
export const tongDung = (t: TienDo, ngu: Ngu): number => CAC_BAI.reduce((n, b) => n + soDung(t, ngu, b.id), 0)
/** Bài nên mở tiếp: bài đầu tiên còn câu chưa làm. */
export const baiTiep = (t: TienDo, ngu: Ngu): MucBai | null => CAC_BAI.find((b) => soDung(t, ngu, b.id) < SO_CAU) ?? null
export const baiSau = (id: string): MucBai | null => CAC_BAI[CAC_BAI.findIndex((b) => b.id === id) + 1] ?? null
export const soThuTu = (id: string): number => CAC_BAI.findIndex((b) => b.id === id) + 1
/** Số bài bắt đầu của mỗi chặng, để đánh số liên tục. */
export const DAU_CHANG: readonly number[] = CHANG.map((_, i) => CHANG.slice(0, i).reduce((n, c) => n + c.bai.length, 1))

/** Bài viết tự do của từng ngôn ngữ. */
export type BaiNhap = Readonly<Partial<Record<Ngu, string>>>
const DAI_NHAT = 20_000
export const baiNhapCodec: Codec<BaiNhap> = {
  parse: (raw) => {
    try {
      const x: unknown = JSON.parse(raw ?? '{}')
      const kq: Partial<Record<Ngu, string>> = {}
      if (x && typeof x === 'object') for (const { id } of NGON_NGU) if (typeof (x as Record<string, unknown>)[id] === 'string') kq[id] = (x as Record<string, string>)[id].slice(0, DAI_NHAT)
      return kq
    } catch {
      return {}
    }
  },
  serialize: (v) => JSON.stringify(v),
}
/** lang: bàn phím code của app · may: bàn phím của điện thoại. */
export const KIEU_PHIM = ['lang', 'may'] as const
export type KieuPhim = (typeof KIEU_PHIM)[number]
