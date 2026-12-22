// Model: tác động tiêu cực của công nghệ kĩ thuật số, ba câu hỏi trước khi đăng, phân loại hành vi trên mạng. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 4 "Một số vấn đề pháp lí về sử dụng dịch vụ Internet" (trang 15–19). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// SGK nhắc Luật Công nghệ thông tin số 67/2006/QH11 và Nghị định số 72/2013/NĐ-CP. TODO-KIEMTRA: Nghị định 72 đã được thay bằng Nghị định 147/2024/NĐ-CP, cần đối chiếu bản SGK mới nhất.
// GIẢ ĐỊNH (ghi trong content.md): Minh đi ngủ ngay khi thôi chơi và phải dậy lúc 6 giờ. Mức ngủ 8 giờ là mức tối thiểu thường được khuyên cho tuổi 13–18.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const GIO_NGU = 21
export const GIO_DAY = 6
export const DU_NGU = 8
export const nguDuoc = (gio: number): number => 24 - GIO_NGU + GIO_DAY - gio
export const CHU = { choi: 'Chơi', ngu: 'Ngủ', gio: (h: number) => `${h % 24}h` }
export const CAU_HOI = ['Có đúng sự thật không?', 'Có làm hại, xúc phạm ai không?', 'Có quyền đăng không? (bản quyền, xin phép)', 'Đăng, hoặc dừng lại']
interface TinhHuong {
  viec: string
  hinh: 'anh' | 'hopChat' | 'phim' | 'vanBan'
  /** Trả lời từng câu hỏi; câu đầu tiên không đạt thì dừng. */
  tra: readonly { dat: boolean; chu: string }[]
  ket: string
}
export const TINH_HUONG: readonly TinhHuong[] = [
  { viec: 'Ảnh xấu của Khoa', hinh: 'anh', tra: [{ dat: true, chu: 'Ảnh chụp thật, không cắt ghép.' }, { dat: false, chu: 'Khoa sẽ bị trêu chọc, rất buồn.' }], ket: 'Dừng lại. Đăng ảnh để chế giễu người khác là xúc phạm danh dự, nhân phẩm.' },
  { viec: 'Tin đồn trường nghỉ học', hinh: 'hopChat', tra: [{ dat: false, chu: 'Không rõ ai nói, nhà trường không báo.' }], ket: 'Dừng lại. Lan truyền tin sai sự thật là hành vi bị pháp luật cấm.' },
  { viec: 'Phim quay lén ở rạp', hinh: 'phim', tra: [{ dat: true, chu: 'Đúng là bộ phim đang chiếu.' }, { dat: true, chu: 'Không nói xấu cá nhân nào.' }, { dat: false, chu: 'Phim có bản quyền, Minh không được phép.' }], ket: 'Dừng lại. Chia sẻ phim chép lậu là vi phạm quyền tác giả.' },
  { viec: 'Bài thơ Minh tự viết', hinh: 'vanBan', tra: [{ dat: true, chu: 'Thơ của Minh, ghi đúng tên tác giả.' }, { dat: true, chu: 'Thơ tả mùa hè, không chê ai.' }, { dat: true, chu: 'Tác phẩm của chính Minh.' }], ket: 'Đăng thôi! Cả ba câu hỏi đều ổn.' },
]
export interface Canh extends LoiKe {
  loai: 'dem' | 'dang'
  gio?: number
  th?: number
  /** Số câu hỏi đã trả lời; `dung` khi câu cuối không đạt. */
  so?: number
  xong?: boolean
  dat?: boolean
  phu?: PhuKe
}
export const BO_THE: BoThe = {
  hoi: 'Hành vi này thuộc nhóm nào?',
  gio: ['Trái pháp luật', 'Thiếu văn hóa', 'Nên làm'],
  the: [
    { ten: 'Lấy trộm mật khẩu', hinh: 'matKhau', gio: 0, vi: 'xâm nhập trái phép tài khoản của người khác.', goi: 'Việc này có bị pháp luật cấm không?' },
    { ten: 'Ghi nguồn khi trích', hinh: 'lienKet', gio: 2, vi: 'tôn trọng công sức của tác giả.', goi: 'Việc này tôn trọng hay coi thường tác giả?' },
    { ten: 'Nói tục khi bình luận', hinh: 'hopChat', gio: 1, vi: 'lời lẽ thô tục làm xấu môi trường mạng.', goi: 'Đây là chuyện cư xử có lịch sự hay không.' },
    { ten: 'Bán hàng giả trên mạng', hinh: 'tien', gio: 0, vi: 'buôn bán hàng cấm, hàng giả đều bị xử phạt.', goi: 'Bán ngoài chợ còn bị phạt, trên mạng thì sao?' },
    { ten: 'Báo cáo tin lừa đảo', hinh: 'canhBao', gio: 2, vi: 'giúp nhiều người khác khỏi bị lừa.', goi: 'Việc này giúp hay hại mọi người?' },
    { ten: 'Gửi ảnh chế liên tục', hinh: 'anh', gio: 1, vi: 'làm phiền người khác, thiếu tôn trọng.', goi: 'Chưa tới mức bị phạt, nhưng người nhận thấy sao?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 0) {
    const n = nguDuoc(p.gio)
    const so = formatDecimal(n, 1)
    return moKe<Canh>([{ loai: 'dem', gio: p.gio, nhan: n >= DU_NGU ? 'Ngủ đủ' : 'Thiếu ngủ', chu: n >= DU_NGU ? `Minh ngủ được ${so} giờ. Sáng mai tỉnh táo tới lớp.` : `Minh chỉ ngủ ${so} giờ. Mắt mỏi, buồn ngủ trong lớp, khó tập trung học.` }])
  }
  const t = TINH_HUONG[p.th]
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: CAU_HOI, dang } })
  const hong = t.tra.some((x) => !x.dat)
  return moKe<Canh>([
    { loai: 'dang', th: p.th, so: 0, nhan: 'Minh sắp đăng', chu: `${t.viec}. Khoan bấm nút, hãy tự hỏi ba câu.`, phu: phu(0) },
    ...t.tra.map((x, i): Canh => ({ loai: 'dang', th: p.th, so: i + 1, nhan: `Câu hỏi ${i + 1}`, chu: `${CAU_HOI[i].split(' (')[0]} ${x.chu}`, phu: phu(i + 1) })),
    { loai: 'dang', th: p.th, so: t.tra.length, xong: true, dat: !hong, nhan: hong ? 'Dừng lại' : 'Được đăng', chu: t.ket.replace('Dừng lại. ', ''), phu: phu(4) },
  ])
}
