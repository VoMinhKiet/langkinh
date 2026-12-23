import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-thiet-bi-vao-ra',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '1' },
  hinh: 'thiet-bi-vao-ra',
  chuaDuyet: true,
  title: 'Thiết bị vào và thiết bị ra',
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Theo dữ liệu đi từ ngón tay, giọng nói vào máy rồi ra màn hình, loa, máy in; cắm dây đúng cổng.',
  params: [
    { key: 'viec', label: 'Bạn đang làm gì', min: 0, max: 3, step: 1, default: 0, luaChon: ['Gõ chữ A', 'Thu âm rồi nghe lại', 'Quét tranh rồi in ra', 'Vẽ trên màn hình cảm ứng'] },
    { key: 'day', label: 'Đầu dây đang cầm', min: 0, max: 3, step: 1, default: 0, luaChon: ['Chuột (USB)', 'Màn hình (HDMI)', 'Dây mạng', 'Tai nghe'] },
    { key: 'cong', label: 'Cắm vào cổng', min: 0, max: 4, step: 1, default: 0, luaChon: ['Chưa cắm', 'Cổng 1', 'Cổng 2', 'Cổng 3', 'Cổng 4'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Vào và ra', hoi: 'Thiết bị nào đưa dữ liệu vào, thiết bị nào đưa dữ liệu ra?', thamSo: ['viec'] },
    { ten: 'Cắm đúng cổng', hoi: 'Nhìn hình dạng đầu dây rồi bấm vào cổng có hình giống như vậy.', thamSo: ['day', 'cong'] },
    { ten: 'Xếp thiết bị', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'An toàn', hoi: 'Việc này nên làm hay không nên làm?', thamSo: [] },
  ],
  cauHoiGoiY: ['Có máy tính nào không có bàn phím và chuột không?', 'Vì sao các cổng cắm có hình dạng khác nhau?'],
}
