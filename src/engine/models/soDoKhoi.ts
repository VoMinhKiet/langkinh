// Sơ đồ khối: các hình mô tả bước và đường có mũi tên chỉ hướng, theo quy ước của SGK Tin học 6. Thuần TS.
// Vị trí tính theo lưới: x là cột, y là hàng, tâm của ô (0, 0) nằm ở góc trên bên trái.
export type LoaiKhoi = 'dau' | 'vao' | 'viec' | 'hoi'
export interface KhoiSoDo {
  k: string
  /** dau: bắt đầu, kết thúc (hình tròn dẹt); vao: đầu vào, đầu ra (hình bình hành); viec: bước xử lí (chữ nhật); hoi: kiểm tra điều kiện (hình thoi). */
  loai: LoaiKhoi
  chu: string
  x: number
  y: number
  /** Bề ngang so với một cột (mặc định 0,86). */
  w?: number
}
export type Canh4 = 'd' | 't' | 'p' | 'l'
export interface NoiSoDo {
  a: string
  b: string
  /** Rời khỏi cạnh nào, đi vào cạnh nào: d dưới, t trên, p phải, l trái. Mặc định d rồi t. */
  ra?: Canh4
  vao?: Canh4
  /** Các điểm gấp khúc, theo lưới. */
  qua?: readonly (readonly [number, number])[]
  chu?: string
}
export interface SoDoKhoi {
  cot: number
  hang: number
  khoi: readonly KhoiSoDo[]
  noi: readonly NoiSoDo[]
}
/** Dùng trong test: khối không có đường tới, đường nối sai tên, câu hỏi không đủ hai nhánh. */
export function loiSoDo(s: SoDoKhoi): string[] {
  const loi: string[] = []
  const ten = new Set(s.khoi.map((k) => k.k))
  for (const n of s.noi) if (!ten.has(n.a) || !ten.has(n.b)) loi.push(`đường ${n.a}-${n.b} sai tên`)
  for (const k of s.khoi) {
    const ra = s.noi.filter((n) => n.a === k.k).length
    const vao = s.noi.filter((n) => n.b === k.k).length
    if (k.loai === 'hoi' && ra !== 2) loi.push(`${k.k}: câu hỏi phải có hai nhánh`)
    if (k.loai !== 'hoi' && k.loai !== 'dau' && ra !== 1) loi.push(`${k.k}: phải có đúng một đường ra`)
    if (vao === 0 && k.loai !== 'dau') loi.push(`${k.k}: không có đường vào`)
    if (ra + vao === 0) loi.push(`${k.k}: đứng một mình`)
  }
  return loi
}
