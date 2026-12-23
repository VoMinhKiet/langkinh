import type { SimMeta } from '../../../../engine/models/types.ts'

const o = (i: number, macDinh: number) => ({ key: `v${i}`, label: `Hàng ${i}`, min: 0, max: 50, step: 1, default: macDinh, nhap: { min: 0, max: 999, digits: 0 } })

export const meta: SimMeta = {
  id: 'tin8-bieu-do',
  title: 'Trình bày dữ liệu bằng biểu đồ',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '7' },
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Bảng số biến thành cột, đường gấp khúc hoặc hình tròn. Kéo đỉnh cột để đổi số liệu.',
  hinh: 'bieu-do',
  chuaDuyet: true,
  params: [
    { key: 'loai', label: 'Loại biểu đồ', min: 0, max: 2, step: 1, default: 0, luaChon: ['Biểu đồ cột', 'Biểu đồ đoạn thẳng', 'Biểu đồ hình tròn'] },
    { key: 'de', label: 'Bảng dữ liệu', min: 0, max: 1, step: 1, default: 0, luaChon: ['Chủ đề Tin học yêu thích', 'Số lượt mượn sách mỗi tháng'] },
    o(1, 12),
    o(2, 18),
    o(3, 6),
    o(4, 24),
    o(5, 15),
  ],
  cacBuoc: [
    { ten: 'Cột', hoi: 'Nhìn bảng hay nhìn cột thì tìm ra chủ đề được thích nhất nhanh hơn?', thamSo: [], dat: { loai: 0, de: 0 } },
    { ten: 'Đoạn thẳng', hoi: 'Đường đi lên, đi xuống cho biết điều gì?', thamSo: [], dat: { loai: 1, de: 1 } },
    { ten: 'Hình tròn', hoi: 'Cả hình tròn ứng với bao nhiêu phần trăm?', thamSo: [], dat: { loai: 2, de: 0 } },
    { ten: 'Chọn loại', hoi: 'Đổi loại biểu đồ: loại nào hợp với bảng này, loại nào không?', thamSo: ['de', 'loai'], dat: { loai: 2, de: 1 } },
    { ten: 'Tự thử', hoi: 'Kéo đỉnh các cột trên hình. Bảng số bên cạnh đổi theo ra sao?', thamSo: ['loai', 'de', 'v1', 'v2', 'v3', 'v4', 'v5'], dat: { loai: 0, de: 0 } },
  ],
  cauHoiGoiY: [
    'Biểu đồ thiếu tên trục thì người xem có hiểu không?',
    'Vì sao biểu đồ tròn không nên có quá nhiều phần?',
  ],
}
