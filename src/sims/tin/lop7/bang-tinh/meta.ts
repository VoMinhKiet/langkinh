import type { SimMeta } from '../../../../engine/models/types.ts'

const so = (key: string, label: string, macDinh: number) => ({ key, label, min: 0, max: 30, step: 1, default: macDinh, nhap: { min: 0, max: 9999, digits: 0 } })

export const meta: SimMeta = {
  id: 'tin7-bang-tinh',
  title: 'Bảng tính: ô, công thức và hàm',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '6–10' },
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Dự án Trường học xanh: gõ một công thức, chép xuống các hàng dưới, sửa số là kết quả tự tính lại.',
  hinh: 'bang-tinh',
  chuaDuyet: true,
  params: [
    { key: 'cot', label: 'Cột', min: 0, max: 4, step: 1, default: 2, luaChon: ['A', 'B', 'C', 'D', 'E'] },
    { key: 'hang', label: 'Hàng', min: 1, max: 7, step: 1, default: 5 },
    { key: 'ham', label: 'Hàm', min: 0, max: 4, step: 1, default: 0, luaChon: ['SUM (tổng)', 'AVERAGE (trung bình)', 'MAX (lớn nhất)', 'MIN (nhỏ nhất)', 'COUNT (đếm số)'] },
    so('c4', 'Ô C4: hoa mỗi lớp trồng', 20),
    so('d4', 'Ô D4: số lớp trồng hoa', 7),
    so('c5', 'Ô C5: cây ăn quả mỗi lớp', 2),
    so('d5', 'Ô D5: số lớp trồng cây ăn quả', 5),
    so('c6', 'Ô C6: cây bóng mát mỗi lớp', 1),
    so('d6', 'Ô D6: số lớp trồng cây bóng mát', 6),
  ],
  cacBuoc: [
    { ten: 'Ô tính', hoi: 'Bấm vào một ô bất kì. Địa chỉ của ô ghép từ hai phần nào?', thamSo: ['cot', 'hang'] },
    { ten: 'Công thức', hoi: 'Sửa số ở ô C4 thì ô E4 thay đổi thế nào? Bạn có phải gõ lại không?', thamSo: ['c4', 'd4'] },
    { ten: 'Sao chép', hoi: 'Chép ô E4 xuống ô E5, địa chỉ trong công thức đổi ra sao?', thamSo: [] },
    { ten: 'Hàm', hoi: 'Hàm bỏ qua những ô nào khi tính?', thamSo: ['ham', 'c4', 'c5', 'c6'] },
    { ten: 'Tự thử', hoi: 'Làm sao để tổng số cây ở ô E7 đúng bằng 200?', thamSo: ['c4', 'd4', 'c5', 'd5', 'c6', 'd6'] },
  ],
  cauHoiGoiY: [
    'Vì sao nên gõ =C4*D4 mà không gõ luôn =20*7?',
    'Hàm COUNT đếm được những ô chứa gì?',
  ],
}
