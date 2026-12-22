// Model: thuật toán bám tường, bài toán tính lương, bài toán xét số nguyên tố. Mỗi bước chạy thật rồi ghi lại vết. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 14 "Giải quyết vấn đề" (trang 76–78), Bài 15 "Bài toán tin học" (79–82), Bài 16 "Thực hành: Lập chương trình máy tính" (83–86). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Mê cung và mức lương do bài tự đặt: 30 nghìn đồng một giờ, giờ vượt quá 40 trong tuần được trả gấp 1,5 lần (hệ số làm thêm ngày thường tối thiểu 150% theo Bộ luật Lao động 2019, Điều 98).
// ĐƠN GIẢN HÓA (ghi trong content.md): mê cung không có vòng kín nên bám tường nào cũng ra; mỗi bước robot đi đúng một ô.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import type { SoDoKhoi } from '../../../../engine/models/soDoKhoi.ts'

export const ME_CUNG = [
  '###########',
  '#...#.....#',
  '#.#.#.###.#',
  '#.#...#...#',
  '#.#####.###',
  '#.....#....',
  '###########',
]
export const VAO = [1, 1] as const
/** Hướng: 0 phải, 1 xuống, 2 trái, 3 lên. */
export const HUONG = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const
export const RA = [ME_CUNG[0].length - 1, 5] as const
export const trong = (x: number, y: number): boolean => ME_CUNG[y]?.[x] === '.'
export interface OBuoc {
  x: number
  y: number
  huong: number
  /** Cách rẽ vừa dùng: 0 rẽ về phía tường bám, 1 đi thẳng, 2 rẽ phía kia, 3 quay lại. */
  re: number
}
/** Đi bám tường: ưu tiên rẽ về phía tay đang chạm tường, rồi đi thẳng, rồi rẽ phía kia, cuối cùng quay lại. */
export function bamTuong(trai: boolean): OBuoc[] {
  const s = trai ? -1 : 1
  let [x, y, h]: [number, number, number] = [VAO[0], VAO[1], 0]
  const kq: OBuoc[] = [{ x, y, huong: h, re: -1 }]
  while ((x !== RA[0] || y !== RA[1]) && kq.length < 200) {
    const re = [s, 0, -s, 2].findIndex((d) => {
      const k = (h + d + 4) % 4
      return trong(x + HUONG[k][0], y + HUONG[k][1])
    })
    h = (h + [s, 0, -s, 2][re] + 4) % 4
    x += HUONG[h][0]
    y += HUONG[h][1]
    kq.push({ x, y, huong: h, re })
  }
  return kq
}
export const LUONG = 30
export const CHUAN = 40
export const HE_SO = 1.5
export const GIO_TUAN = 168
export const tinhLuong = (h: number): number | null => (h < 0 || h > GIO_TUAN ? null : h <= CHUAN ? h * LUONG : CHUAN * LUONG + (h - CHUAN) * LUONG * HE_SO)
export const SO_DO_LUONG: SoDoKhoi = {
  cot: 3, hang: 5.9,
  khoi: [
    { k: 'bd', loai: 'dau', chu: 'Bắt đầu', x: 1, y: 0, w: 0.7 },
    { k: 'v', loai: 'vao', chu: 'Nhập số giờ h', x: 1, y: 0.95 },
    { k: 'hl', loai: 'hoi', chu: 'h hợp lí?', x: 1, y: 1.9 },
    { k: 'loi', loai: 'vao', chu: 'Báo lỗi', x: 2, y: 3.15, w: 0.8 },
    { k: 'q', loai: 'hoi', chu: 'h > 40?', x: 1, y: 3.15 },
    { k: 't', loai: 'viec', chu: 'L = h × 30', x: 0, y: 4.1, w: 0.95 },
    { k: 'th', loai: 'viec', chu: 'L = 1200 + (h − 40) × 45', x: 1.3, y: 4.25, w: 1.35 },
    { k: 'r', loai: 'vao', chu: 'Đưa ra L', x: 0.6, y: 5.1, w: 0.8 },
    { k: 'kt', loai: 'dau', chu: 'Kết thúc', x: 1.8, y: 5.1, w: 0.75 },
  ],
  noi: [
    { a: 'bd', b: 'v' }, { a: 'v', b: 'hl' },
    { a: 'hl', b: 'loi', ra: 'p', qua: [[2, 1.9]], chu: 'Sai' }, { a: 'hl', b: 'q', chu: 'Đúng' },
    { a: 'q', b: 't', ra: 'l', qua: [[0, 3.15]], chu: 'Sai' }, { a: 'q', b: 'th', chu: 'Đúng' },
    { a: 't', b: 'r', vao: 'l', qua: [[0, 5.1]] }, { a: 'th', b: 'r', qua: [[1.3, 4.67], [0.6, 4.67]] },
    { a: 'r', b: 'kt', ra: 'p', vao: 'l' }, { a: 'loi', b: 'kt', qua: [[2, 4.67], [1.8, 4.67]] },
  ],
}
export const THUAT_NT = ['Nhập n', 'i = 2', 'Lặp khi i × i ≤ n:', 'Nếu n chia hết cho i: n là hợp số, dừng', 'i = i + 1', 'n là số nguyên tố']
const PHU_NT = [0, 0, 0, 1, 1, 0]
export interface Canh extends LoiKe {
  loai: 'me' | 'luong' | 'nt'
  o?: OBuoc
  vet?: readonly OBuoc[]
  gio?: number
  thuong?: number
  them?: number
  tien?: string
  loi?: boolean
  n?: number
  i?: number
  /** Kết luận về n; chưa có thì chưa xong. */
  ket?: 'nt' | 'hop'
  phu: PhuKe
}
export function xetNguyenTo(n: number): { i: number; dong: number; ket?: 'nt' | 'hop' }[] {
  const kq: { i: number; dong: number; ket?: 'nt' | 'hop' }[] = [{ i: 2, dong: 2 }]
  let i = 2
  for (;;) {
    kq.push({ i, dong: 3 })
    if (i * i > n) return [...kq, { i, dong: 6, ket: 'nt' }]
    if (n % i === 0) return [...kq, { i, dong: 4, ket: 'hop' }]
    kq.push({ i, dong: 4 })
    i++
    kq.push({ i, dong: 5 })
  }
}
export const CHU = { gio: 'giờ', chuan: 'Giờ thường', them: 'Giờ thêm', nghin: 'nghìn đồng', nt: 'Số nguyên tố', hop: 'Hợp số', ra: 'Cửa ra' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) {
    const trai = p.tay === 1
    const [ben, kia] = trai ? ['trái', 'phải'] : ['phải', 'trái']
    const buoc = [`Rẽ được bên ${ben}: rẽ ${ben}`, 'Nếu không, đi thẳng', `Nếu không, rẽ ${kia}`, 'Nếu không, quay lại', 'Lặp lại tới khi ra cửa']
    const v = bamTuong(trai)
    const loi = [`Bên ${ben} có lối: rẽ ${ben}, đi một ô.`, `Bên ${ben} là tường, phía trước trống: đi thẳng.`, `Bên ${ben} và phía trước đều là tường: rẽ ${kia}.`, 'Ba phía đều là tường: đường cụt, quay lại.']
    return moKe(v.map((o, i): Canh => ({
      loai: 'me', o, vet: v.slice(0, i + 1),
      nhan: i === 0 ? 'Vào mê cung' : i === v.length - 1 ? 'Thoát rồi!' : `Bước ${i}`,
      chu: i === 0 ? `Robot chạm tay ${ben} vào tường rồi cứ đi theo, tay không rời tường.` : i === v.length - 1 ? `Đi ${i} bước thì ra cửa. Quy tắc rõ ràng từng bước chính là thuật toán.` : loi[o.re],
      phu: { buoc: { buoc, dang: i === 0 ? 0 : i === v.length - 1 ? 5 : o.re + 1 } },
    })))
  }
  if (p.buoc === 1) {
    const h = p.gio
    const L = tinhLuong(h)
    const so = (x: number) => formatDecimal(x, 1)
    const C = (dang: string, truoc: string, nhan: string, chu: string, them: Partial<Canh> = {}): Canh => ({ loai: 'luong', gio: h, nhan, chu, ...them, phu: { soDo: { so: SO_DO_LUONG, dang, truoc } } })
    const dau = [
      C('bd', '', 'Bài toán', 'Đầu vào: số giờ h. Đầu ra: tiền lương L. 30 nghìn một giờ, quá 40 giờ thì gấp 1,5.'),
      C('v', 'bd', 'Đầu vào', `Người dùng gõ h = ${so(h)}.`),
    ]
    if (L === null) return moKe([...dau,
      C('hl', 'v', 'Kiểm tra', `Một tuần có ${GIO_TUAN} giờ. ${so(h)} giờ là vô lí.`, { loi: true }),
      C('loi', 'hl', 'Báo lỗi', 'Chương trình báo dữ liệu sai chứ không tính bừa. Nhờ kiểm thử mới nhớ thêm bước này.', { loi: true }),
      C('kt', 'loi', 'Kết thúc', 'Hãy gõ lại một số giờ hợp lí, từ 0 tới 168.', { loi: true }),
    ])
    const [t, m] = [Math.min(h, CHUAN), Math.max(0, h - CHUAN)]
    const tinh = { thuong: t, them: m, tien: formatDecimal(L, 1) }
    return moKe([...dau,
      C('hl', 'v', 'Kiểm tra', `${so(h)} nằm trong khoảng 0 tới ${GIO_TUAN}: hợp lí, đi tiếp.`),
      C('q', 'hl', 'So sánh', h > CHUAN ? `${so(h)} > 40: đúng. Có ${so(m)} giờ làm thêm.` : `${so(h)} > 40: sai. Không có giờ làm thêm.`, { thuong: t, them: m }),
      h > CHUAN ? C('th', 'q', 'Tính', `40 × 30 = 1200. Thêm ${so(m)} × 45 = ${so(m * 45)}. Tổng ${tinh.tien}.`, tinh) : C('t', 'q', 'Tính', `${so(h)} × 30 = ${tinh.tien}.`, tinh),
      C('r', h > CHUAN ? 'th' : 't', 'Đầu ra', `Tiền lương là ${tinh.tien} nghìn đồng.`, tinh),
      C('kt', 'r', 'Kết thúc', 'Đổi số giờ: thử dưới 40, đúng 40, trên 40 và cả số vô lí.', tinh),
    ])
  }
  const n = p.n
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: THUAT_NT, dang, phu: PHU_NT } })
  return moKe([
    { loai: 'nt', n, nhan: 'Bài toán', chu: `Đầu vào: số n = ${n}. Đầu ra: n là số nguyên tố hay hợp số?`, phu: phu(1) },
    ...xetNguyenTo(n).map((b): Canh => ({
      loai: 'nt', n, i: b.i, ket: b.ket, phu: phu(b.dong),
      nhan: b.ket ? 'Kết luận' : b.dong === 4 ? `Thử ${b.i}` : `i = ${b.i}`,
      chu: b.ket === 'hop' ? `${n} : ${b.i} = ${n / b.i}, chia hết. Vậy ${n} là hợp số, dừng ngay.`
        : b.ket === 'nt' ? `Không số nào từ 2 tới ${b.i - 1} là ước của ${n}. Vậy ${n} là số nguyên tố.`.replace('Không số nào từ 2 tới 1 là ước của', 'Không còn số nào cần thử với')
          : b.dong === 2 ? 'Bắt đầu thử từ số 2.'
            : b.dong === 3 ? `${b.i} × ${b.i} = ${b.i * b.i} ${b.i * b.i <= n ? `≤ ${n}: thử tiếp.` : `> ${n}: thử đủ rồi, thoát vòng lặp.`}`
              : b.dong === 4 ? `${n} chia ${b.i} dư ${n % b.i}, không chia hết.` : `Tăng i thêm 1, thành ${b.i}.`,
    })),
  ])
}
