// Model: bộ chọn lớp, id, tổ hợp, lớp giả và cách tính trọng số. Kết quả lấy từ bộ đọc CSS của engine. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 15 mục 2 "Bộ chọn là tổ hợp các phần tử có quan hệ" (trang 84–89), Bài 16 mục 3 "Một số bộ chọn đặc biệt" (90–95), Bài 17 "Các mức ưu tiên của bộ chọn" (96–101), Bài 18 thực hành (102–105). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Trọng số: style trong thẻ 1000, id 100, lớp / thuộc tính / lớp giả 10, phần tử 1. !important đứng trên hết. Bằng nhau thì mẫu viết sau thắng.
import { chuCua, docCss, docHtml, khop, moiNut, ungVien } from '../../../../engine/models/html.ts'
import type { CanhTrang } from '../../../../engine/models/keTrang.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const BUOC = { lop: 0, quan: 1, gia: 2, uu: 3 }
export interface ThiSinh { chon: string; so: number; mau: string; manh: boolean; thang: boolean }
export interface Canh extends CanhTrang {
  loai: 'trang' | 'cay' | 'diem'
  /** Đoạn đang xét trên cây, và kết quả đã biết. */
  xet?: string
  trung?: Record<string, boolean>
  thi?: ThiSinh[]
}
export const CHU = { bai: 'Tin của lớp', vua: 'Đang thắng', manh: '!important', diem: 'điểm' }
const TEP = 'tin.html'
export const CAY = '<div>\n<h2>A</h2>\n<p>B</p>\n<ul><li><p>C</p></li></ul>\n<p>D</p>\n</div>'
export const BO_CHON = ['div p', 'div > p', 'h2 + p', 'h2 ~ p']
/** Kết quả của từng đoạn văn với bộ chọn. */
export function xetCay(chon: string): Record<string, boolean> {
  const kq: Record<string, boolean> = {}
  for (const n of moiNut(docHtml(CAY)).filter((x) => x.the === 'p')) kq[chuCua(n)] = khop(n, chon)
  return kq
}
const LI_DO: Record<string, string>[] = [
  { B: 'nằm trong div', C: 'nằm trong div, dù ở sâu', D: 'nằm trong div' },
  { B: 'là con trực tiếp của div', C: 'là con của li, không phải con trực tiếp của div', D: 'là con trực tiếp của div' },
  { B: 'đứng ngay sau h2, cùng cha', C: 'không cùng cha với h2', D: 'không đứng liền ngay sau h2' },
  { B: 'đứng sau h2, cùng cha', C: 'không cùng cha với h2', D: 'đứng sau h2, cùng cha' },
]
export const MUC = ['Trang chủ', 'Tin tức', 'Liên hệ']
export const MENU = `<h2>Bảng chọn</h2>\n${MUC.map((m) => `<p><a href="#">${m}</a></p>`).join('\n')}`
const CSS_MENU = ['a {color: blue;}', 'a:hover {', '  color: red;', '  background-color: yellow;', '}']
const DOAN = '<p id="tin" class="hay">Tin hay</p>'
const MAU_THI: [string, string, string][] = [
  ['p {color: blue;}', 'Một mẫu', 'Chỉ có một mẫu nên nó thắng. Bộ chọn là tên thẻ, được 1 điểm.'],
  ['p {color: gray;}', 'Bằng điểm', 'Cũng 1 điểm. Bằng điểm thì mẫu viết sau thắng.'],
  ['.hay {color: green;}', 'Lớp', 'Bộ chọn lớp được 10 điểm, hơn hẳn tên thẻ.'],
  ['#tin {color: purple;}', 'Id', 'Bộ chọn id được 100 điểm, vượt lên.'],
  ['p {color: red !important;}', 'Ưu tiên nhất', 'Bộ chọn chỉ 1 điểm nhưng có !important nên đứng trên hết.'],
]
/** Các mẫu đang tranh nhau, theo thứ tự viết, có đánh dấu người thắng. */
export function thiDiem(css: string): ThiSinh[] {
  const quy = docCss(css)
  const n = moiNut(docHtml(DOAN)).find((x) => x.the === 'p')!
  const xep = ungVien(n, quy, 'color')
  const nhat = xep[xep.length - 1]
  return [...xep].sort((a, b) => a.thu - b.thu).map((u) => ({ chon: u.chon, so: u.so, mau: u.gt, manh: u.manh, thang: u === nhat }))
}
export function init(p: Params): KeVaChoi<Canh> {
  const trang = { loai: 'trang' as const, ten: CHU.bai, diaChi: TEP }
  if (p.buoc === BUOC.lop) {
    const html = ['<p id="tin">Tin nóng: nghỉ học!</p>', '<p class="hay">Lớp thắng kéo co.</p>', '<p>Thứ Hai chào cờ.</p>', '<p class="hay">Căng tin có trà đào.</p>']
    const css = ['.hay {color: green;}', '#tin {font-size: 26px;}', 'p.hay {font-weight: bold;}']
    const dong = [...html, ...css]
    const c = (dang: number, nhan: string, chu: string, n: number, chon?: string): Canh => ({ ...trang, nhan, chu, ma: html.join('\n'), css: css.slice(0, n).join('\n'), chon, phu: { ma: { dong, dang, web: true } } })
    return moKe<Canh>([
      c(2, 'Đặt tên', 'class đặt tên nhóm, nhiều phần tử dùng chung. id đặt tên riêng cho một phần tử.', 0),
      c(5, 'Chọn lớp', 'Dấu chấm rồi tới tên lớp: mọi phần tử có class="hay" thành màu xanh lá.', 1, '.hay'),
      c(6, 'Chọn id', 'Dấu # rồi tới id: chỉ một phần tử có id="tin" to lên.', 2, '#tin'),
      c(7, 'Thẻ và lớp', 'p.hay chỉ chọn thẻ p có lớp hay. Chữ đậm lên.', 3, 'p.hay'),
    ])
  }
  if (p.buoc === BUOC.quan) {
    const chon = BO_CHON[p.to]
    const kq = xetCay(chon)
    const dong = [...CAY.split('\n'), `${chon} {color: red;}`]
    const phu = (dang: number): PhuKe => ({ ma: { dong, dang, web: true } })
    const nhan = ['Con cháu', 'Con trực tiếp', 'Liền kề', 'Em phía sau'][p.to]
    const nghia = ['E F: chọn F nằm trong E, ở cấp nào cũng được.', 'E > F: chọn F là con trực tiếp của E.', 'E + F: chọn F đứng ngay sau E, cùng cha.', 'E ~ F: chọn mọi F đứng sau E, cùng cha.'][p.to]
    const ra: Canh[] = [{ loai: 'cay', nhan, chu: nghia, ma: CAY, trung: {}, phu: phu(7) }]
    const biet: Record<string, boolean> = {}
    for (const [k, i] of [['B', 3], ['C', 4], ['D', 5]] as const) {
      biet[k] = kq[k]
      ra.push({ loai: 'cay', nhan: `Đoạn ${k}`, chu: `Đoạn ${k} ${LI_DO[p.to][k]}: ${kq[k] ? 'được chọn' : 'không được chọn'}.`, ma: CAY, xet: k, trung: { ...biet }, phu: phu(i) })
    }
    return moKe<Canh>(ra)
  }
  if (p.buoc === BUOC.gia) return moKe<Canh>([{ ...trang, nhan: p.chuot ? ':hover' : 'Chờ chuột', chu: p.chuot ? `Chuột đang ở "${MUC[p.chuot - 1]}" nên mẫu a:hover được áp dụng cho mục đó.` : 'a:hover là lớp giả: chỉ có tác dụng khi chuột chỉ vào liên kết.', ma: MENU, css: CSS_MENU.join('\n'), phu: { ma: { dong: CSS_MENU, dang: p.chuot ? 2 : 1, web: true } } }])
  const dong = [DOAN, ...MAU_THI.map((m) => m[0])]
  return moKe<Canh>(MAU_THI.map(([, nhan, chu], i): Canh => ({ loai: 'diem', nhan, chu, ma: DOAN, thi: thiDiem(MAU_THI.slice(0, i + 1).map((m) => m[0]).join('\n')), phu: { ma: { dong: dong.slice(0, i + 2), dang: i + 2, web: true } } })))
}
