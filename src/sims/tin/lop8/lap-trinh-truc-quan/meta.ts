import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-lap-trinh-truc-quan',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '12–15' },
  hinh: 'lap-trinh-truc-quan',
  chuaDuyet: true,
  coSan: true,
  title: 'Lập trình trực quan',
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Chú mèo vẽ hình, tính diện tích, chơi đoán số, rồi cùng bạn đi bắt một con bọ trong chương trình.',
  params: [
    { key: 'n', label: 'Số lần lặp', min: 3, max: 12, step: 1, default: 3 },
    { key: 'goc', label: 'Góc quay mỗi lần', unit: '°', min: 30, max: 180, step: 1, default: 120, nhap: { min: 0, max: 360, digits: 0 } },
    { key: 'r', label: 'Bán kính gõ vào', unit: 'cm', min: 1, max: 20, step: 1, default: 5, nhap: { min: 0.1, max: 1000, digits: 1 } },
    { key: 'bi', label: 'Số bí mật', min: 1, max: 30, step: 1, default: 18 },
    { key: 'm', label: 'Cộng từ 1 tới', min: 1, max: 6, step: 1, default: 4 },
    { key: 'ban', label: 'Chương trình', min: 0, max: 1, step: 1, default: 0, luaChon: ['Bản có lỗi', 'Bản đã sửa'] },
  ],
  cacBuoc: [
    { ten: 'Vẽ hình', hoi: 'Quay mấy độ thì vẽ được tam giác đều? Còn ngôi sao 5 cánh?', thamSo: ['n', 'goc'] },
    { ten: 'Biến, biểu thức', hoi: 'Đâu là biến, đâu là hằng trong công thức 3.14 * r * r?', thamSo: ['r'] },
    { ten: 'Đoán số', hoi: 'Vòng lặp này chạy mấy lần? Có biết trước được không?', thamSo: ['bi'] },
    { ten: 'Gỡ lỗi', hoi: 'Cộng từ 1 tới 1 thì bản lỗi vẫn ra đúng. Vậy thử một lần đã đủ chưa?', thamSo: ['m', 'ban'] },
  ],
  cauHoiGoiY: ['Lỗi làm chương trình không chạy và lỗi làm chương trình chạy sai, lỗi nào khó tìm hơn?', 'Vì sao đoán vào số ở giữa thì tìm ra nhanh?'],
}
