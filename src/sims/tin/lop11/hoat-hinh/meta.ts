import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-hoat-hinh',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '6–10', dinhHuong: 'ungdung', chuyenDe: 2 },
  hinh: 'hoat-hinh',
  chuaDuyet: true,
  title: 'Phim hoạt hình: vẽ ít mà chuyển động nhiều',
  chuDe: 'Chuyên đề: phần mềm làm phim hoạt hình',
  tomTat: 'Chia truyện thành ba phần, vẽ vài khung khóa rồi để máy chen khung ở giữa. Khung thưa hay dày quyết định quả bóng chạy nhanh hay chậm.',
  params: [
    { key: 'thieu', label: 'Bảng phân cảnh', min: 0, max: 1, step: 1, default: 1, luaChon: ['Đủ ba phần', 'Bỏ phần giữa'] },
    { key: 'chen', label: 'Số khung chen giữa', unit: 'khung', min: 1, max: 11, step: 1, default: 5 },
    { key: 'nhip', label: 'Nhịp chuyển động', min: 0, max: 2, step: 1, default: 1, luaChon: ['Đều', 'Nhanh dần', 'Chậm dần'] },
    { key: 'cao', label: 'Bóng nảy cao', unit: 'ô', min: 0, max: 6, step: 0.5, default: 4 },
  ],
  cacBuoc: [
    { ten: 'Phân cảnh', hoi: 'Bỏ phần giữa đi thì người xem có hiểu truyện không?', thamSo: ['thieu'] },
    { ten: 'Khóa và chen', hoi: 'Chỉ vẽ khung đầu và khung cuối, các khung ở giữa lấy đâu ra?', thamSo: ['chen'] },
    { ten: 'Nhanh, chậm dần', hoi: 'Khung thưa ra thì bóng chạy nhanh hơn hay chậm hơn?', thamSo: ['nhip', 'chen'] },
    { ten: 'Tự làm cú nảy', hoi: 'Kéo đỉnh cú nảy lên cao, các khung khác đổi theo thế nào?', thamSo: ['cao', 'chen', 'nhip'] },
  ],
  cauHoiGoiY: ['Vì sao quả bóng rơi thì nhanh dần, còn khi nảy lên thì chậm dần?', 'Muốn cảnh dài gấp đôi mà không nhanh hơn thì thêm khung ở đâu?'],
}
