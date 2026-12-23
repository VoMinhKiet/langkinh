import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-tuong-quan',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '14', dinhHuong: 'ungdung', chuyenDe: 3 },
  hinh: 'tuong-quan',
  chuaDuyet: true,
  title: 'Tương quan: hai cột số có đi cùng nhau không',
  chuDe: 'Chuyên đề: phân tích dữ liệu bằng bảng tính',
  tomTat: 'Chấm từng cặp số lên đồ thị, chia bốn góc để tính hệ số r. Kéo một điểm lạ xem r đổi ra sao, rồi gặp hai việc đi cùng nhau mà không việc nào gây ra việc nào.',
  params: [
    { key: 'bo', label: 'Cặp dữ liệu', min: 0, max: 2, step: 1, default: 0, luaChon: ['Giờ ôn và điểm', 'Giờ lướt mạng và điểm', 'Số đôi giày và điểm'] },
    { key: 'xLa', label: 'Điểm lạ: giá trị ngang', min: 0, max: 10, step: 0.5, default: 9 },
    { key: 'yLa', label: 'Điểm lạ: giá trị dọc', min: 0, max: 10, step: 0.5, default: 1 },
    { key: 'xem', label: 'Nguyên nhân chung', min: 0, max: 1, step: 1, default: 1, luaChon: ['Chưa xét', 'Có xét'] },
  ],
  cacBuoc: [
    { ten: 'Chấm điểm', hoi: 'Các chấm đi lên, đi xuống hay tản mát?', thamSo: ['bo'] },
    { ten: 'Bốn góc', hoi: 'Chấm nằm ở góc nào thì kéo r lên, góc nào kéo r xuống?', thamSo: ['bo'] },
    { ten: 'Một điểm lạ', hoi: 'Kéo chấm đỏ đi khắp nơi, r đổi nhiều cỡ nào?', thamSo: ['xLa', 'yLa'] },
    { ten: 'Không phải nguyên nhân', hoi: 'Ngày bán nhiều kem cũng là ngày nhiều người đi bơi. Kem làm người ta đi bơi?', thamSo: ['xem'] },
  ],
  cauHoiGoiY: ['Đảo thứ tự một cột mà giữ nguyên cột kia thì r còn đúng không?', 'Có 3 cặp số thì tin được r tới đâu?'],
}
