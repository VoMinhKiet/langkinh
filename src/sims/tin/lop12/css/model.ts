// Model: cú pháp CSS, ba cách đặt CSS, hệ màu RGB và HSL, khung của phần tử khối. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 13 "Khái niệm, vai trò của CSS" (trang 73–77), Bài 14 "Định dạng văn bản bằng CSS" (78–83), Bài 15 "Tạo màu cho chữ và nền" (84–89), Bài 16 "Định dạng khung" (90–95). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Bề rộng khung = width + 2 × (padding + border), đúng cách tính mặc định (box-sizing: content-box). margin nằm ngoài viền.
import { type CanhTrang, keTungDongCss } from '../../../../engine/models/keTrang.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const BUOC = { cu: 0, dat: 1, mau: 2, khung: 3 }
export interface Canh extends CanhTrang {
  loai: 'trang' | 'hai' | 'mau' | 'khung'
  /** Trang thứ hai khi so sánh. */
  hai?: { ma: string; css?: string; chon?: string }
}
export const MAU = ['red', 'green', 'blue', 'purple']
const TEN_MAU = ['đỏ', 'xanh lá', 'xanh dương', 'tím']
export const CHU = { bai: 'Tin của lớp', t1: 'trang1.html', t2: 'trang2.html', nd: 'Nội dung', width: 'width', dem: 'padding', vien: 'border', le: 'margin', tong: 'Khung rộng', mau: 'Chữ mẫu' }
const HTML = '<h1>Tin vui</h1>\n<p>Lớp ta đạt giải Nhất kéo co toàn trường năm nay đó.</p>\n<h1>Tin buồn</h1>\n<p>Tuần sau kiểm tra Tin học.</p>'
const h2 = (v: number): string => Math.round(v).toString(16).padStart(2, '0')
export const maHexa = (r: number, g: number, b: number): string => `#${h2(r)}${h2(g)}${h2(b)}`
/** Đổi RGB sang HSL: H tính bằng độ, S và L tính bằng phần trăm, làm tròn. */
export function sangHsl(r: number, g: number, b: number): [number, number, number] {
  const [x, y, z] = [r / 255, g / 255, b / 255]
  const [lon, be] = [Math.max(x, y, z), Math.min(x, y, z)]
  const d = lon - be
  const l = (lon + be) / 2
  if (d === 0) return [0, 0, Math.round(l * 100)]
  const h = lon === x ? ((y - z) / d + 6) % 6 : lon === y ? (z - x) / d + 2 : (x - y) / d + 4
  return [Math.round(h * 60) % 360, Math.round((d / (1 - Math.abs(2 * l - 1))) * 100), Math.round(l * 100)]
}
/** Mã hexa của màu cho trước, để view tô đúng màu là dữ liệu của bài. */
export const chuDocDuoc = (r: number, g: number, b: number): 'trang' | 'den' => (0.299 * r + 0.587 * g + 0.114 * b > 150 ? 'den' : 'trang')
export const rongKhung = (p: Params): number => p.rong + 2 * (p.dem + p.vien)
export const rongChiem = (p: Params): number => rongKhung(p) + 2 * p.le
export function loiMau(r: number, g: number, b: number): string {
  if (r === g && g === b) return r === 0 ? 'Cả ba bằng 0 là màu đen.' : r === 255 ? 'Cả ba bằng 255 là màu trắng.' : 'Ba số bằng nhau thì ra màu xám.'
  return `Trộn ánh sáng đỏ, lục, lam. Viết kiểu hexa là ${maHexa(r, g, b)}.`
}
export function init(p: Params): KeVaChoi<Canh> {
  const trang = { loai: 'trang' as const, ten: CHU.bai, diaChi: CHU.t1 }
  if (p.buoc === BUOC.cu) {
    const ds: Canh[] = [{ ...trang, nhan: 'Chưa có CSS', chu: 'Trang chỉ có HTML: chữ đen, cỡ mặc định. Hãy viết mẫu định dạng cho nó.', ma: HTML, phu: { ma: { dong: ['/* chưa có mẫu nào */'], dang: 0, web: true } } }]
    ds.push(...keTungDongCss(HTML, [
      ['h1 {', 'Bộ chọn', 'h1 là bộ chọn: mẫu này dành cho mọi thẻ h1 trên trang.', 'h1'],
      [`  color: ${MAU[p.mau]};`, 'Màu chữ', `Thuộc tính color, giá trị ${MAU[p.mau]}. Cả hai tiêu đề cùng thành màu ${TEN_MAU[p.mau]}.`],
      [`  font-size: ${p.co}px;`, 'Cỡ chữ', `font-size đặt cỡ chữ ${p.co} px. Mỗi quy định kết thúc bằng dấu chấm phẩy.`],
      ['}'],
      ['p {', 'Mẫu thứ hai', 'Thêm mẫu cho các đoạn văn.', 'p'],
      ['  text-indent: 40px;', 'Thụt đầu dòng', 'text-indent đẩy dòng đầu của mỗi đoạn vào 40 px.'],
      ['  line-height: 2;', 'Giãn dòng', 'line-height: 2 cho dòng cao bằng 2 lần cỡ chữ.'],
      ['}'],
    ], trang) as Canh[])
    return moKe<Canh>(ds)
  }
  if (p.buoc === BUOC.dat) {
    const [a, b] = ['<h1>Bóng đá</h1>\n<h1>Cờ vua</h1>', '<h1>Âm nhạc</h1>\n<h1>Mĩ thuật</h1>']
    const mau = 'h1 {color: red;}'
    const noi = '<h1 style="color: red;">Bóng đá</h1>\n<h1>Cờ vua</h1>'
    const ma = [
      ['<!-- trang1.html -->', '<h1 style="color: red;">Bóng đá</h1>', '<h1>Cờ vua</h1>'],
      ['<!-- trang1.html -->', '<head>', '  <style>', '    h1 {color: red;}', '  </style>', '</head>'],
      ['/* tệp mau.css */', 'h1 {color: red;}', '<!-- cả hai trang đều có -->', '<link rel="stylesheet" href="mau.css">'],
    ][p.cach]
    const phu = (dang: number): PhuKe => ({ ma: { dong: ma, dang, web: true } })
    const chung = { loai: 'hai' as const, ten: CHU.t1 }
    return moKe<Canh>([
      { ...chung, nhan: 'Hai trang', chu: 'Hai trang của cùng một website, mỗi trang có hai tiêu đề.', ma: a, hai: { ma: b }, phu: phu(0) },
      { ...chung, nhan: ['CSS nội tuyến', 'CSS trong', 'CSS ngoài'][p.cach], chu: ['Viết trong thuộc tính style của một thẻ thì chỉ thẻ đó đổi màu.', 'Viết trong thẻ style ở head thì mọi h1 của trang này đổi màu, trang kia thì không.', 'Viết vào tệp .css riêng rồi nối bằng link: mọi trang có link đều đổi màu.'][p.cach], ma: p.cach ? a : noi, css: p.cach ? mau : undefined, hai: { ma: b, css: p.cach === 2 ? mau : undefined }, phu: phu([2, 4, 4][p.cach]) },
    ])
  }
  if (p.buoc === BUOC.mau) {
    const { r, g, b } = p
    const [h, s, l] = sangHsl(r, g, b)
    return moKe<Canh>([{ loai: 'mau', nhan: maHexa(r, g, b), chu: loiMau(r, g, b), ma: '', phu: { ma: { dong: ['h1 {', `  background-color: rgb(${r}, ${g}, ${b});`, '}', '/* ba cách viết khác, cùng màu */', `${maHexa(r, g, b)}`, `rgb(${Math.round((r / 255) * 100)}%, ${Math.round((g / 255) * 100)}%, ${Math.round((b / 255) * 100)}%)`, `hsl(${h}, ${s}%, ${l}%)`], dang: 2, web: true } } }])
  }
  const dong = ['div {', `  width: ${p.rong}px;`, `  padding: ${p.dem}px;`, `  border: ${p.vien}px solid green;`, `  margin: ${p.le}px;`, '}']
  return moKe<Canh>([
    { loai: 'khung', dang: 1, nhan: 'width', chu: `width là bề rộng phần nội dung: ${p.rong} px.`, ma: '', phu: { ma: { dong, dang: 2, web: true } } },
    { loai: 'khung', dang: 2, nhan: 'padding', chu: `padding là khoảng đệm từ nội dung tới viền, mỗi bên ${p.dem} px.`, ma: '', phu: { ma: { dong, dang: 3, web: true } } },
    { loai: 'khung', dang: 3, nhan: 'border', chu: `border là đường viền dày ${p.vien} px. Khung rộng ${p.rong} + 2 × (${p.dem} + ${p.vien}) = ${rongKhung(p)} px.`, ma: '', phu: { ma: { dong, dang: 4, web: true } } },
    { loai: 'khung', dang: 4, nhan: 'margin', chu: `margin là khoảng cách với phần tử bên cạnh, mỗi bên ${p.le} px, nằm ngoài viền.`, ma: '', phu: { ma: { dong, dang: 5, web: true } } },
  ])
}
