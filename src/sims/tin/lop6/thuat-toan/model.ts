// Model: thuật toán chỉ đường cho robot; cấu trúc tuần tự, rẽ nhánh, lặp; sơ đồ khối theo quy ước SGK. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 15 "Thuật toán" (trang 63–66) và Bài 16 "Các cấu trúc điều khiển" (trang 67–70). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Tình huống robot do bài tự đặt. ĐƠN GIẢN HÓA (ghi trong content.md): robot chỉ biết ba lệnh: tiến một ô, rẽ trái, rẽ phải.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import type { SoDoKhoi } from '../../../../engine/models/soDoKhoi.ts'

/** Sân chơi 7 cột, 4 hàng; hàng 0 ở trên. Hướng: 0 lên, 1 phải, 2 xuống, 3 trái. */
export const SAN = { cot: 7, hang: 4 }
export const CO = { x: 4, y: 1 }
export interface ViTri {
  x: number
  y: number
  huong: number
}
export type Lenh = 'tien' | 'trai' | 'phai'
export function lamLenh(v: ViTri, l: Lenh): ViTri {
  if (l !== 'tien') return { ...v, huong: (v.huong + (l === 'trai' ? 3 : 1)) % 4 }
  const [dx, dy] = [[0, -1], [1, 0], [0, 1], [-1, 0]][v.huong]
  return { ...v, x: Math.max(0, Math.min(SAN.cot - 1, v.x + dx)), y: Math.max(0, Math.min(SAN.hang - 1, v.y + dy)) }
}
export const laToiCo = (v: ViTri): boolean => v.x === CO.x && v.y === CO.y

