// Model: tự kiểm tra lời nhắn theo bốn nguyên tắc ứng xử nhân văn, tin giả lan theo từng lượt chia sẻ. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 6 "Giao tiếp và ứng xử trong không gian mạng". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): phản ứng của bạn là ví dụ; mỗi người chia sẻ cho đúng 3 người mới và chỉ xét 3 lượt.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { gui: 0, lan: 1, choiUu: 2, choiNen: 3 }
/** Bốn nguyên tắc ứng xử nhân văn, viết thành câu tự hỏi. */
export const TU_HOI: readonly { ten: string; hoi: string; dat: string; chua: string }[] = [
  { ten: 'Tôn trọng', hoi: 'Có tôn trọng bạn không?', dat: 'Lời này coi trọng bạn và ý kiến của bạn.', chua: 'Lời này coi thường bạn.' },
  { ten: 'Lịch sự', hoi: 'Lời nói có lịch sự không?', dat: 'Từ ngữ đúng mực.', chua: 'Từ ngữ nặng nề. Đọc trên màn hình còn thấy nặng hơn.' },
  { ten: 'Thấu hiểu', hoi: 'Có hiểu bạn đang thấy sao không?', dat: 'Lời này nghĩ tới cảm giác của bạn.', chua: 'Bạn không thấy mình được quan tâm.' },
  { ten: 'Hỗ trợ', hoi: 'Có giúp được gì cho bạn không?', dat: 'Lời này có một cách giúp cụ thể.', chua: 'Đọc xong, bạn vẫn không biết phải làm gì.' },
]
/** Cách trả lời nào đạt nguyên tắc nào. */
export const DAT: readonly (readonly boolean[])[] = [[false, false, false, false], [true, true, false, false], [true, true, true, true]]
export const TINH_HUONG: readonly { ban: string; tra: readonly string[]; dap: readonly string[] }[] = [
  { ban: 'Mình mới thu bài hát này!', tra: ['Dở quá, xóa đi!', 'Ừ, mình nghe rồi.', 'Bạn hát tình cảm ghê! Để mình chỉ chỗ lấy hơi nhé.'], dap: ['Mình không hát nữa...', 'Ừ...', 'Cảm ơn bạn! Mình thử ngay.'] },
  { ban: 'Mình bị 4 điểm Toán rồi...', tra: ['Dễ thế mà cũng sai!', 'Ừ, mình biết rồi.', 'Chắc bạn buồn lắm. Chiều nay mình học cùng nhé!'], dap: ['Biết thế mình không kể...', 'Ừ...', 'Cảm ơn bạn! Mình đỡ buồn rồi.'] },
  { ban: 'Mình thích đi bảo tàng hơn.', tra: ['Ý kiến vớ vẩn!', 'Mình thì thích đi biển.', 'Bảo tàng hay đấy! Mình thích biển, cả lớp bình chọn nhé?'], dap: ['Thôi, mình không góp ý nữa...', 'Vậy à...', 'Hay đó! Mình bình chọn đi.'] },
]
export const KET = ['Lời gửi đi rồi rất khó lấy lại. Viết lại cho tử tế trước khi bấm Gửi nhé.', 'Không sai, nhưng bạn thấy mình bị bỏ mặc. Thêm một câu quan tâm sẽ khác hẳn.', 'Đủ bốn điều. Sau màn hình cũng là một người đang có cảm xúc.']
export const CHU = { em: 'Mình', ban: 'Người bạn', dinh: 'Định gửi', luot: ['Mình', 'Lượt 1', 'Lượt 2', 'Lượt 3'], tin: 'Đã nhận tin giả', dung: 'Đã kiểm chứng, dừng lại', chua: 'Không nhận' }
export interface Canh extends LoiKe {
  loai: 'gui' | 'lan'
  /** Cảnh trò chuyện: lời bạn, lời mình, lời bạn đáp; `bay`: tin đang tới bạn; `net`: 0 bình thường, 1 vui, 2 buồn. */
  ban?: string
  em?: string
  dap?: string
  bay?: boolean
  net?: number
  /** Cảnh tin lan: đã xong bao nhiêu lượt; ai đã dừng. */
  luot?: number
  chan?: number
  phu?: PhuKe
}
function keGui(p: Params): Canh[] {
  const th = TINH_HUONG[p.th]
  const dat = DAT[p.tra]
  const phu = (n: number): PhuKe => ({ bang: { dau: ['Tự hỏi trước khi gửi', 'Đạt?'], hang: TU_HOI.map((t, i) => [t.hoi, i >= n ? '...' : dat[i] ? '✓ Có' : '✗ Chưa']), dang: n - 1 } })
  const c = { loai: 'gui' as const, ban: th.ban }
  return [
    { ...c, nhan: 'Bạn nhắn', chu: 'Một người bạn vừa nhắn tới. Trả lời thế nào đây?', phu: phu(0) },
    { ...c, em: th.tra[p.tra], nhan: 'Khoan gửi', chu: 'Câu này mới gõ xong. Dừng một chút, tự hỏi bốn điều đã.', phu: phu(0) },
    ...TU_HOI.map((t, i): Canh => ({ ...c, em: th.tra[p.tra], nhan: `${t.ten}?`, chu: dat[i] ? t.dat : t.chua, phu: phu(i + 1) })),
    { ...c, em: th.tra[p.tra], dap: th.dap[p.tra], bay: true, net: [2, 0, 1][p.tra], nhan: 'Nếu gửi đi', chu: KET[p.tra], phu: phu(4) },
  ]
}
export const MOI = 3
export const SO_LUOT = 3
/** Nút thứ `i` của lượt `l` (lượt 0 là bạn). 'tin': nhận tin và chia sẻ tiếp; 'dung': nhận tin nhưng kiểm chứng rồi dừng; 'chua': không nhận. */
export function trangThai(l: number, i: number, chan: number): 'tin' | 'dung' | 'chua' {
  if (chan === 3) return l === 0 ? 'dung' : 'chua'
  if (l === 0) return 'tin'
  const dung = chan === 2 || (chan === 1 && Math.floor(i / MOI ** (l - 1)) === 0)
  return !dung ? 'tin' : l === 1 ? 'dung' : 'chua'
}
/** Số người mới nhận tin ở lượt l. */
export const nhanLuot = (l: number, chan: number): number => Array.from({ length: MOI ** l }, (_, i) => trangThai(l, i, chan)).filter((t) => t !== 'chua').length
function keLan(p: Params): Canh[] {
  const c = { loai: 'lan' as const, chan: p.chan }
  const moi = [1, 2, 3].map((l) => nhanLuot(l, p.chan))
  const tong = [0, 1, 2].map((i) => moi.slice(0, i + 1).reduce((a, b) => a + b, 0))
  const phu = (n: number): PhuKe => ({ bang: { dau: ['Lượt', 'Mới nhận', 'Tổng'], hang: moi.map((m, i) => [String(i + 1), i < n ? String(m) : '...', i < n ? String(tong[i]) : '...']), dang: n - 1 } })
  const dau: Canh = { ...c, luot: 0, nhan: 'Tin giả', chu: 'Có tin nhắn tới: "Mai cả thành phố nghỉ học". Chưa biết đúng hay sai.', phu: phu(0) }
  if (p.chan === 3) return [dau, { ...c, luot: 3, nhan: 'Dừng ngay', chu: 'Hỏi lại cô giáo: tin sai. Mình không chia sẻ nên không ai nhận tin giả từ mình.', phu: phu(3) }]
  const lan = [
    'Mình chia sẻ ngay cho 3 người bạn.',
    ['Mỗi bạn lại chia sẻ cho 3 người mới: thêm 9 người.', 'Một bạn kiểm chứng rồi dừng. Hai bạn kia chia sẻ tiếp: thêm 6 người.', 'Cả ba bạn đều kiểm chứng rồi dừng. Tin không lan thêm.'][p.chan],
    ['Thêm 27 người nữa, mà mới chỉ qua ba lượt.', 'Thêm 18 người. Cả nhánh của bạn đã dừng không ai nhận tin giả.', 'Không còn ai để lan tiếp.'][p.chan],
  ]
  return [
    dau,
    ...lan.map((chu, i): Canh => ({ ...c, luot: i + 1, nhan: CHU.luot[i + 1], chu, phu: phu(i + 1) })),
    { ...c, luot: 3, nhan: `${tong[2]} người`, chu: ['Từ một lần bấm chia sẻ, 39 người nhận tin giả. Kiểm chứng rồi hãy chia sẻ.', 'Một người dừng lại đã bớt được 12 người nhận tin giả.', 'Vẫn có 3 người nhận tin giả từ mình. Tốt nhất là dừng ngay từ đầu.'][p.chan], phu: phu(3) },
  ]
}
export const BO_UU: BoThe = {
  hoi: 'Đây là ưu điểm hay nhược điểm của giao tiếp qua mạng?',
  gio: ['Ưu điểm', 'Nhược điểm'],
  the: [
    { ten: 'Gọi cho bà ở quê lúc nào cũng được', hinh: 'dongHo', gio: 0, vi: 'thuận tiện, không cần ở cùng một nơi.', goi: 'Bà ở xa mà vẫn trò chuyện được.' },
    { ten: 'Không thấy nét mặt nên hiểu lầm', hinh: 'hopChat', gio: 1, vi: 'tin nhắn thiếu nét mặt, giọng nói, cử chỉ.', goi: 'Đọc chữ có biết bạn đang đùa hay giận không?' },
    { ten: 'Họp nhóm khỏi tốn tiền xe', hinh: 'tien', gio: 0, vi: 'tiết kiệm thời gian và chi phí đi lại.', goi: 'Ở nhà mà vẫn họp được.' },
    { ten: 'Bị lấy trộm tài khoản', hinh: 'matKhau', gio: 1, vi: 'có nguy cơ mất an toàn và lộ thông tin riêng.', goi: 'Gặp mặt trực tiếp có bị trộm tài khoản không?' },
    { ten: 'Quen bạn ở nước khác', hinh: 'quaCau', gio: 0, vi: 'mở rộng kết nối ra khắp thế giới.', goi: 'Không có mạng thì có dễ quen không?' },
    { ten: 'Mất mạng, đang nói thì đứt', hinh: 'wifi', gio: 1, vi: 'cuộc trò chuyện phụ thuộc vào thiết bị và đường truyền.', goi: 'Nói chuyện trực tiếp có bị mất sóng không?' },
  ],
}
export const BO_NEN: BoThe = {
  hoi: 'Trên mạng, việc này nên hay không nên làm?',
  gio: ['Nên làm', 'Không nên'],
  the: [
    { ten: 'Đọc hết bài rồi mới bình luận', hinh: 'vanBan', gio: 0, vi: 'hiểu đúng ý người viết thì mới góp ý đúng.', goi: 'Chưa đọc hết thì có dễ hiểu lầm không?' },
    { ten: 'Đăng ảnh bạn mà không hỏi', hinh: 'anh', gio: 1, vi: 'phải tôn trọng quyền riêng tư, hỏi bạn trước.', goi: 'Nếu là ảnh của mình thì mình có thích không?' },
    { ten: 'Rủ nhau chê bai một bạn', hinh: 'nhom', gio: 1, vi: 'đó là tấn công cá nhân, là bắt nạt trên mạng.', goi: 'Người bị chê sẽ thấy thế nào?' },
    { ten: 'Bình tĩnh khi bị trêu chọc', hinh: 'traiTim', gio: 0, vi: 'không đáp trả nặng lời; chặn, lưu lại và nhờ người lớn.', goi: 'Cãi lại thì chuyện nhỏ đi hay to ra?' },
    { ten: 'Xem lại nguồn tin rồi mới chia sẻ', hinh: 'timKiem', gio: 0, vi: 'tránh lan tin sai cho nhiều người.', goi: 'Nhớ lại tin giả đã lan ra bao nhiêu người.' },
    { ten: 'Chê giọng nói vùng khác', hinh: 'loa', gio: 1, vi: 'đó là phân biệt, làm người khác tổn thương.', goi: 'Mỗi vùng có một giọng nói riêng.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc >= BUOC.choiUu) return moChoi<Canh>(p.buoc === BUOC.choiUu ? BO_UU : BO_NEN, p)
  return moKe<Canh>(p.buoc === BUOC.gui ? keGui(p) : keLan(p))
}
