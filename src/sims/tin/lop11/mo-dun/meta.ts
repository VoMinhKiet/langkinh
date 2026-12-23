import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-mo-dun',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '26–31', dinhHuong: 'khmt' },
  hinh: 'mo-dun',
  chuaDuyet: true,
  title: 'Làm mịn dần, mô đun và thư viện',
  chuDe: 'Kĩ thuật lập trình',
  tomTat: 'Việc to thì chia nhỏ, mỗi người một việc. Việc nào hay dùng thì cất vào thư viện để lần sau lấy ra.',
  params: [
    { key: 'doi', label: 'Cửa hàng muốn', min: 0, max: 2, step: 1, default: 0, luaChon: ['Giữ nguyên', 'Xếp tăng dần', 'Chỉ in 2 món đầu'] },
    { key: 'thao', label: 'Thao tác', min: 0, max: 2, step: 1, default: 0, luaChon: ['Chèn vào đầu', 'Xóa node đầu', 'Duyệt và tìm 8'] },
  ],
  cacBuoc: [
    { ten: 'Làm mịn dần', hoi: 'Bước nào đã đủ nhỏ để viết thành lệnh?', thamSo: [] },
    { ten: 'Mô đun', hoi: 'Đổi yêu cầu thì phải sửa mấy mô đun?', thamSo: ['doi'] },
    { ten: 'Thư viện', hoi: 'Hai chương trình cần cùng một hàm. Có phải viết hai lần không?', thamSo: [] },
    { ten: 'Liên kết', hoi: 'Chèn vào đầu có phải dời các phần tử khác không?', thamSo: ['thao'] },
  ],
  cauHoiGoiY: ['Nhóm làm chung một chương trình thì chia việc thế nào?', 'Danh sách liên kết có lấy ngay được phần tử thứ 5 không?'],
}
