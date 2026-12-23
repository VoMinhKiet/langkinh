import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-thiet-ke-web',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '23–28', dinhHuong: 'ungdung' },
  hinh: 'thiet-ke-web',
  chuaDuyet: true,
  title: 'Dựng trang web: đầu, thân, chân',
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Lắp từng phần của một trang web, đi lại trên cây trang con, rồi tự bấm trả lời một biểu mẫu và xem biểu đồ đổi theo.',
  params: [
    { key: 'de', label: 'Chủ đề trang web', min: 0, max: 2, step: 1, default: 0, luaChon: ['Câu lạc bộ đọc sách', 'Vườn rau của trường', 'Cứu hộ mèo'] },
    { key: 'dich', label: 'Muốn tới trang', min: 1, max: 7, step: 1, default: 5 },
    { key: 'tl', label: 'Câu trả lời của bạn', min: 0, max: 2, step: 1, default: 0, live: true, luaChon: ['Ý thứ nhất', 'Ý thứ hai', 'Ý thứ ba'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Lắp trang', hoi: 'Phần nào của trang giúp khách biết đây là trang gì?', thamSo: ['de'] },
    { ten: 'Cây trang', hoi: 'Bấm vào một trang con. Từ trang chủ tới đó mất mấy lần bấm?', thamSo: ['de', 'dich'] },
    { ten: 'Biểu mẫu', hoi: 'Bấm chọn một ý. Biểu đồ kết quả đổi thế nào?', thamSo: ['de', 'tl'] },
    { ten: 'Phần nào?', hoi: 'Thứ này nên đặt ở phần nào của trang?', thamSo: [] },
  ],
  cauHoiGoiY: ['Trang web bạn hay xem có thanh điều hướng nằm ở đâu?', 'nếu làm trang web cho lớp mình, bạn sẽ có những trang con nào?'],
}
