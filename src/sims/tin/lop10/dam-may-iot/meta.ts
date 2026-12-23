import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-dam-may-iot',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '2, 7, 8' },
  hinh: 'dam-may-iot',
  chuaDuyet: true,
  title: 'Mạng, đám mây và vạn vật kết nối',
  chuDe: 'Mạng máy tính và Internet',
  tomTat: 'Bản in chạy trong nhà, trang web đi vòng quanh thế giới, còn chiếc quạt thì tự bật khi trời nóng.',
  params: [
    { key: 'viec', label: 'Lan muốn', min: 0, max: 1, step: 1, default: 1, luaChon: ['In bài ở máy in trong nhà', 'Mở một trang web'] },
    { key: 'mh', label: 'Cách làm', min: 0, max: 3, step: 1, default: 3, luaChon: ['Tự làm hết', 'Thuê hạ tầng (IaaS)', 'Thuê nền tảng (PaaS)', 'Thuê phần mềm (SaaS)'] },
    { key: 'nd', label: 'Nhiệt độ phòng', unit: '°C', min: 15, max: 40, step: 1, default: 33 },
    { key: 'as', label: 'Ánh sáng', unit: '%', min: 0, max: 100, step: 5, default: 20 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'LAN và Internet', hoi: 'Khi in bài, dữ liệu có đi ra khỏi nhà không?', thamSo: ['viec'] },
    { ten: 'Đám mây', hoi: 'Phần nào bạn lo, phần nào nhà cung cấp lo?', thamSo: ['mh'] },
    { ten: 'Ngôi nhà IoT', hoi: 'Ai bật quạt khi trời nóng?', thamSo: ['nd', 'as'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Nhà bạn có thiết bị nào vẫn chạy được khi mất Internet nhưng còn Wi-Fi?', 'Lưu ảnh trên đám mây thì ảnh nằm ở đâu?'],
}
