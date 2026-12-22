// Model: ảnh in và ảnh số qua nhiều lần sao chép, các câu hỏi kiểm chứng tin, bộ thẻ về nguồn tin và đạo đức. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 2 "Thông tin trong môi trường số" (trang 10–13), Bài 3 "Thực hành: Khai thác thông tin số" (trang 14–17), Bài 4 "Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số" (trang 18–20). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Các bản tin trong bài do bài tự đặt ra để luyện tập.
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi lần photo, một số ô ảnh bị sai ngẫu nhiên (có hạt giống cố định); ảnh số chép đúng từng bit.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const CO_ANH = 12
/** Khuôn mặt cười 12 × 12, mỗi kí tự một ô: # nét đậm, + tô vàng, . nền. */
export const ANH_GOC = ['....####....', '..##++++##..', '.#++++++++#.', '.#++++++++#.', '#++##++##++#', '#++##++##++#', '#++++++++++#', '#+#++++++#+#', '.#+#++++#+#.', '.#++####++#.', '..##++++##..', '....####....']
export const TOI_DA_LAN = 4
/** Ảnh in sau `lan` lần photo: lần sau sao từ bản lần trước nên lỗi chồng lên nhau. */
export function anhPhoto(lan: number): string[] {
  let x = 41
  const tung = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
  let anh = ANH_GOC.map((d) => [...d])
  for (let k = 0; k < lan; k++) anh = anh.map((d) => d.map((o) => (tung() < 0.11 ? '.+#'[Math.floor(tung() * 3)] : o)))
  return anh.map((d) => d.join(''))
}
export const soOSai = (anh: readonly string[]): number => anh.reduce((t, d, i) => t + [...d].filter((o, j) => o !== ANH_GOC[i][j]).length, 0)

