// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'hh10-toc-do-phan-ung',
  title: 'Tốc độ phản ứng và va chạm hiệu quả',
  mon: 'hoahoc',
  lop: 10,
  sgk: { bai: '19' },
  chuDe: 'Tốc độ phản ứng',
  tomTat: 'Thả viên sủi vào cốc nóng và cốc lạnh, bẻ nhỏ viên sủi, rồi nhìn thật gần các hạt va chạm để hiểu vì sao phản ứng nhanh hay chậm.',
  hinh: 'va-cham-hat',
  chuaDuyet: true,
  params: [
    { key: 'nA', label: 'Số hạt A', min: 10, max: 150, step: 10, default: 60, nhap: { min: 1, max: 200, digits: 0 } },
    { key: 'nB', label: 'Số hạt B', min: 10, max: 150, step: 10, default: 60, nhap: { min: 1, max: 200, digits: 0 } },
    { key: 'nhietDo', label: 'Nhiệt độ', unit: '°C', min: 5, max: 45, step: 5, default: 25, nhap: { min: 5, max: 45, digits: 1 } },
    { key: 'xucTac', label: 'Chất xúc tác', min: 0, max: 1, step: 1, default: 0, luaChon: ['Không có', 'Có'] },
    { key: 'nghien', label: 'Viên sủi', min: 0, max: 2, step: 1, default: 0, luaChon: ['Để nguyên viên', 'Bẻ làm 8 miếng', 'Nghiền thành 64 mẩu'] },
  ],
  cacBuoc: [
    { ten: 'Nóng, lạnh', hoi: 'Hai viên sủi giống hệt nhau, một cốc nước thường, một cốc nước nóng. Viên nào tan hết trước?', thamSo: ['nhietDo'], dat: { nhietDo: 45 } },
    { ten: 'Bẻ nhỏ', hoi: 'Nước ở hai cốc như nhau. Vì sao viên sủi bẻ nhỏ lại tan nhanh hơn?', thamSo: ['nghien'], dat: { nghien: 1 } },
    { ten: 'Va chạm', hoi: 'Có phải lần nào A chạm B cũng tạo ra C không? Thử tăng nhiệt độ hoặc thêm chất xúc tác.', thamSo: ['nhietDo', 'xucTac'], dat: { nA: 15, nB: 15 } },
    { ten: 'Nồng độ', hoi: 'Tăng gấp đôi số hạt A. Trong 5 giây đầu, số hạt C tạo ra nhiều hơn khoảng mấy lần?', thamSo: ['nA', 'nB', 'nhietDo', 'xucTac'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Có phải va chạm nào giữa A và B cũng tạo ra sản phẩm không? So sánh hai số "Va chạm" và "Va chạm hiệu quả".',
    'Tăng gấp đôi số hạt A: trong 5 giây đầu, sản phẩm tạo ra nhiều hơn khoảng mấy lần?',
    'Vì sao đường biểu diễn số hạt sản phẩm dốc lúc đầu rồi thoải dần?',
  ],
}
