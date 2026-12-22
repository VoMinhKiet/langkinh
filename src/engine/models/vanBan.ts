// Văn bản đã định dạng: từng đoạn với cách căn lề, giãn dòng, dấu đầu dòng... Thuần TS.
export type CanLe = 'trai' | 'phai' | 'giua' | 'deu'
export type MauTo = 'yellow' | 'green' | 'red' | 'blue' | 'accent' | 'muted'
export interface DoanVan {
  chu: string
  can?: CanLe
  dam?: boolean
  nghieng?: boolean
  /** Cỡ chữ so với cỡ thường. */
  co?: number
  /** Khoảng cách dòng so với bình thường (1; 1,5; 2). */
  gian?: number
  /** Thụt lề trái, tính theo cỡ chữ. */
  thut?: number
  /** Dấu đầu dòng hoặc số thứ tự. */
  dau?: string
  mau?: MauTo
  /** Các đoạn chữ được tô nổi: [từ kí tự, tới trước kí tự, màu]. */
  to?: readonly (readonly [number, number, MauTo])[]
  /** Khoảng cách tới đoạn sau, tính theo cỡ chữ. */
  sau?: number
}
/** Các vị trí của `tim` trong `chu`, không phân biệt hoa thường, không chồng nhau. */
export function timTrong(chu: string, tim: string): number[] {
  if (!tim) return []
  const [a, b] = [chu.toLowerCase(), tim.toLowerCase()]
  const kq: number[] = []
  for (let i = a.indexOf(b); i >= 0; i = a.indexOf(b, i + b.length)) kq.push(i)
  return kq
}
/** Thay thế ở đúng các vị trí đã tìm được. */
export function thayTai(chu: string, tim: string, thay: string, viTri: readonly number[]): string {
  let kq = ''
  let i = 0
  for (const v of [...viTri].sort((x, y) => x - y)) {
    kq += chu.slice(i, v) + thay
    i = v + tim.length
  }
  return kq + chu.slice(i)
}
