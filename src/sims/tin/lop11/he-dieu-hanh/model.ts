// Model: vai trò trung gian của hệ điều hành, chia lượt CPU, các loại phần mềm và giấy phép GNU GPL. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 1 "Hệ điều hành" (trang 5–9), Bài 2 "Thực hành sử dụng hệ điều hành" (10–14), Bài 3 "Phần mềm nguồn mở và phần mềm chạy trên Internet" (15–20). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): CPU một nhân, mỗi chương trình cần đúng 3 lượt, các lượt dài bằng nhau và chia xoay vòng.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { lop: 0, daNhiem: 1, loai: 2, gpl: 3 }
export const VIEC = [
  { ung: 'Soạn thảo', hinhUng: 'vanBan', may: 'Máy in', hinhMay: 'mayIn', nho: 'In giúp trang này', xong: 'Bài văn đã in xong.' },
  { ung: 'Nghe nhạc', hinhUng: 'nhac', may: 'Loa', hinhMay: 'loa', nho: 'Phát giúp bài này', xong: 'Nhạc đã vang lên.' },
  { ung: 'Chỉnh ảnh', hinhUng: 'anh', may: 'Ổ đĩa', hinhMay: 'oCung', nho: 'Lưu giúp ảnh này', xong: 'Ảnh đã nằm trong ổ đĩa.' },
] as const
export const CT = [{ ten: 'Nghe nhạc', hinh: 'nhac' }, { ten: 'Soạn thảo', hinh: 'vanBan' }, { ten: 'Tìm kiếm', hinh: 'timKiem' }, { ten: 'Trò chơi', hinh: 'troChoi' }] as const
/** Số lượt CPU mỗi chương trình cần. */
export const SO_LUOT = 3
export const CHU = { hdh: 'Hệ điều hành', em: 'Bạn', cpu: 'CPU', luot: 'Các lượt CPU:', ma: 'Mã nguồn', gpl: 'Giấy phép GPL', an: 'An', binh: 'Bình', chi: 'Chi', sua: 'Mã đã sửa', kin: 'Mã bị giấu', lenh: 'Lệnh điều khiển' }
export interface Canh extends LoiKe {
  loai: 'lop' | 'cpu' | 'gpl'
  i: number
  /** Chương trình đang giữ CPU, −1 là chưa ai. */
  dang?: number
  /** Số lượt đã có của từng chương trình, và thứ tự các lượt. */
  da?: readonly number[]
  day?: readonly number[]
}
/** Chia lượt xoay vòng: chương trình nào được chạy ở từng lượt. */
export const chiaLuot = (n: number): number[] => Array.from({ length: n * SO_LUOT }, (_, i) => i % n)
export const BO_THE: BoThe = {
  hoi: 'Phần mềm này thuộc loại nào?',
  gio: ['Thương mại nguồn đóng', 'Nguồn mở', 'Chạy trên Internet'],
  the: [
    { ten: 'Microsoft Office cài trên máy', hinh: 'vanBan', gio: 0, vi: 'phải mua, và không được xem mã nguồn.', goi: 'Có phải mua không? Có được xem mã không?' },
    { ten: 'LibreOffice', hinh: 'bieuDo', gio: 1, vi: 'mã nguồn công khai, ai cũng được dùng và sửa.', goi: 'Bộ văn phòng này công khai mã nguồn.' },
    { ten: 'Google Docs', hinh: 'mayTroi', gio: 2, vi: 'mở bằng trình duyệt, không cần cài vào máy.', goi: 'Có phải cài vào máy không?' },
    { ten: 'Linux', hinh: 'cpu', gio: 1, vi: 'hệ điều hành nguồn mở do cộng đồng cùng phát triển.', goi: 'Hệ điều hành này do cộng đồng cùng viết.' },
    { ten: 'Gmail', hinh: 'email', gio: 2, vi: 'phần mềm nằm ở máy chủ, bạn chỉ cần trình duyệt.', goi: 'Phần mềm thư này chạy ở đâu?' },
    { ten: 'GIMP', hinh: 'anh', gio: 1, vi: 'phần mềm chỉnh ảnh nguồn mở, có thể thay Photoshop.', goi: 'Mã nguồn của nó công khai.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.loai) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === BUOC.lop) {
    const v = VIEC[p.viec]
    return moKe<Canh>(([
      ['Bốn tầng', 'Bạn, ứng dụng, hệ điều hành và phần cứng. Lời nhờ phải đi lần lượt qua từng tầng.'],
      ['Bạn bấm nút', `Bạn ra lệnh trong phần mềm ${v.ung}.`],
      ['Ứng dụng nhờ', `${v.ung} không tự điều khiển ${v.may.toLowerCase()}. Nó nhờ hệ điều hành.`],
      ['Giao việc', `Hệ điều hành biết cách điều khiển ${v.may.toLowerCase()}, nên ra lệnh cho thiết bị.`],
      ['Xong', `${v.xong} Đổi thiết bị khác thì ứng dụng cũng không phải viết lại.`],
    ] as const).map(([nhan, chu], i) => ({ loai: 'lop', i, nhan, chu })))
  }
  if (p.buoc === BUOC.daNhiem) {
    const day = chiaLuot(p.n)
    return moKe<Canh>(Array.from({ length: day.length + 1 }, (_, i): Canh => {
      const dang = i ? day[i - 1] : -1
      const da = CT.slice(0, p.n).map((_, k) => day.slice(0, i).filter((x) => x === k).length)
      return {
        loai: 'cpu', i, dang, da, day: day.slice(0, i), nhan: i === 0 ? 'Một CPU' : i === day.length ? 'Đủ lượt' : `Lượt ${i}`,
        chu: i === 0 ? (p.n > 1 ? `Có ${p.n} chương trình cùng muốn chạy. Hệ điều hành chia lượt cho từng chương trình.` : 'Chỉ mở một chương trình thì nó được dùng CPU suốt.')
          : i === day.length ? 'Mỗi lượt chỉ dài vài phần nghìn giây, nên ta tưởng chúng chạy cùng một lúc.' : `${CT[dang].ten} được dùng CPU một lát${p.n > 1 ? ', các chương trình khác chờ.' : '.'}`,
      }
    }))
  }
  return moKe<Canh>(([
    ['An chia sẻ', 'An viết phần mềm và mở mã nguồn, kèm giấy phép GNU GPL.'],
    ['Được dùng', 'Bình được tải về, đọc mã, sao chép và chia sẻ lại cho người khác.'],
    ['Được sửa', 'Bình sửa cho hay hơn. Bình ghi rõ phần đã sửa và tên tác giả gốc.'],
    p.dong ? ['Vi phạm', 'Bình giấu mã nguồn khi phát hành: trái giấy phép GPL. Phần mềm sửa cũng phải mở mã.'] : ['Phát hành', 'Bản sửa cũng mang giấy phép GPL, tức là vẫn phải mở mã nguồn.'],
    p.dong ? ['Đường cụt', 'Chi không đọc được mã nên không thể sửa tiếp. Vì vậy GPL cấm giấu mã.'] : ['Lan tiếp', 'Chi lại đọc, sửa và chia sẻ tiếp. Phần mềm cứ thế tốt dần lên.'],
  ] as [string, string][]).map(([nhan, chu], i) => ({ loai: 'gpl', i, nhan, chu })))
}