export const CAU_HOI = ['Ai đăng tin?', 'Đăng khi nào?', 'Có bằng chứng không?', 'Nơi khác có đưa tin không?']
export const TIN: { ten: string; tra: [string, boolean][] }[] = [
  { ten: 'Uống nước chanh\nchữa mọi bệnh', tra: [['Tài khoản không tên', false], ['Không ghi ngày', false], ['Chỉ nói "ai cũng bảo thế"', false], ['Báo y tế nói là sai', false]] },
  { ten: 'Lịch thi học kì\ncủa trường', tra: [['Trang chính thức của trường', true], ['Hôm qua', true], ['Có tệp thông báo, đóng dấu', true], ['Cô chủ nhiệm cũng nhắc', true]] },
  { ten: 'Cá mập bơi\ngiữa phố', tra: [['Trang giải trí', false], ['Hôm nay', true], ['Có ảnh, nhưng là ảnh ghép', false], ['Báo lớn không hề đưa', false]] },
]
export interface Canh extends LoiKe {
  loai: 'chep' | 'kiem'
  lan: number
  tin: number
  da: number
}
function kiem(tin: number): Canh[] {
  const t = TIN[tin]
  const dat = t.tra.filter(([, d]) => d).length
  const n = { loai: 'kiem' as const, lan: 0, tin }
  return [
    { ...n, da: 0, nhan: 'Khoan đã!', chu: 'Đọc được một bản tin lạ. Trước khi tin và chia sẻ, hãy hỏi bốn câu.' },
    ...t.tra.map(([tra, d], i): Canh => ({ ...n, da: i + 1, nhan: d ? 'Yên tâm' : 'Nghi ngờ', chu: `${CAU_HOI[i]} ${tra}.` })),
    { ...n, da: 5, nhan: dat === 4 ? 'Đáng tin' : 'Không tin', chu: dat === 4 ? 'Qua cả bốn câu hỏi. Tin này dùng được.' : `Chỉ qua ${dat} trên 4 câu. Đừng chia sẻ, kẻo bạn thành người lan tin giả.` },
  ]
}
const CHEP: Canh[] = Array.from({ length: TOI_DA_LAN + 1 }, (_, lan) => ({
  loai: 'chep' as const, lan, tin: 0, da: 0,
  nhan: lan === 0 ? 'Bản gốc' : `Lần chép ${lan}`,
  chu: lan === 0 ? 'Cùng một bức ảnh: bên trái in trên giấy, bên phải là tệp ảnh số.' : lan < TOI_DA_LAN ? `Photo lại từ bản trước, sai thêm: ${soOSai(anhPhoto(lan))} ô. Tệp ảnh số chép lại đúng từng bit: 0 ô sai.` : 'Thông tin số chép bao nhiêu lần vẫn y nguyên, nên lan rất nhanh và khó thu hồi hết.',
}))
export const BO_NGUON: BoThe = {
  hoi: 'Nguồn tin này đáng tin tới đâu?',
  gio: ['Đáng tin', 'Cần kiểm chứng'],
  the: [
    { ten: 'Cách dùng máy ảnh mới: sách hướng dẫn của hãng', hinh: 'mayAnh', gio: 0, vi: 'hãng làm ra máy nên hiểu máy nhất.', goi: 'Ai hiểu chiếc máy ảnh này nhất?' },
    { ten: 'Cách dùng máy ảnh mới: lời bình của người lạ', hinh: 'hopChat', gio: 1, vi: 'người viết có thể nhầm hoặc nói về máy khác.', goi: 'Bạn có biết người đó là ai không?' },
    { ten: 'Đội bóng châu Phi: trang của liên đoàn bóng đá', hinh: 'bong', gio: 0, vi: 'tổ chức quản lí giải đấu công bố số liệu chính thức.', goi: 'Nơi nào giữ số liệu chính thức?' },
    { ten: 'Bài viết không ghi tên tác giả, không ghi ngày', hinh: 'vanBan', gio: 1, vi: 'không biết ai chịu trách nhiệm, không biết tin còn mới.', goi: 'Nếu bài sai thì hỏi ai?' },
    { ten: 'Dự báo của cơ quan khí tượng', hinh: 'mua', gio: 0, vi: 'cơ quan chuyên môn đo đạc rồi mới công bố.', goi: 'Họ có thiết bị đo và có chuyên môn không?' },
    { ten: 'Quảng cáo: "Học ba ngày giỏi toán"', hinh: 'tien', gio: 1, vi: 'người bán hàng có lợi khi bạn tin.', goi: 'Người đăng được lợi gì nếu bạn tin?' },
  ],
}
export const BO_DAO_DUC: BoThe = {
  hoi: 'Việc này có vi phạm đạo đức, pháp luật không?',
  gio: ['Vi phạm', 'Không vi phạm'],
  the: [
    { ten: 'Lấy ảnh Khoa chụp đem dự thi, ghi tên mình', hinh: 'anh', gio: 0, vi: 'ảnh là của Khoa, phải xin phép và ghi đúng tác giả.', goi: 'Ai là người chụp bức ảnh?' },
    { ten: 'Dùng ảnh của bạn, đã xin phép và ghi tên bạn', hinh: 'banQuyen', gio: 1, vi: 'tôn trọng tác giả là đúng.', goi: 'Bạn ấy đã đồng ý chưa?' },
    { ten: 'Quay lén người khác rồi đăng lên mạng', hinh: 'mayAnh', gio: 0, vi: 'xâm phạm quyền riêng tư của người đó.', goi: 'Người bị quay có biết không?' },
    { ten: 'Dùng phần mềm bẻ khóa để khỏi trả tiền', hinh: 'chiaKhoa', gio: 0, vi: 'vi phạm bản quyền, lại dễ dính virus.', goi: 'Người làm phần mềm có được trả công không?' },
    { ten: 'Tự vẽ áp phích, dùng ảnh mình chụp', hinh: 'thietKe', gio: 1, vi: 'sản phẩm do chính bạn tạo ra.', goi: 'Tất cả hình trong đó là của ai?' },
    { ten: 'Vừa đi xe vừa nhắn tin', hinh: 'oto', gio: 0, vi: 'nguy hiểm cho mình và người khác, luật cấm.', goi: 'Mắt đang nhìn đường hay nhìn điện thoại?' },
  ],
}
export const CHU = { giay: 'Ảnh in, photo lại', so: 'Ảnh số, chép tệp', sai: (n: number) => `${n} ô sai` }
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 1 ? moChoi<Canh>(BO_NGUON, p) : p.buoc === 3 ? moChoi<Canh>(BO_DAO_DUC, p) : moKe(p.buoc === 0 ? CHEP : kiem(p.tin)))