export interface Canh extends LoiKe {
  loai: 'san' | 'mua' | 'tuong'
  robot: ViTri
  /** Các ô robot đã đi qua. */
  vet: readonly (readonly [number, number])[]
  co: boolean
  /** Cột có bức tường; −1 là không có. */
  tuong: number
  troi: number
  /** rẽ nhánh: 0 đứng nghĩ, 1 đã lấy đồ, 2 ra khỏi nhà. */
  muc: number
  vui: 'vui' | 'cuoi' | 'ngac'
  phu: PhuKe
}
const nen = { loai: 'san' as const, vet: [], co: true, tuong: -1, troi: 0, muc: 0, vui: 'vui' as const }
const XUAT_PHAT: ViTri = { x: 1, y: 3, huong: 1 }
const BUOC_DI: { chu: string; lenh: Lenh[]; ke: string }[] = [
  { chu: 'Tiến 3 ô', lenh: ['tien', 'tien', 'tien'], ke: 'Robot tiến thẳng 3 ô.' },
  { chu: 'Rẽ trái', lenh: ['trai'], ke: 'Robot đứng tại chỗ, quay mặt sang bên trái của nó.' },
  { chu: 'Tiến 2 ô', lenh: ['tien', 'tien'], ke: 'Robot tiến tiếp 2 ô theo hướng mới.' },
]
const TEN_BUOC = ['Bước 1. ', 'Bước 2. ', 'Bước 3. ']
/** Chạy ba bước theo thứ tự cho trước. */
export function chayBuoc(thuTu: readonly number[]): ViTri {
  return thuTu.reduce((v, i) => BUOC_DI[i].lenh.reduce(lamLenh, v), XUAT_PHAT)
}
function tuanTu(doi: boolean): Canh[] {
  const thuTu = doi ? [0, 2, 1] : [0, 1, 2]
  const buoc = ['Đầu vào: robot ở vạch xuất phát, nhìn sang phải.', ...thuTu.map((k, i) => TEN_BUOC[i] + BUOC_DI[k].chu), 'Đầu ra: robot đứng ở lá cờ.']
  const phu = (dang: number): PhuKe => ({ buoc: { buoc, dang, phu: [0, 1, 1, 1, 0] } })
  const kq: Canh[] = [{ ...nen, robot: XUAT_PHAT, phu: phu(1), nhan: 'Đầu vào', chu: 'Robot đứng ở vạch xuất phát. Nhiệm vụ: đi tới lá cờ.' }]
  let v = XUAT_PHAT
  const vet: [number, number][] = [[v.x, v.y]]
  thuTu.forEach((k, i) => {
    for (const l of BUOC_DI[k].lenh) {
      v = lamLenh(v, l)
      vet.push([v.x, v.y])
    }
    kq.push({ ...nen, robot: v, vet: [...vet], phu: phu(i + 2), nhan: `Bước ${i + 1}`, chu: BUOC_DI[k].ke })
  })
  const toi = laToiCo(v)
  kq.push({ ...nen, robot: v, vet: [...vet], phu: phu(5), vui: toi ? 'cuoi' : 'ngac', nhan: toi ? 'Đầu ra' : 'Sai đích', chu: toi ? 'Tới lá cờ! Làm lần lượt từ trên xuống như vậy gọi là cấu trúc tuần tự.' : 'Vẫn từng ấy bước nhưng đổi thứ tự thì robot đi lạc. Thứ tự các bước rất quan trọng.' })
  return kq
}
export const SO_DO_DI: SoDoKhoi = {
  cot: 1,
  hang: 7,
  khoi: [
    { k: 'bd', loai: 'dau', chu: 'Bắt đầu', x: 0, y: 0, w: 0.5 },
    { k: 'v', loai: 'vao', chu: 'Vị trí của robot', x: 0, y: 1 },
    { k: 'b0', loai: 'viec', chu: 'Tiến 3 ô', x: 0, y: 2 },
    { k: 'b1', loai: 'viec', chu: 'Rẽ trái', x: 0, y: 3 },
    { k: 'b2', loai: 'viec', chu: 'Tiến 2 ô', x: 0, y: 4 },
    { k: 'r', loai: 'vao', chu: 'Robot ở lá cờ', x: 0, y: 5 },
    { k: 'kt', loai: 'dau', chu: 'Kết thúc', x: 0, y: 6, w: 0.5 },
  ],
  noi: [['bd', 'v'], ['v', 'b0'], ['b0', 'b1'], ['b1', 'b2'], ['b2', 'r'], ['r', 'kt']].map(([a, b]) => ({ a, b })),
}
const LOI_SO_DO: Record<string, [string, string]> = {
  bd: ['Hình tròn', 'Hình tròn hoặc bầu dục: chỗ bắt đầu và chỗ kết thúc.'],
  v: ['Bình hành', 'Hình bình hành: ghi đầu vào của thuật toán.'],
  b0: ['Chữ nhật', 'Hình chữ nhật: ghi một bước xử lí. Mũi tên chỉ bước tiếp theo.'],
  b1: ['Chữ nhật', 'Bước xử lí tiếp theo: robot rẽ trái.'],
  b2: ['Chữ nhật', 'Lại một bước xử lí: tiến 2 ô.'],
  r: ['Bình hành', 'Hình bình hành còn dùng để ghi đầu ra.'],
  kt: ['Kết thúc', 'Tới đây là hết. Sơ đồ khối và các bước bằng lời nói cùng một thuật toán.'],
}
function soDoDi(): Canh[] {
  let v = XUAT_PHAT
  const vet: [number, number][] = [[v.x, v.y]]
  return SO_DO_DI.khoi.map((k, i) => {
    const b = /^b(\d)$/.exec(k.k)
    if (b)
      for (const l of BUOC_DI[Number(b[1])].lenh) {
        v = lamLenh(v, l)
        vet.push([v.x, v.y])
      }
    return { ...nen, robot: v, vet: [...vet], vui: laToiCo(v) ? 'cuoi' : 'vui', phu: { soDo: { so: SO_DO_DI, dang: k.k, truoc: i ? SO_DO_DI.khoi[i - 1].k : '' } }, nhan: LOI_SO_DO[k.k][0], chu: LOI_SO_DO[k.k][1] }
  })
}
export const SO_DO_MUA: SoDoKhoi = {
  cot: 2,
  hang: 4,
  khoi: [
    { k: 'bd', loai: 'dau', chu: 'Bắt đầu', x: 0.5, y: 0, w: 0.6 },
    { k: 'h', loai: 'hoi', chu: 'Trời mưa?', x: 0.5, y: 1, w: 0.95 },
    { k: 'd', loai: 'viec', chu: 'Mặc áo mưa', x: 0, y: 2, w: 0.82 },
    { k: 's', loai: 'viec', chu: 'Đội mũ', x: 1, y: 2, w: 0.82 },
    { k: 'kt', loai: 'dau', chu: 'Đi học', x: 0.5, y: 3, w: 0.6 },
  ],
  noi: [
    { a: 'bd', b: 'h' },
    { a: 'h', b: 'd', ra: 'l', qua: [[0, 1]], chu: 'Đúng' },
    { a: 'h', b: 's', ra: 'p', qua: [[1, 1]], chu: 'Sai' },
    { a: 'd', b: 'kt', vao: 'l', qua: [[0, 3]] },
    { a: 's', b: 'kt', vao: 'p', qua: [[1, 3]] },
  ],
}
function reNhanh(troi: number): Canh[] {
  const mua = troi === 0
  const c = (muc: number, dang: string, truoc: string, nhan: string, chu: string): Canh => ({ ...nen, loai: 'mua', robot: XUAT_PHAT, troi, muc, vui: muc === 2 ? 'cuoi' : 'vui', phu: { soDo: { so: SO_DO_MUA, dang, truoc } }, nhan, chu })
  return [
    c(0, 'bd', '', 'Bắt đầu', 'Bạn nhỏ chuẩn bị đi học, nhìn ra cửa sổ.'),
    c(0, 'h', 'bd', 'Hỏi', 'Hình thoi là chỗ kiểm tra điều kiện: trời có mưa không?'),
    mua ? c(1, 'd', 'h', 'Đúng', 'Đúng là trời mưa, đi theo nhánh Đúng: mặc áo mưa.') : c(1, 's', 'h', 'Sai', 'Trời không mưa, đi theo nhánh Sai: đội mũ.'),
    c(2, 'kt', mua ? 'd' : 's', 'Đi học', 'Mỗi lần chỉ đi một nhánh, rồi hai nhánh gặp lại nhau. Đó là cấu trúc rẽ nhánh.'),
  ]
}
export const SO_DO_LAP: SoDoKhoi = {
  cot: 2,
  hang: 4,
  khoi: [
    { k: 'bd', loai: 'dau', chu: 'Bắt đầu', x: 0, y: 0, w: 0.6 },
    { k: 'h', loai: 'hoi', chu: 'Phía trước là tường?', x: 0, y: 1, w: 0.98 },
    { k: 't', loai: 'viec', chu: 'Tiến 1 ô', x: 1, y: 2, w: 0.7 },
    { k: 'kt', loai: 'dau', chu: 'Dừng lại', x: 0, y: 3, w: 0.6 },
  ],
  noi: [
    { a: 'bd', b: 'h' },
    { a: 'h', b: 'kt', chu: 'Đúng' },
    { a: 'h', b: 't', ra: 'p', qua: [[1, 1]], chu: 'Sai' },
    { a: 't', b: 'h', ra: 'p', vao: 't', qua: [[1.44, 2], [1.44, 0.45], [0, 0.45]] },
  ],
}
function lap(xa: number): Canh[] {
  const tuong = 1 + xa
  let v: ViTri = { x: 0, y: 2, huong: 1 }
  const vet: [number, number][] = [[0, 2]]
  const c = (dang: string, truoc: string, nhan: string, chu: string, vui: Canh['vui'] = 'vui'): Canh => ({ ...nen, loai: 'tuong', co: false, tuong, robot: v, vet: [...vet], vui, phu: { soDo: { so: SO_DO_LAP, dang, truoc } }, nhan, chu })
  const kq = [c('bd', '', 'Bắt đầu', 'Robot không biết trước bức tường cách bao xa. Nó phải vừa đi vừa hỏi.')]
  for (let k = 0; ; k++) {
    const dung = v.x + 1 === tuong
    kq.push(c('h', k ? 't' : 'bd', dung ? 'Đúng' : 'Sai', dung ? (k ? 'Phía trước là tường: điều kiện đúng, thoát khỏi vòng lặp.' : 'Sát tường ngay từ đầu, robot không tiến ô nào.') : 'Phía trước chưa phải tường, đi vào vòng lặp.'))
    if (dung) break
    v = lamLenh(v, 'tien')
    vet.push([v.x, v.y])
    kq.push(c('t', 'h', `Lần ${k + 1}`, 'Tiến 1 ô, rồi mũi tên quay ngược về câu hỏi.'))
  }
  kq.push(c('kt', 'h', 'Dừng lại', `Robot đã tiến ${xa} ô. Cùng một thuật toán mà tường gần hay xa đều đúng: đó là cấu trúc lặp.`, 'cuoi'))
  return kq
}
export const BO_THE: BoThe = {
  hoi: 'Việc này có cấu trúc nào?',
  gio: ['Tuần tự', 'Rẽ nhánh', 'Lặp'],
  the: [
    { ten: 'Rửa tay, lấy bát, xới cơm', hinh: 'tayChi', gio: 0, vi: 'ba việc làm lần lượt, mỗi việc một lần.', goi: 'Có điều kiện nào không? Có việc nào làm lại không?' },
    { ten: 'Nếu đèn đỏ thì dừng lại', hinh: 'denGiaoThong', gio: 1, vi: 'có điều kiện thì mới làm.', goi: 'Chú ý chữ "nếu".' },
    { ten: 'Đánh răng đến khi răng sạch', hinh: 'giot', gio: 2, vi: 'một động tác làm đi làm lại cho tới khi đạt điều kiện.', goi: 'Có việc nào được làm nhiều lần không?' },
    { ten: 'Trời lạnh thì mặc áo ấm, không thì mặc áo mỏng', hinh: 'nhietKe', gio: 1, vi: 'chọn một trong hai việc tùy điều kiện.', goi: 'Bạn làm cả hai việc hay chỉ một?' },
    { ten: 'Cô gọi tên từng bạn tới hết danh sách', hinh: 'nhom', gio: 2, vi: 'việc gọi tên lặp lại với từng bạn.', goi: 'Cô gọi tên bao nhiêu lần?' },
    { ten: 'Mở vở, ghi ngày, ghi tên bài', hinh: 'sach', gio: 0, vi: 'làm xong việc này mới tới việc kia.', goi: 'Có điều kiện nào không? Có việc nào làm lại không?' },
  ],
}
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 4 ? moChoi<Canh>(BO_THE, p) : moKe([() => tuanTu(p.thuTu === 1), soDoDi, () => reNhanh(p.troi), () => lap(p.xa)][p.buoc]()))
export const CHU = { mua: 'Áo mưa', mu: 'Mũ' }
