// Model: cách lây của virus, worm, trojan; số khả năng của mật khẩu; bản quyền. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 9 "An toàn trong không gian mạng" (trang 46–51), Bài 10 "Thực hành khai thác tài nguyên trên Internet" (52–55), Bài 11 "Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền" (56–62). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// GIẢ ĐỊNH (ghi trong content.md): 12 máy nối thành lưới 4 × 3; mỗi nhịp là một ngày; kẻ xấu thử 10 tỉ mật khẩu mỗi giây.
// ĐƠN GIẢN HÓA: virus mỗi ngày theo tệp sang thêm đúng một máy; worm mỗi ngày bò sang mọi máy kề bên chưa cập nhật. Cập nhật ở đây hiểu là đã vá lỗ hổng và có phần mềm chống virus.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const COT = 4
export const HANG = 3
export const SO_MAY = COT * HANG
export const SO_NGAY = 6
/** Thứ tự cập nhật: các máy nằm xa máy nhiễm đầu tiên trước. */
const THU_TU_VA = [11, 7, 10, 3, 6, 9, 2, 8, 5, 1, 4, 0]
export const daVa = (va: number): Set<number> => new Set(THU_TU_VA.slice(0, va))
const ke = (i: number): number[] => {
  const [x, y] = [i % COT, Math.floor(i / COT)]
  return [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b]) => a >= 0 && a < COT && b >= 0 && b < HANG).map(([a, b]) => b * COT + a)
}
/** Danh sách máy nhiễm sau từng ngày (ngày 0 chỉ có máy đầu tiên, nếu máy đó chưa cập nhật). */
export function lay(loai: number, va: number): number[][] {
  const v = daVa(va)
  let n = v.has(0) ? [] : [0]
  const kq = [n]
  for (let d = 1; d <= SO_NGAY; d++) {
    if (loai === 0 && n.length) {
      const moi = [...Array(SO_MAY).keys()].find((i) => !n.includes(i) && !v.has(i))
      if (moi !== undefined) n = [...n, moi]
    } else if (loai === 1) n = [...new Set([...n, ...n.flatMap(ke).filter((i) => !v.has(i))])]
    kq.push(n)
  }
  return kq
}
export const SO_KI_TU = [10, 26, 62, 94]
export const TOC_DO = 1e10
export const soKhaNang = (dai: number, bo: number): number => SO_KI_TU[bo] ** dai
export const giayDo = (dai: number, bo: number): number => soKhaNang(dai, bo) / TOC_DO
export function vietGiay(s: number): string {
  if (s < 1) return 'chưa tới 1 giây'
  for (const [ten, d] of [['năm', 365 * 86400], ['ngày', 86400], ['giờ', 3600], ['phút', 60]] as const) {
    const n = s / d
    if (n >= 1) return n >= 1e9 ? 'hơn 1 tỉ năm' : n >= 1e6 ? `${formatDecimal(n / 1e6, 0)} triệu ${ten}` : `${Math.round(n).toLocaleString('vi-VN')} ${ten}`
  }
  return `${Math.round(s)} giây`
}
export const MUC = ['Rất yếu', 'Yếu', 'Khá', 'Mạnh']
export const mucManh = (s: number): number => (s < 60 ? 0 : s < 365 * 86400 ? 1 : s < 1e6 * 365 * 86400 ? 2 : 3)
const mu = (n: number): string => [...String(n)].map((k) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(k)]).join('')
export const CHU = { may: 'máy nhiễm', trom: 'Kẻ xấu', kha: 'Số khả năng', do: 'Dò hết trong', mu: (b: number, d: number) => `${b}${mu(d)}`, mau: ['4815', 'hoasen', 'Hoa5en', 'H0a$en!'], van: 'đã cập nhật' }
/** Mật khẩu mẫu chỉ để minh họa độ dài. */
export function matKhauMau(dai: number, bo: number): string {
  const kho = ['4815162342', 'hoasennodonghodo', 'Hoa5enN0dOng2Ho7', 'H0a$en!n@d0ng#Ho'][bo]
  return Array.from({ length: Math.min(dai, 16) }, (_, i) => kho[i % kho.length]).join('')
}
export interface Canh extends LoiKe {
  loai: 'lay' | 'mk'
  nhiem?: readonly number[]
  moi?: readonly number[]
  lo?: number
}
export const BO_THE: BoThe = {
  hoi: 'Việc này có tôn trọng bản quyền không?',
  gio: ['Được phép', 'Vi phạm'],
  the: [
    { ten: 'Trích và ghi rõ nguồn', hinh: 'vanBan', gio: 0, vi: 'trích dẫn hợp lí, có ghi tên tác giả và nguồn.', goi: 'Tác giả có được ghi tên không?' },
    { ten: 'Bẻ khóa phần mềm', hinh: 'chiaKhoa', gio: 1, vi: 'dùng phần mềm trả phí mà phá khóa là trái phép.', goi: 'Người làm phần mềm có đồng ý không?' },
    { ten: 'Cài phần mềm mã mở', hinh: 'dia', gio: 0, vi: 'giấy phép cho phép dùng miễn phí.', goi: 'Tác giả đã cho phép dùng tự do.' },
    { ten: 'Đăng lại truyện đã mua', hinh: 'sach', gio: 1, vi: 'mua sách là để đọc, không có quyền sao chép, phát tán.', goi: 'Mua sách có phải là mua quyền phát hành không?' },
    { ten: 'Nộp bài bạn như bài mình', hinh: 'baiHoc', gio: 1, vi: 'mạo danh tác giả cũng là vi phạm.', goi: 'Ai mới là tác giả thật?' },
    { ten: 'Dùng ảnh tự chụp', hinh: 'mayAnh', gio: 0, vi: 'mình chính là tác giả của bức ảnh.', goi: 'Tác giả của bức ảnh là ai?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 1) {
    const s = giayDo(p.dai, p.bo)
    const m = mucManh(s)
    return moKe<Canh>([{ loai: 'mk', nhan: MUC[m], chu: `Dò hết ${CHU.mu(SO_KI_TU[p.bo], p.dai)} khả năng mất ${vietGiay(s)}. ${m < 2 ? 'Hãy đặt dài hơn, trộn nhiều loại kí tự.' : 'Đừng dùng chung mật khẩu cho nhiều nơi nhé.'}` }])
  }
  const v = lay(p.loai, p.va)
  const moDau = ['Virus nằm nhờ trong một tệp. Ai mở tệp đó thì máy bị nhiễm.', 'Sâu máy tính là phần mềm hoàn chỉnh, tự tìm lỗ hổng để bò sang máy khác.', 'Trojan giả làm trò chơi hay để bạn tự cài. Nó không lây mà nằm im lấy trộm tin.'][p.loai]
  return moKe(v.map((n, i): Canh => {
    const moi = i ? n.filter((x) => !v[i - 1].includes(x)) : []
    const het = n.length === 0
    return {
      loai: 'lay', nhiem: n, moi, lo: p.loai === 2 && !het ? i : 0, nhan: i === 0 ? ['Virus', 'Sâu máy tính', 'Trojan'][p.loai] : `Ngày ${i}`,
      chu: i === 0 ? moDau
        : het ? 'Mọi máy đều đã cập nhật nên không nhiễm máy nào.'
          : p.loai === 2 ? `Vẫn chỉ 1 máy nhiễm, nhưng đã có ${i} lần dữ liệu bị gửi cho kẻ xấu.`
            : moi.length === 0 ? `Dừng ở ${n.length} máy: xung quanh không còn máy nào chưa cập nhật.`.replace(p.loai === 0 ? 'xung quanh ' : '', '')
              : p.loai === 0 ? `Một bạn chép tệp nhiễm rồi mở ra. Tổng cộng ${n.length} máy nhiễm.` : `Sâu tự bò sang ${moi.length} máy kề bên. Tổng cộng ${n.length} máy nhiễm.`,
    }
  }))
}
