// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'toan10-ham-so-bac-hai',
  title: 'Hàm số bậc hai và đồ thị parabol',
  mon: 'toan',
  lop: 10,
  sgk: { bai: '16, 17' },
  chuDe: 'Hàm số, đồ thị và ứng dụng',
  tomTat: 'Ném bóng vào rổ: đường bay của bóng là một phần parabol. Kéo đỉnh, chỉnh a, b, c rồi đọc đồ thị đầy đủ.',
  hinh: 'parabol',
  chuaDuyet: true,
  params: [
    { key: 'a', label: 'Hệ số a', min: -3, max: 3, step: 0.5, default: 1, live: true, nhap: { min: -100, max: 100 } },
    { key: 'b', label: 'Hệ số b', min: -6, max: 6, step: 0.5, default: -2, live: true, nhap: { min: -100, max: 100 } },
    { key: 'c', label: 'Hệ số c', min: -6, max: 6, step: 0.5, default: -3, live: true, nhap: { min: -100, max: 100 } },
    { key: 'x0', label: 'Hoành độ điểm M', min: -6, max: 6, step: 0.5, default: 2, live: true, nhap: { min: -100, max: 100 } },
    { key: 'dinhX', label: 'Đỉnh cách tay ném', unit: 'm', min: 1.5, max: 3.5, step: 0.1, default: 2.2 },
    { key: 'dinhY', label: 'Đỉnh cao', unit: 'm', min: 2.2, max: 6, step: 0.1, default: 3.8 },
    { key: 'd', label: 'M cách trục đối xứng', unit: 'm', min: 0, max: 3, step: 0.1, default: 1.5, live: true },
    { key: 'aNem', label: 'Hệ số a', min: -1, max: 0.3, step: 0.1, default: -0.3 },
    { key: 'bNem', label: 'Hệ số b', min: 0, max: 4, step: 0.1, default: 1.2 },
    { key: 'cNem', label: 'Hệ số c', min: 1, max: 3, step: 0.1, default: 2 },
  ],
  cacBuoc: [
    { ten: 'Ném bóng', hoi: 'Kéo đỉnh của đường bay sao cho bóng vào rổ. Đường bóng đi có hình gì?', thamSo: ['dinhX', 'dinhY'] },
    { ten: 'Đối xứng', hoi: 'Kéo M dọc theo đường bay. M′ ở bên kia trục cao bằng bao nhiêu?', thamSo: ['d', 'dinhX'], dat: { dinhX: 3 } },
    { ten: 'Số a, b, c', hoi: 'Chỉnh a, b, c để bóng vào rổ. Mỗi số làm đường bay đổi thế nào? Thử cho a dương xem.', thamSo: ['aNem', 'bNem', 'cNem'] },
    { ten: 'Đồ thị', hoi: 'Đây là cả parabol trên hệ trục. Đổi dấu của a thì bề lõm quay về phía nào?', thamSo: ['a', 'b', 'c', 'x0'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Đổi dấu của a: bề lõm của parabol quay về phía nào? Khi |a| lớn hơn thì parabol hẹp lại hay rộng ra?',
    'Chỉ kéo c: đồ thị di chuyển thế nào? Đỉnh có dịch sang trái hay phải không?',
    'Tìm giá trị c để parabol chỉ chạm trục hoành tại đúng một điểm. Lúc đó Δ bằng bao nhiêu?',
  ],
}
