// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-he-nhi-phan-logic',
  title: 'Hệ nhị phân và phép toán lôgic',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '4, 5' },
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Tám bóng đèn biết thức và ngủ viết nên một số. Bấm đèn để đổi số, rồi xem máy cộng và so từng cột.',
  hinh: 'he-nhi-phan',
  chuaDuyet: true,
  params: [
    { key: 'A', label: 'Số A (0–255)', min: 0, max: 255, step: 1, default: 25 },
    { key: 'B', label: 'Số B (0–255)', min: 0, max: 255, step: 1, default: 22 },
    { key: 'phep', label: 'Phép toán lôgic', min: 0, max: 3, step: 1, default: 0, luaChon: ['A AND B', 'A OR B', 'A XOR B', 'NOT A'] },
  ],
  cacBuoc: [
    { ten: 'Dãy đèn', hoi: 'Bấm vào các bóng đèn. Bật những đèn nào thì được số 19?', thamSo: ['A'] },
    { ten: 'Đổi sang nhị phân', hoi: 'Khi nào thì số dư bằng 1?', thamSo: ['A'], dat: { A: 19 } },
    { ten: 'Cộng nhị phân', hoi: 'Vì sao 1 + 1 lại viết 0 và nhớ 1?', thamSo: ['A', 'B'], dat: { A: 25, B: 22 } },
    { ten: 'Phép lôgic', hoi: 'Đổi phép toán: phép nào cho nhiều đèn sáng nhất?', thamSo: ['phep', 'A', 'B'] },
  ],
  cauHoiGoiY: [
    'Tăng số A lên từng đơn vị: đèn ngoài cùng bên phải thay đổi thế nào? Đèn thứ hai thì sao?',
    'Phép AND cho đèn sáng khi nào? So với OR thì khác gì?',
  ],
}
