import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-ve-trang-tri',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '1–5', dinhHuong: 'ungdung', chuyenDe: 1 },
  hinh: 've-trang-tri',
  chuaDuyet: true,
  title: 'Hoa văn từ một cánh hoa',
  chuDe: 'Chuyên đề: phần mềm vẽ trang trí',
  tomTat: 'Hai hình tròn chồng nhau cho ra một chiếc lá, nhóm lại rồi xoay đều quanh tâm là thành bông hoa. Tự phối số cánh và độ xòe để có hoa văn riêng.',
  params: [
    { key: 'cach', label: 'Hai tâm cách nhau', unit: 'cm', min: 2, max: 9, step: 0.5, default: 6 },
    { key: 'nhom', label: 'Trước khi nhân bản', min: 0, max: 1, step: 1, default: 0, luaChon: ['Chưa nhóm', 'Đã nhóm'] },
    { key: 'canh', label: 'Số cánh', unit: 'cánh', min: 3, max: 16, step: 1, default: 8 },
    { key: 'xa', label: 'Cánh cách tâm', unit: 'cm', min: 0, max: 6, step: 0.5, default: 2 },
    { key: 'nghieng', label: 'Cánh nghiêng', unit: '°', min: -60, max: 60, step: 5, default: 25 },
  ],
  cacBuoc: [
    { ten: 'Cắt ra chiếc lá', hoi: 'Hai hình tròn chồng lên nhau, phần chung có hình gì?', thamSo: ['cach'] },
    { ten: 'Nhóm rồi mới nhân', hoi: 'Nhân bản chiếc lá mà gân lá không đi theo. Vì sao?', thamSo: ['nhom'] },
    { ten: 'Xoay đều quanh tâm', hoi: 'Muốn đủ số cánh thì mỗi lần xoay bao nhiêu độ?', thamSo: ['canh', 'cach'] },
    { ten: 'Tự phối hoa văn', hoi: 'Kéo cánh trên cùng ra xa hoặc nghiêng đi, hoa văn đổi ra sao?', thamSo: ['canh', 'xa', 'nghieng', 'cach'] },
  ],
  cauHoiGoiY: ['Khi nào các cánh vừa chạm nhau mà không đè lên nhau?', 'Hoa văn 6 cánh và 12 cánh có những trục đối xứng nào?'],
}
