import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-do-hoa-vecto',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '12–15' },
  hinh: 'do-hoa-vecto',
  chuaDuyet: true,
  title: 'Đồ họa vectơ',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Phóng to bao nhiêu cũng nét, ghép hai hình thành hình mới, uốn đường cong bằng cách kéo hai điểm chỉ hướng.',
  params: [
    { key: 'phong', label: 'Phóng to', unit: 'lần', min: 1, max: 16, step: 1, default: 3 },
    { key: 'phep', label: 'Phép ghép', min: 0, max: 3, step: 1, default: 0, luaChon: ['Hợp (Union)', 'Hiệu (Difference)', 'Giao (Intersection)', 'Hiệu đối xứng (Exclusion)'] },
    { key: 'lech', label: 'Khoảng cách hai hình', unit: '%', min: 0, max: 120, step: 5, default: 55 },
    { key: 'x1', label: 'Điểm chỉ hướng P1, ngang', min: 0, max: 100, step: 1, default: 25 },
    { key: 'y1', label: 'Điểm chỉ hướng P1, dọc', min: 0, max: 100, step: 1, default: 92 },
    { key: 'x2', label: 'Điểm chỉ hướng P2, ngang', min: 0, max: 100, step: 1, default: 75 },
    { key: 'y2', label: 'Điểm chỉ hướng P2, dọc', min: 0, max: 100, step: 1, default: 92 },
    { key: 'to', label: 'Màu tô', min: 0, max: 3, step: 1, default: 1, luaChon: ['Không màu', 'Màu đồng nhất', 'Chuyển sắc thẳng', 'Chuyển sắc từ tâm'] },
    { key: 'net', label: 'Độ dày nét', min: 0, max: 12, step: 1, default: 3 },
    { key: 'duc', label: 'Độ đục (Opacity)', unit: '%', min: 0, max: 100, step: 5, default: 100 },
  ],
  cacBuoc: [
    { ten: 'Phóng to', hoi: 'Phóng to 16 lần, hình bên nào bị răng cưa?', thamSo: ['phong'] },
    { ten: 'Màu và nét', hoi: 'Độ đục giảm thì nhìn thấy gì phía sau?', thamSo: ['to', 'net', 'duc'] },
    { ten: 'Ghép hình', hoi: 'Phép nào cho ra hình trăng khuyết?', thamSo: ['phep', 'lech'] },
    { ten: 'Đường cong', hoi: 'Kéo P1 và P2 trên hình. Đường cong có đi qua hai điểm đó không?', thamSo: ['x1', 'y1', 'x2', 'y2'] },
  ],
  cauHoiGoiY: ['Vì sao logo của một công ty nên vẽ bằng đồ họa vectơ?', 'Ảnh chụp phong cảnh có nên lưu dạng vectơ không?'],
}
