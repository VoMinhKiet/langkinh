import type { ParamDef, SimMeta } from '../../../../engine/models/types.ts'

/** Tám hàng điểm ảnh, mỗi hàng một byte: hình trái tim. */
const TIM = [0b01100110, 0b11111111, 0b11111111, 0b11111111, 0b01111110, 0b00111100, 0b00011000, 0b00000000]
const hang = (i: number): ParamDef => ({ key: `h${i}`, label: `Hàng điểm ảnh ${i + 1}`, min: 0, max: 255, step: 1, default: TIM[i] })

export const meta: SimMeta = {
  id: 'tin6-day-bit',
  title: 'Thông tin trong máy tính: dãy bit',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '3' },
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Trái là 0, phải là 1: chỉ hai kí hiệu mà máy tính ghi được số, tranh và cả bộ phim.',
  hinh: 'day-bit-6',
  chuaDuyet: true,
  coSan: true,
  params: [
    { key: 'so', label: 'Con số cần tìm', min: 0, max: 7, step: 1, default: 5 },
    { key: 'the', label: 'Dung lượng thẻ nhớ', min: 0, max: 4, step: 1, default: 2, luaChon: ['8 GB', '16 GB', '32 GB', '64 GB', '128 GB'] },
    { key: 'anh', label: 'Cỡ một tấm ảnh', unit: 'MB', min: 1, max: 12, step: 1, default: 4, nhap: { min: 1, max: 1024, digits: 0 } },
    ...TIM.map((_, i) => hang(i)),
  ],
  cacBuoc: [
    { ten: 'Trái hay phải', hoi: 'Bấm chọn một con số khác. Dãy bit của nó là gì?', thamSo: ['so'] },
    { ten: 'Bức tranh', hoi: 'Bấm vào từng ô để tự vẽ. Dãy bit bên cạnh đổi thế nào?', thamSo: [] },
    { ten: 'Đơn vị đo', hoi: 'Mỗi bậc thang lớn gấp bậc dưới bao nhiêu lần?', thamSo: [] },
    { ten: 'Thẻ nhớ', hoi: 'Đổi thẻ to gấp đôi thì chứa thêm được bao nhiêu ảnh?', thamSo: ['the', 'anh'] },
  ],
  cauHoiGoiY: [
    'Có 4 bit thì viết được bao nhiêu dãy khác nhau?',
    'Vì sao người ta dùng hệ số 1 024 mà không phải 1 000?',
  ],
}
