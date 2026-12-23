import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-thong-tin-so',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '2–4' },
  hinh: 'thong-tin-so',
  chuaDuyet: true,
  title: 'Thông tin số: tin được hay không?',
  chuDe: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
  tomTat: 'Chép ảnh số trăm lần vẫn y nguyên. Vì dễ chép như vậy nên phải biết kiểm chứng và dùng cho đúng.',
  params: [
    { key: 'tin', label: 'Bản tin cần kiểm tra', min: 0, max: 2, step: 1, default: 0, luaChon: ['Uống nước chanh chữa mọi bệnh', 'Lịch thi học kì của trường', 'Cá mập bơi giữa phố'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Sao chép', hoi: 'Sau bốn lần chép, bản nào còn giống bản đầu tiên?', thamSo: [] },
    { ten: 'Nguồn tin', hoi: 'Nguồn nào đáng tin hơn cho việc này?', thamSo: [] },
    { ten: 'Kiểm chứng', hoi: 'Bản tin này qua được mấy câu hỏi?', thamSo: ['tin'] },
    { ten: 'Đạo đức số', hoi: 'Việc này có vi phạm không?', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao tin giả hay có tiêu đề gây sốc?', 'Ảnh trên mạng có phải ai muốn dùng thì dùng không?'],
}
