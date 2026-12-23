import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-so-do-tu-duy',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '10' },
  hinh: 'so-do-tu-duy',
  chuaDuyet: true,
  title: 'Sơ đồ tư duy',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Từ một chủ đề ở giữa, mọc dần các nhánh lớn, nhánh con để ghi hết ý cho cuốn sổ lưu niệm lớp 6A.',
  params: [
    { key: 'kieu', label: 'Cách ghi', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đoạn văn', 'Sơ đồ tư duy'] },
    { key: 'mo', label: 'Nhánh đang mở', min: 0, max: 15, step: 1, default: 0 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Vẽ dần', hoi: 'Vì sao chủ đề chính nằm ở giữa mà không nằm ở góc giấy?', thamSo: [] },
    { ten: 'So sánh', hoi: 'Lớp đi cắm trại ở đâu? Cách ghi nào giúp bạn tìm ra nhanh hơn?', thamSo: ['kieu'] },
    { ten: 'Bấm mở nhánh', hoi: 'Bấm vào từng nhánh lớn để mở ra các ý nhỏ.', thamSo: [] },
    { ten: 'Xếp ý', hoi: 'Ý này nên nằm ở nhánh nào?', thamSo: [] },
  ],
  cauHoiGoiY: ['Nên viết cả câu hay chỉ viết từ khóa trên nhánh?', 'Vẽ sơ đồ bằng phần mềm có lợi gì hơn vẽ trên giấy?'],
}
