// Model: biến một lần chạy thành cuốn phim từng bước để chiếu: dòng đang chạy, câu kể, ô nhớ, màn hình. Thuần TS.
import { bocKhung } from './khoaHoc.ts'
import { chayMa } from './may/chay.ts'
import type { Buoc, GiaTriXem, HopXem, Ngu } from './may/coSo.ts'

export interface Phim {
  code: string
  buoc: Buoc[]
  /** Toàn bộ chữ trên màn hình khi chạy xong, gồm cả phần gõ vào. */
  man: { k: 'ra' | 'vao'; t: string }[]
  ra: string
  loi: string | null
  dongLoi: number
  /** Chương trình dài quá nên chỉ ghi được phần đầu. */
  day: boolean
}

export function quayPhim(code: string, ngu: Ngu, vao = ''): Phim {
  const { ma, lech } = bocKhung(code, ngu)
  const k = chayMa(ma, ngu, { vao, vet: true })
  const n = code.split('\n').length
  const buoc = k.vet.filter((b) => b.dong - lech >= 1 && b.dong - lech <= n && !(b.loai === 'khac' && b.loi.startsWith('Làm xong'))).map((b) => ({ ...b, dong: b.dong - lech }))
  return { code, buoc, man: k.man, ra: k.ra, loi: k.loi?.message ?? null, dongLoi: k.loi ? Math.min(Math.max(1, k.loi.dong - lech), n) : 0, day: k.vetDay }
}

/** Phần màn hình đã hiện ra tới bước đang chiếu. */
export function manToi(man: Phim['man'], soKiTu: number): Phim['man'] {
  const kq: Phim['man'] = []
  let con = soKiTu
  for (const d of man) {
    if (con <= 0) break
    kq.push(d.t.length <= con ? d : { k: d.k, t: d.t.slice(0, con) })
    con -= d.t.length
  }
  return kq
}

/** Các mảng và bản ghi mà một biến chỉ tới bằng mũi tên thay vì nằm ngay trong hộp. */
export const laThamChieu = (ngu: Ngu, g: GiaTriXem): boolean => ngu !== 'cpp' && (g.k === 'mang' || g.k === 'ban-ghi')

/** Các khối nhớ có từ hai mũi tên chỉ tới trở lên: hiện riêng một chỗ cho thấy chúng dùng chung. */
export function khoiDungChung(b: Buoc, ngu: Ngu): Map<number, GiaTriXem> {
  const dem = new Map<number, number>()
  const giu = new Map<number, GiaTriXem>()
  const xet = (h: HopXem) => {
    if (!laThamChieu(ngu, h.gt)) return
    const g = h.gt as GiaTriXem & { id: number; o: HopXem[] }
    dem.set(g.id, (dem.get(g.id) ?? 0) + 1)
    giu.set(g.id, g)
    if (dem.get(g.id) === 1) g.o.forEach(xet)
  }
  b.khung.forEach((k) => k.bien.forEach(xet))
  for (const [id, n] of dem) if (n < 2) giu.delete(id)
  return giu
}

/** Biến nào đang được dùng làm số thứ tự cho mảng nào, vd a[i]: để hiện i ngay dưới ngăn đó. */
export function chiSoDung(code: string): { mang: string; hang: string; cot?: string }[] {
  const kq = new Map<string, { mang: string; hang: string; cot?: string }>()
  for (const m of code.matchAll(/([\p{L}_][\p{L}\p{N}_]*)\[([\p{L}_][\p{L}\p{N}_]*)\](?:\[([\p{L}_][\p{L}\p{N}_]*)\])?/gu)) kq.set(m[0], { mang: m[1], hang: m[2], cot: m[3] })
  return [...kq.values()]
}

// ---- Cho cảnh đời thường ----
const chuan = (t: string): string => t.replace(/_/g, '').toLowerCase()
export interface CanhLuc {
  /** Giá trị các biến ngay tại bước đang chiếu, tên bỏ gạch dưới và viết thường để ba ngôn ngữ dùng chung. */
  bien: Readonly<Record<string, GiaTriXem>>
  /** Phần đã in ra. */
  ra: string
  buoc: Buoc | null
  xong: boolean
}
export function canhTai(p: Phim, i: number): CanhLuc {
  const b = p.buoc[Math.min(i, p.buoc.length - 1)] ?? null
  const bien: Record<string, GiaTriXem> = {}
  for (const k of b?.khung ?? []) for (const h of k.bien) bien[chuan(h.ten)] = h.gt
  return { bien, ra: b ? manToi(p.man, b.man).filter((d) => d.k === 'ra').map((d) => d.t).join('') : '', buoc: b, xong: i >= p.buoc.length - 1 }
}
/** Lấy số trong một hộp, chưa có thì null. */
export function so(g: GiaTriXem | undefined): number | null {
  if (!g || g.k !== 'don' || g.t === '') return null
  const x = Number(g.t.replace(/[lLfF]$/, ''))
  return Number.isFinite(x) ? x : null
}
export const chu = (g: GiaTriXem | undefined): string | null => (g?.k === 'don' ? g.t.replace(/^["']|["']$/g, '') : null)
export const dungSai = (g: GiaTriXem | undefined): boolean | null => (g?.k !== 'don' || !/^(true|false)$/i.test(g.t) ? null : /^true$/i.test(g.t))
/** Đường đi của phần tử trong mảng: các giá trị số. */
export const daySo = (g: GiaTriXem | undefined): number[] | null => (g?.k === 'mang' ? g.o.map((o) => so(o.gt) ?? 0) : null)
