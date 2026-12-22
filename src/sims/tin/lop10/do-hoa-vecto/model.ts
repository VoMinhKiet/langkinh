// Model: so sánh đồ họa điểm ảnh và vectơ, tô màu, phép ghép hình, đường cong Bézier bậc ba. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 12 "Phần mềm thiết kế đồ họa" (trang 63–68), Bài 13 "Bổ sung các đối tượng đồ họa" (69–74), Bài 14 "Làm việc với đối tượng đường và văn bản" (75–79), Bài 15 "Hoàn thiện hình ảnh đồ họa" (80–84). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Hình ngôi sao trong bài: bản điểm ảnh được lấy từ chính bản vectơ trên lưới 48 × 48 ở mức phóng 1 lần.
// Tên phép ghép theo Inkscape: Union, Difference, Intersection, Exclusion.
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export type Diem = readonly [number, number]
export const LUOI = 48
/** Ngôi sao năm cánh trong hình vuông cạnh 1, tâm (0,5; 0,5). */
export const SAO: readonly Diem[] = Array.from({ length: 10 }, (_, i): Diem => {
  const g = ((-90 + i * 36) * Math.PI) / 180
  const r = i % 2 ? 0.2 : 0.47
  return [0.5 + r * Math.cos(g), 0.52 + r * Math.sin(g)]
})
/** Điểm có nằm trong đa giác không (đếm số lần cắt cạnh). */
export function trongHinh(x: number, y: number, d: readonly Diem[]): boolean {
  let t = false
  for (let i = 0, j = d.length - 1; i < d.length; j = i++) {
    const [[a, b], [e, f]] = [d[i], d[j]]
    if (b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a) t = !t
  }
  return t
}
export const DIEM_ANH: readonly (readonly boolean[])[] = Array.from({ length: LUOI }, (_, i) => Array.from({ length: LUOI }, (_u, j) => trongHinh((j + 0.5) / LUOI, (i + 0.5) / LUOI, SAO)))
/** Bốn phép ghép xét tại một điểm: a là hình dưới (vuông), b là hình trên (tròn). */
export const ghep = (phep: number, a: boolean, b: boolean): boolean => [a || b, a && !b, a && b, a !== b][phep]
/** Điểm trên đường cong Bézier bậc ba ứng với t từ 0 tới 1. */
export function bezier(p: readonly Diem[], t: number): Diem {
  const u = 1 - t
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
  return [0, 1].map((c) => p.reduce((s, d, i) => s + k[i] * d[c], 0)) as unknown as Diem
}
export const P0: Diem = [8, 22]
export const P3: Diem = [92, 22]
export type Canh = LoiKe
export const CHU = { bitmap: 'Điểm ảnh (bitmap)', vecto: 'Vectơ', duoi: 'Hình dưới', tren: 'Hình trên', ket: 'Kết quả', diem: ['P0', 'P1', 'P2', 'P3'] }
const PHEP: [string, string][] = [
  ['Hợp', 'Lấy tất cả phần thuộc ít nhất một trong hai hình.'],
  ['Hiệu', 'Lấy phần của hình dưới (vuông), bỏ chỗ bị hình trên (tròn) che.'],
  ['Giao', 'Chỉ giữ phần chung của cả hai hình.'],
  ['Hiệu đối xứng', 'Lấy phần thuộc đúng một hình, bỏ phần chung.'],
]
const TO = ['Không màu: chỉ còn đường viền, nhìn xuyên qua được.', 'Màu đồng nhất: cả hình một màu.', 'Chuyển sắc thẳng: màu đổi dần từ trái sang phải.', 'Chuyển sắc từ tâm: màu đổi dần từ giữa ra ngoài.']
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) return moKe([{ nhan: `Phóng ${p.phong} lần`, chu: p.phong < 4 ? 'Hai hình trông giống nhau. Phóng to thêm sẽ thấy khác biệt.' : 'Bitmap chỉ có sẵn chừng ấy điểm nên lộ ô vuông. Vectơ tính lại đường nét nên vẫn sắc.' }])
  if (p.buoc === 1) return moKe([{ nhan: 'Tô và viền', chu: `${TO[p.to]}${p.net === 0 ? ' Nét dày 0 là không có viền.' : ''}${p.duc < 100 && p.to ? ` Đục ${p.duc}% nên thấy hình phía sau.` : ''}` }])
  if (p.buoc === 2) {
    const [t, c] = PHEP[p.phep]
    return moKe([{ nhan: t, chu: p.lech > 105 && p.phep === 2 ? 'Hai hình không chạm nhau nên phần chung rỗng.' : c }])
  }
  return moKe([{ nhan: 'Đường cong', chu: 'Đường cong đi qua P0 và P3. P1, P2 không nằm trên đường, chúng kéo đường cong về phía mình.' }])
}
