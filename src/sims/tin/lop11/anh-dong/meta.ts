import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-anh-dong',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '25–31', dinhHuong: 'ungdung' },
  hinh: 'anh-dong',
  chuaDuyet: true,
  title: 'Ảnh in, vùng chọn và ảnh động',
  chuDe: 'Phần mềm chỉnh sửa ảnh và làm phim',
  tomTat: 'Ảnh 3000 điểm in ra to bằng nào? Tô xanh quả táo mà không dính nền? Và xếp vài lớp ảnh thành phim ngắn.',
  params: [
    { key: 'dpi', label: 'Độ phân giải in', unit: 'dpi', min: 50, max: 600, step: 50, default: 300, nhap: { min: 50, max: 1200, digits: 0 } },
    { key: 'px', label: 'Bề ngang ảnh', unit: 'điểm', min: 600, max: 6000, step: 300, default: 3000, nhap: { min: 300, max: 9000, digits: 0 } },
    { key: 'chon', label: 'Vùng chọn', min: 0, max: 2, step: 1, default: 0, luaChon: ['Không chọn gì', 'Chữ nhật', 'Hình tròn'] },
    { key: 'mau', label: 'Đổi sang màu', min: 0, max: 2, step: 1, default: 1, luaChon: ['Đỏ (gốc)', 'Xanh lá', 'Vàng'] },
    { key: 'x', label: 'Cọ nhân bản lấy ở', min: 0, max: 3, step: 1, default: 0, luaChon: ['Bầu trời', 'Bãi cỏ', 'Đám mây', 'Chưa chọn'] },
    { key: 'ms', label: 'Mỗi khung hiện', unit: 'ms', min: 100, max: 1500, step: 100, default: 700, live: true, nhap: { min: 100, max: 3000, digits: 0 } },
    { key: 'so', label: 'Số khung', min: 2, max: 6, step: 1, default: 6, live: true },
  ],
  cacBuoc: [
    { ten: 'Khổ in', hoi: 'Tăng dpi thì ảnh in ra to lên hay nhỏ đi?', thamSo: ['px', 'dpi'] },
    { ten: 'Vùng chọn', hoi: 'Làm sao chỉ đổi màu quả táo?', thamSo: ['chon', 'mau'] },
    { ten: 'Nhân bản', hoi: 'Muốn xóa con chim trên trời thì lấy mẫu ở đâu?', thamSo: ['x'] },
    { ten: 'Ảnh động', hoi: 'Bao nhiêu mili giây mỗi khung thì trông mượt?', thamSo: ['so', 'ms'] },
  ],
  cauHoiGoiY: ['Ảnh chụp màn hình in khổ lớn có bị vỡ không?', 'Ảnh động .gif khác video ở điểm nào?'],
}
