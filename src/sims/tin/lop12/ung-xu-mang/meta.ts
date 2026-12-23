import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-ung-xu-mang',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '6' },
  hinh: 'ung-xu-mang',
  chuaDuyet: true,
  title: 'Ứng xử trên mạng: nghĩ rồi hãy gửi',
  chuDe: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
  tomTat: 'Thử ba cách trả lời một tin nhắn và xem bạn mình vui hay buồn. Rồi xem một tin giả lan ra bao nhiêu người nếu không ai dừng lại.',
  params: [
    { key: 'th', label: 'Tình huống', min: 0, max: 2, step: 1, default: 0, luaChon: ['Bạn khoe bài hát', 'Bạn bị điểm kém', 'Bạn khác ý kiến'] },
    { key: 'tra', label: 'Câu trả lời', min: 0, max: 2, step: 1, default: 0, luaChon: ['Buột miệng chê', 'Lịch sự, hờ hững', 'Lịch sự, thấu hiểu'] },
    { key: 'chan', label: 'Ai dừng để kiểm chứng?', min: 0, max: 3, step: 1, default: 0, luaChon: ['Không ai dừng', 'Một bạn dừng', 'Cả ba bạn dừng', 'Mình dừng'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Trước khi gửi', hoi: 'Câu trả lời nào làm bạn vui và được giúp?', thamSo: ['th', 'tra'] },
    { ten: 'Tin lan', hoi: 'Ai dừng lại thì chặn được tin giả nhiều nhất?', thamSo: ['chan'] },
    { ten: 'Được, mất', hoi: 'Đây là ưu điểm hay nhược điểm của giao tiếp qua mạng?', thamSo: [] },
    { ten: 'Nên không', hoi: 'Việc này nên hay không nên làm?', thamSo: [] },
  ],
  cauHoiGoiY: ['Có câu nào ta dám viết trên mạng nhưng không dám nói trước mặt người khác?', 'Đã bao giờ bạn chia sẻ một tin rồi mới biết là tin sai chưa?'],
}
