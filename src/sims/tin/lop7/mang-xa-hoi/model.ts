// Model: bài đăng lan qua mạng bạn bè (duyệt theo từng vòng), chọn kênh trao đổi, ứng xử, thời gian một ngày. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 4 "Mạng xã hội và một số kênh trao đổi thông tin trên Internet" (trang 18–22) và Bài 5 "Ứng xử trên mạng" (trang 23–27). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): mạng chỉ có mười hai bạn; ai chia sẻ thì mọi bạn của người đó đều đọc được ở vòng sau.
// Cách chia giờ trong ngày do bài tự đặt để minh họa, không phải số liệu khảo sát.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BAN: readonly (readonly number[])[] = [
  [1, 2, 3], [0, 4, 5], [0, 5, 6], [0, 6, 7], [1, 8], [1, 2, 8, 9], [2, 3, 9, 10], [3, 10], [4, 5, 11], [5, 6, 11], [6, 7, 11], [8, 9, 10],
]
/** Vòng mà mỗi bạn đọc được bài: 0 là người đăng; −1 là không đọc được. */
export function vongDoc(chia: boolean): number[] {
  const v: number[] = BAN.map((_, i) => (i === 0 ? 0 : -1))
  let ria = [0]
  for (let k = 1; ria.length; k++) {
    const sau = ria.flatMap((i) => BAN[i]).filter((j, n, ds) => v[j] < 0 && ds.indexOf(j) === n)
    sau.forEach((j) => (v[j] = k))
    ria = chia ? sau : []
  }
  return v
}
export interface PhanNgay {
  ten: string
  gio: number
}
/** Một ngày 24 giờ. Giờ lên mạng lấy dần vào: chơi và gia đình, rồi học bài, rồi giấc ngủ. */
export function motNgay(gio: number): PhanNgay[] {
  const co = { ngu: 9, truong: 5, an: 3, choi: 4, hoc: 3 }
  let can = gio
  for (const k of ['choi', 'hoc', 'ngu'] as const) {
    const lay = Math.min(can, co[k])
    co[k] -= lay
    can -= lay
  }
  return [
    { ten: 'Ngủ', gio: co.ngu }, { ten: 'Ở trường', gio: co.truong }, { ten: 'Ăn, tắm', gio: co.an },
    { ten: 'Học bài', gio: co.hoc }, { ten: 'Chơi, gia đình', gio: co.choi }, { ten: 'Lên mạng', gio },
  ]
}
export interface Canh extends LoiKe {
  loai: 'lan' | 'ngay'
  /** Vòng lan truyền đang xem. */
  vong: number
  doc: number[]
  xoa: boolean
  gio: number
}
function lan(chia: boolean): Canh[] {
  const doc = vongDoc(chia)
  const toi = Math.max(...doc)
  const dem = (k: number) => doc.filter((v) => v >= 0 && v <= k).length - 1
  const n = { loai: 'lan' as const, doc, xoa: false, gio: 0 }
  const kq: Canh[] = [{ ...n, vong: 0, nhan: 'Đăng bài', chu: 'An đăng một bài viết. Trên mạng xã hội, bạn bè của An sẽ thấy.' }]
  for (let k = 1; k <= toi; k++) kq.push({ ...n, vong: k, nhan: `Vòng ${k}`, chu: k === 1 ? `${dem(1)} người bạn của An đọc được.` : `Họ chia sẻ tiếp: thêm ${dem(k) - dem(k - 1)} người, tổng cộng ${dem(k)} người đã đọc.` })
  kq.push({ ...n, vong: toi, xoa: true, nhan: 'An xóa bài', chu: chia ? 'An xóa bài gốc, nhưng các bản đã chia sẻ vẫn còn. Hãy nghĩ kĩ trước khi đăng!' : 'Không ai chia sẻ nên bài gần như biến mất. Nhưng ai đó vẫn có thể đã chụp lại.' })
  return kq
}
function ngay(gio: number): Canh {
  const d = motNgay(gio)
  const lay = (t: string) => d.find((x) => x.ten === t)!.gio
  const chu = gio === 0 ? 'Không lên mạng: còn trọn 4 giờ chơi và trò chuyện với gia đình.' : gio <= 2 ? `Còn ${lay('Chơi, gia đình')} giờ chơi và trò chuyện với gia đình. Vẫn cân bằng.` : lay('Chơi, gia đình') > 0 ? `Giờ chơi và gia đình chỉ còn ${lay('Chơi, gia đình')} giờ.` : lay('Học bài') > 0 ? `Hết giờ chơi với gia đình, giờ học bài còn ${lay('Học bài')} giờ.` : `Không còn giờ học bài${lay('Ngủ') < 9 ? `, giấc ngủ chỉ còn ${lay('Ngủ')} giờ. Sức khỏe sẽ sa sút` : ''}.`
  return { loai: 'ngay', vong: 0, doc: [], xoa: false, gio, nhan: gio <= 2 ? 'Cân bằng' : gio <= 4 ? 'Hơi nhiều' : 'Quá nhiều', chu }
}
export const BO_KENH: BoThe = {
  hoi: 'Việc này nên dùng kênh nào?',
  gio: ['Thư điện tử', 'Gọi video', 'Nhắn tin nhóm', 'Diễn đàn'],
  the: [
    { ten: 'Nộp bài tập có kèm tệp cho cô', hinh: 'vanBan', gio: 0, vi: 'có chủ đề, kèm được tệp, dễ tìm lại sau này.', goi: 'Cần kèm tệp và lưu lại lâu dài.' },
    { ten: 'Bà muốn nhìn thấy mặt cháu', hinh: 'nguoi', gio: 1, vi: 'vừa nghe vừa nhìn thấy nhau ngay lúc đó.', goi: 'Bà muốn nhìn thấy cháu.' },
    { ten: 'Báo gấp cho cả tổ: đổi giờ tập', hinh: 'dongHo', gio: 2, vi: 'cả tổ nhận được cùng lúc và trả lời nhanh.', goi: 'Cần nhanh, và nhiều người cùng nhận.' },
    { ten: 'Hỏi cách trồng lan, ai biết thì trả lời', hinh: 'cayXanh', gio: 3, vi: 'nhiều người không quen cũng vào trao đổi theo chủ đề.', goi: 'Bạn chưa biết ai có câu trả lời.' },
  ],
}
export const BO_UNG_XU: BoThe = {
  hoi: 'Cư xử như vậy nên hay không nên?',
  gio: ['Nên', 'Không nên'],
  the: [
    { ten: 'Đăng ảnh chế giễu bạn cùng lớp', hinh: 'anh', gio: 1, vi: 'bạn bị tổn thương. Đó là bắt nạt qua mạng.', goi: 'Nếu người trong ảnh là mình thì sao?' },
    { ten: 'Hỏi bạn trước khi đăng ảnh chung', hinh: 'mayAnh', gio: 0, vi: 'tôn trọng quyền riêng tư của người khác.', goi: 'Bạn có vui khi được hỏi ý kiến không?' },
    { ten: 'Chia sẻ tin giật gân chưa rõ thật giả', hinh: 'bao', gio: 1, vi: 'tin sai lan rất nhanh và khó thu hồi.', goi: 'Nếu tin đó sai thì sao?' },
    { ten: 'Dùng lời lẽ lịch sự, viết có dấu', hinh: 'hopChat', gio: 0, vi: 'người đọc hiểu đúng và thấy được tôn trọng.', goi: 'Người nhận sẽ thấy thế nào?' },
    { ten: 'Đóng ngay trang có nội dung xấu, kể với bố mẹ', hinh: 'deny', gio: 0, vi: 'người lớn sẽ giúp bạn chặn trang đó.', goi: 'Giữ kín một mình có tốt hơn không?' },
    { ten: 'Dùng tên và ảnh của người khác lập tài khoản', hinh: 'matKhau', gio: 1, vi: 'giả mạo người khác là sai và vi phạm pháp luật.', goi: 'Người đó có đồng ý không?' },
  ],
}
export const CHU = { an: 'An', bai: 'Bài gốc' }
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 1 ? moChoi<Canh>(BO_KENH, p) : p.buoc === 2 ? moChoi<Canh>(BO_UNG_XU, p) : moKe(p.buoc === 0 ? lan(p.chia === 1) : [ngay(p.gio)]))
