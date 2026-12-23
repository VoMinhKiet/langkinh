import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-tro-choi-trinh-chieu',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '3', dinhHuong: 'ungdung', chuyenDe: 3 },
  hinh: 'tro-choi-trinh-chieu',
  chuaDuyet: true,
  title: 'Trò chơi đố vui trong bài trình chiếu',
  chuDe: 'Chuyên đề: phần mềm trình chiếu',
  tomTat: 'Biến vài trang chiếu thành trò chơi: bấm thẻ nào thẻ đó lật, chọn sai thì sang trang khác, và bịt lối tắt để không ai thắng nhờ bấm bừa.',
  params: [
    { key: 'trigger', label: 'Mỗi thẻ có nút kích hoạt riêng', min: 0, max: 1, step: 1, default: 0, luaChon: ['Không', 'Có'] },
    { key: 'bam', label: 'Người chơi bấm thẻ', min: 0, max: 2, step: 1, default: 1, luaChon: ['A', 'B', 'C'] },
    { key: 'chon', label: 'Lần đầu chọn', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đáp án sai', 'Đáp án đúng'] },
    { key: 've', label: 'Trang Sai có nút quay lại', min: 0, max: 1, step: 1, default: 1, luaChon: ['Không', 'Có'] },
    { key: 'khoa', label: 'Bấm ra ngoài nút', min: 0, max: 1, step: 1, default: 0, luaChon: ['Vẫn sang trang', 'Đã tắt'] },
  ],
  cacBuoc: [
    { ten: 'Bấm đâu, lật đó', hoi: 'Bấm thẻ B mà thẻ A lại lật. Vì sao?', thamSo: ['trigger', 'bam'] },
    { ten: 'Đường đi giữa các trang', hoi: 'Chọn sai thì đi đâu, và làm sao quay lại?', thamSo: ['chon', 've'] },
    { ten: 'Bịt lối tắt', hoi: 'Không biết đáp án, có cách nào vẫn tới trang Đúng không?', thamSo: ['khoa'] },
  ],
  cauHoiGoiY: ['Thêm một câu hỏi nữa thì cần thêm mấy trang, mấy liên kết?', 'Có trang nào vào được mà không ra được không?'],
}
