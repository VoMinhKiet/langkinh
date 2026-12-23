import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-chuong-trinh',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '17' },
  hinh: 'chuong-trinh',
  chuaDuyet: true,
  title: 'Chương trình máy tính',
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Ghép các khối lệnh để chú mèo hỏi, tính tiền bán thiệp, rồi vẽ hình trên sân khấu.',
  params: [
    { key: 'n', label: 'Số tấm thiệp gõ vào', min: 1, max: 60, step: 1, default: 25, nhap: { min: 0, max: 1000, digits: 0 } },
    { key: 'gia', label: 'Giá một tấm (nghìn đồng)', min: 1, max: 20, step: 1, default: 8, nhap: { min: 0, max: 500, digits: 0 } },
    { key: 'canh', label: 'Số lần lặp', min: 1, max: 6, step: 1, default: 4 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Tính tiền', hoi: 'Đâu là đầu vào, đâu là đầu ra của chương trình này?', thamSo: ['n', 'gia'] },
    { ten: 'Rẽ nhánh', hoi: 'Bán được bao nhiêu tấm thì chú mèo nói "Đủ rồi"?', thamSo: ['n', 'gia'] },
    { ten: 'Vẽ hình', hoi: 'Lặp mấy lần thì vẽ xong hình vuông? Lặp 6 lần thì sao?', thamSo: ['canh'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Máy tính có hiểu được sơ đồ khối bạn vẽ trên giấy không?', 'Đổi số tấm thiệp thì phải sửa chương trình không?'],
}
