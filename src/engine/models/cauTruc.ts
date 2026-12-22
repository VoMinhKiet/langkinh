// Ngăn xếp, hàng đợi, cây nhị phân, đồ thị: đọc trạng thái từ vết chạy Python và xếp chỗ cho các nút. Thuần TS.
import { buocDang, NHIP_PYTHON, type BaiPython } from './python/baiPython.ts'
import type { BuocChay } from './python/chay.ts'
import { sangBuocSau } from './tungDong.ts'

/** Một nút trên hình; x, y từ 0 tới 1 trong khung cảnh. */
export interface NutHinh {
  k: string
  chu: string
  x: number
  y: number
  /** thuong: chưa đụng tới; dang: đang xét; mo: đã tới nhưng chưa xong; xong; cho: đang đợi; ao: chỗ trống None. */
  loai: 'thuong' | 'dang' | 'mo' | 'xong' | 'cho' | 'ao'
  /** Số nhỏ ở góc nút (thứ tự duyệt, mức...). */
  so?: string
}
export interface CanhHinh {
  a: string
  b: string
  dam?: boolean
  /** Cạnh đã xét xong: nét đậm vừa. */
  xong?: boolean
  mui?: boolean
}

/** Các phần tử của danh sách `ten` ở một bước, tìm từ vùng trong ra ngoài. */
export function mucCua(b: BuocChay, ten: string): string[] | null {
  for (let i = b.khung.length - 1; i >= 0; i--) {
    const v = b.khung[i].bien.find((x) => x.ten === ten)
    if (v) return v.muc ?? []
  }
  return null
}
export interface ChuyenDay {
  muc: string[] | null
  /** Phần tử sắp thêm vào cuối, hoặc phía sắp bớt một phần tử, và mức chuyển động từ 0 tới 1. */
  them?: string
  bot?: 'dau' | 'cuoi'
  u: number
}
/** Danh sách ở bước đang xem và việc sắp xảy ra với nó ở bước sau. */
export function chuyenDay(s: BaiPython, ten: string): ChuyenDay {
  const muc = mucCua(buocDang(s), ten)
  const sau = s.i < s.vet.buoc.length ? mucCua(s.vet.buoc[s.i], ten) : null
  const u = sangBuocSau(s, NHIP_PYTHON, 0.55)
  if (!muc || !sau || u === 0) return { muc, u: 0 }
  if (sau.length === muc.length + 1) return { muc, them: sau[sau.length - 1], u }
  if (sau.length === muc.length - 1) return { muc, bot: /pop\(0\)/.test(s.dong[s.vet.buoc[s.i].dong - 1]) ? 'dau' : 'cuoi', u }
  return { muc, u: 0 }
}

export interface Cay {
  khoa: number
  trai: Cay | null
  phai: Cay | null
}
/** Đọc cây viết theo kiểu [khóa, cây trái, cây phải], chỗ trống là None. */
export function docCay(giaTri: string | undefined): Cay | null {
  if (!giaTri || giaTri === 'None') return null
  const doc = (v: unknown): Cay | null => (Array.isArray(v) ? { khoa: Number(v[0]), trai: doc(v[1]), phai: doc(v[2]) } : null)
  return doc(JSON.parse(giaTri.replaceAll('None', 'null')))
}
export interface ChoNut {
  x: number
  y: number
  muc: number
  cha: number | null
}
/** Chỗ của từng khóa: x theo thứ tự duyệt giữa, y theo mức. */
export function xepCay(c: Cay | null): Map<number, ChoNut> {
  const kq = new Map<number, ChoNut>()
  let thu = 0
  let sau = 0
  const di = (n: Cay | null, muc: number, cha: number | null) => {
    if (!n) return
    di(n.trai, muc + 1, n.khoa)
    kq.set(n.khoa, { x: thu++, y: muc, muc, cha })
    sau = Math.max(sau, muc)
    di(n.phai, muc + 1, n.khoa)
  }
  di(c, 0, null)
  for (const v of kq.values()) {
    v.x = (v.x + 0.5) / kq.size
    v.y = sau ? v.y / sau : 0
  }
  return kq
}
/** Mức của nút i trong cây nhị phân hoàn chỉnh lưu bằng mảng. */
export const mucMang = (i: number): number => Math.floor(Math.log2(i + 1))
/** Chỗ của nút i khi cây có mức sâu nhất là `sau`. */
export function choMang(i: number, sau: number): { x: number; y: number } {
  const m = mucMang(i)
  return { x: (i + 1 - 2 ** m + 0.5) / 2 ** m, y: sau ? m / sau : 0 }
}
/** Các khóa theo thứ tự duyệt giữa: với cây tìm kiếm nhị phân thì dãy này tăng dần. */
export const duyetGiua = (c: Cay | null): number[] => (c ? [...duyetGiua(c.trai), c.khoa, ...duyetGiua(c.phai)] : [])
export const chieuCao = (c: Cay | null): number => (c ? 1 + Math.max(chieuCao(c.trai), chieuCao(c.phai)) : -1)
