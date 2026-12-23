// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

const KIM_LOAI = ['Kẽm (Zn)', 'Sắt (Fe)', 'Đồng (Cu)', 'Bạc (Ag)'] as const

export const meta: SimMeta = {
  id: 'hh12-pin-dien-hoa',
  title: 'Pin điện hóa: electron thắp đèn',
  mon: 'hoahoc',
  lop: 12,
  sgk: { bai: '15' },
  chuDe: 'Pin điện và điện phân',
  tomTat: 'Lắp một chiếc pin từ kẽm và đồng, theo electron chạy qua dây làm đèn sáng, rồi đổi kim loại để đèn sáng hơn.',
  hinh: 'pin-dien-hoa',
  chuaDuyet: true,
  params: [
    { key: 'day', label: 'Công tắc', min: 0, max: 1, step: 1, default: 1, live: true, luaChon: ['Mở', 'Đóng'] },
    { key: 'cauMuoi', label: 'Cầu muối', min: 0, max: 1, step: 1, default: 1, live: true, luaChon: ['Chưa đặt', 'Đã đặt'] },
    { key: 'trai', label: 'Thanh bên trái', min: 0, max: 3, step: 1, default: 0, live: true, luaChon: KIM_LOAI },
    { key: 'phai', label: 'Thanh bên phải', min: 0, max: 3, step: 1, default: 2, live: true, luaChon: KIM_LOAI },
  ],
  cacBuoc: [
    { ten: 'Lắp pin', hoi: 'Bấm vào công tắc và cầu muối trên hình. Phải có đủ những gì thì đèn mới sáng?', thamSo: ['day', 'cauMuoi'], dat: { day: 0, cauMuoi: 0 } },
    { ten: 'Electron', hoi: 'Electron chạy từ thanh nào sang thanh nào? Thanh nào mòn đi, thanh nào dày lên?', thamSo: ['day'] },
    { ten: 'Cầu muối', hoi: 'Nhìn các ion trong cầu muối chạy về đâu. Rút cầu muối ra thì đèn thế nào?', thamSo: ['cauMuoi'] },
    { ten: 'Đổi thanh', hoi: 'Ghép hai kim loại nào thì đèn sáng nhất? Hai thanh giống nhau thì sao?', thamSo: ['trai', 'phai'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Vì sao electron chọn đi từ kẽm sang đồng mà không đi ngược lại?',
    'Pin dùng lâu thì hết điện. Cái gì đã hết?',
    'Cắm một đinh sắt và một dây đồng vào quả chanh có tạo ra pin không?',
  ],
}
