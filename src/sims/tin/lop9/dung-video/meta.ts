import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-dung-video',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '9b–13b' },
  hinh: 'dung-video',
  chuaDuyet: true,
  title: 'Dựng video',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Xếp ảnh, chữ và nhạc lên dòng thời gian rồi bấm chạy: mỗi giây video là những gì nằm dưới vạch đỏ.',
  params: [
    { key: 'a', label: 'Cảnh 1: Trồng cây', unit: 's', min: 1, max: 5, step: 1, default: 3 },
    { key: 'b', label: 'Cảnh 2: Tưới nước', unit: 's', min: 1, max: 5, step: 1, default: 2 },
    { key: 'c', label: 'Cảnh 3: Cả nhóm', unit: 's', min: 1, max: 5, step: 1, default: 3 },
    { key: 'nhac', label: 'Bản nhạc dài', unit: 's', min: 1, max: 15, step: 1, default: 6 },
    { key: 'fps', label: 'Số ảnh mỗi giây', min: 1, max: 12, step: 1, default: 4 },
    { key: 'pg', label: 'Chất lượng khi xuất', min: 0, max: 2, step: 1, default: 1, luaChon: ['480p', '720p', '1080p'] },
    { key: 'phut', label: 'Video dài', unit: 'phút', min: 1, max: 10, step: 1, default: 3, nhap: { min: 0.1, max: 180, digits: 1 } },
  ],
  cacBuoc: [
    { ten: 'Hoạt hình', hoi: 'Mười hai ảnh tĩnh nối nhau. Mỗi giây chiếu nhiều ảnh hơn thì video dài hay ngắn?', thamSo: ['fps'] },
    { ten: 'Dòng thời gian', hoi: 'Nhạc ngắn hơn hình thì đoạn cuối video ra sao?', thamSo: ['a', 'b', 'c', 'nhac'] },
    { ten: 'Xuất video', hoi: 'Tăng chất lượng thì tệp nặng thêm bao nhiêu lần?', thamSo: ['pg', 'phut'] },
  ],
  cauHoiGoiY: ['Vì sao phải viết kịch bản trước khi dựng video?', 'Gửi cho bạn tệp dự án mà không gửi ảnh, bạn có xem được video không?'],
}
