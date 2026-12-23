import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-am-thanh-hinh-anh',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '6' },
  hinh: 'am-thanh-hinh-anh',
  chuaDuyet: true,
  title: 'Âm thanh và hình ảnh thành con số',
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Cắt sóng âm thành bậc thang, trộn ba màu đèn thành mọi màu, và xem ảnh nhẹ đi khi bớt bit.',
  params: [
    { key: 'mau', label: 'Số lần lấy mẫu', min: 4, max: 48, step: 1, default: 12 },
    { key: 'bit', label: 'Số bit mỗi mẫu', min: 1, max: 6, step: 1, default: 3 },
    { key: 'tan', label: 'Tần số lấy mẫu', min: 0, max: 2, step: 1, default: 2, luaChon: ['8 kHz (điện thoại)', '22,05 kHz', '44,1 kHz (đĩa CD)'] },
    { key: 'kenh', label: 'Số kênh', min: 0, max: 1, step: 1, default: 1, luaChon: ['Một kênh', 'Hai kênh (stereo)'] },
    { key: 'giay', label: 'Bài hát dài', unit: 'giây', min: 10, max: 300, step: 10, default: 180, nhap: { min: 1, max: 36000, digits: 0 } },
    { key: 'r', label: 'Đỏ (R)', min: 0, max: 255, step: 1, default: 255, nhap: { min: 0, max: 255, digits: 0 } },
    { key: 'g', label: 'Lục (G)', min: 0, max: 255, step: 1, default: 200, nhap: { min: 0, max: 255, digits: 0 } },
    { key: 'b', label: 'Lam (B)', min: 0, max: 255, step: 1, default: 0, nhap: { min: 0, max: 255, digits: 0 } },
    { key: 'do', label: 'Độ sâu màu', min: 0, max: 2, step: 1, default: 2, luaChon: ['1 bit (đen trắng)', '8 bit (ảnh xám)', '24 bit (ảnh màu)'] },
  ],
  cacBuoc: [
    { ten: 'Lấy mẫu', hoi: 'Tăng số nào thì bậc thang sát sóng thật hơn?', thamSo: ['mau', 'bit'] },
    { ten: 'Dung lượng', hoi: 'Một bài hát 3 phút chưa nén nặng bao nhiêu MB?', thamSo: ['tan', 'kenh', 'giay'] },
    { ten: 'Màu RGB', hoi: 'Màu vàng trộn từ hai đèn nào?', thamSo: ['r', 'g', 'b'] },
    { ten: 'Độ sâu màu', hoi: 'Ảnh đen trắng nhẹ hơn ảnh màu mấy lần?', thamSo: ['do'] },
  ],
  cauHoiGoiY: ['Vì sao giọng nói qua điện thoại nghe khác ngoài đời?', 'Tệp mp3 nhỏ hơn nhiều so với bản thu gốc nhờ đâu?'],
}
