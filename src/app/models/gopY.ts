// Form "Góp ý": câu hỏi, câu trả lời và cách đóng gói để gửi. Thuần TS, viewmodels/useGopY.ts lo việc gửi.
// Câu trả lời vào một Google Form. Các ý và mã ô ở đây PHẢI trùng từng chữ với form đó: ý lạ thì Google từ chối
// cả lượt gửi mà app không biết được. Muốn đổi ý nào thì đổi trong Google Form trước, rồi sửa ở đây.

export const LINK_GUI = 'https://docs.google.com/forms/d/e/1FAIpQLSfGtcZUbGiI9DpDwdvk43kjGwDZVz-N8iBrl7AlaX85fzGFxg/formResponse'

/** Mức độ thích. `tia` là số tia sáng Lăng tỏa ra: càng thích càng nhiều màu. */
export const MUC_THICH = [
  { ten: 'Chán', tia: 1 },
  { ten: 'Tạm', tia: 2 },
  { ten: 'Được', tia: 3 },
  { ten: 'Thích', tia: 5 },
  { ten: 'Mê luôn', tia: 7 },
] as const
export type MucThich = (typeof MUC_THICH)[number]['ten']

export interface NhomY {
  id: 'thich' | 'vuong' | 'che'
  cauHoi: string
  /** Tên ô trong Google Form. */
  o: string
  y: readonly string[]
}
export const NHOM_Y: readonly NhomY[] = [
  { id: 'thich', cauHoi: 'Bạn thích gì?', o: 'entry.1393568214', y: ['Hình vẽ đẹp', 'Tự tay kéo, chỉnh', 'Giải thích dễ hiểu', 'Phản ứng hóa học', 'Vẽ đồ thị', 'Nhân vật Lăng'] },
  { id: 'vuong', cauHoi: 'Bạn vướng gì?', o: 'entry.1024051851', y: ['Khó tìm bài', 'Không biết bấm đâu', 'Giải thích khó hiểu', 'Chạy chậm, giật', 'Thiếu bài cần học', 'Có chỗ sai'] },
  { id: 'che', cauHoi: 'Giao diện chưa ổn ở điểm nào?', o: 'entry.1954438205', y: ['Rối mắt', 'Chữ nhỏ', 'Màu gắt', 'Nút khó bấm', 'Chật trên điện thoại', 'Chuyển động nhiều quá', 'Hơi trẻ con'] },
]
const O_MUC = 'entry.1604761189'
const O_NHAN = 'entry.2032149573'
export const NHAN_DAI_NHAT = 1000

export interface TraLoi {
  muc: MucThich | null
  /** Các ý đã chọn ở cả ba nhóm, theo thứ tự bấm. */
  y: readonly string[]
  nhan: string
}
export const TRA_LOI_TRONG: TraLoi = { muc: null, y: [], nhan: '' }

/** Bấm một ý: chưa chọn thì chọn, chọn rồi thì bỏ. */
export const doiY = (t: TraLoi, y: string): TraLoi => ({ ...t, y: t.y.includes(y) ? t.y.filter((x) => x !== y) : [...t.y, y] })

/** Ô tự viết xin lời chê: lời khen đã có nét mặt và nhóm "Bạn thích gì?" lo. */
export const HOI_CHE = 'Điều bạn thấy tệ nhất ở Lăng Kính?'
const HOI_CHUNG = 'Nhất là giao diện và trải nghiệm khi dùng. Cứ chê thậm tệ vào nhé!'
const HOI_RIENG: Record<string, string> = {
  'Có chỗ sai': 'Sai ở bài nào, chỗ nào?',
  'Thiếu bài cần học': 'Bạn cần bài nào, lớp mấy?',
  'Giải thích khó hiểu': 'Bài nào khó hiểu?',
}
/** Câu gợi trong ô viết: hỏi rõ thêm về ý vừa chọn, nếu ý đó cần chi tiết mới sửa được. */
export const cauGoi = (t: TraLoi): string => HOI_RIENG[t.y.findLast((y) => y in HOI_RIENG) ?? ''] ?? HOI_CHUNG

/** Đóng gói câu trả lời theo tên ô của Google Form. Phải có mức thích, ô không trả lời thì bỏ qua. */
export function dongGoi(t: TraLoi): URLSearchParams | null {
  if (t.muc === null) return null
  const goi = new URLSearchParams([[O_MUC, t.muc]])
  for (const n of NHOM_Y) for (const y of n.y) if (t.y.includes(y)) goi.append(n.o, y)
  const nhan = t.nhan.trim().slice(0, NHAN_DAI_NHAT)
  if (nhan) goi.append(O_NHAN, nhan)
  return goi
}
