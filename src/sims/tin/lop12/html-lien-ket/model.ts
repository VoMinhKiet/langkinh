// Model: liên kết tương đối và tuyệt đối, chèn ảnh, âm thanh, video, khung nội tuyến, biểu mẫu. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 10 "Tạo liên kết" (trang 58–62), Bài 11 "Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web" (63–67), Bài 12 "Tạo biểu mẫu" (68–72). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Đường dẫn được dò thật trên cây thư mục TEP. ĐƠN GIẢN HÓA: biểu mẫu chỉ hiện dữ liệu sẽ gửi, không gửi đi đâu.
import { type CanhTrang, type DongKe, keTungDong } from '../../../../engine/models/keTrang.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const BUOC = { lk: 0, anh: 1, media: 2, form: 3 }
/** Các tệp của trang web; trang đang mở là index.html ở thư mục gốc. */
export const TEP = ['index.html', 'lich.html', 'anh/bong.png', 'monhoc/covua.html']
export interface Canh extends CanhTrang {
  /** Vẽ cây thư mục và đường đi tới đích; -1 là chưa bấm. */
  cay?: { dich: number }
  /** Dữ liệu gửi đi khi bấm nút. */
  gui?: string
}
export const CHU = { goc: 'Thư mục web', ngoai: 'Internet', bai: 'CLB lớp 12A', may: 'Máy chủ nhận' }
export const HREF = ['lich.html', 'monhoc/covua.html', 'https://vi.wikipedia.org', '#lienhe']
const TEN_DICH = ['Lịch tập', 'Cờ vua', 'Wikipedia', 'Liên hệ']
/** Loại liên kết theo SGK. */
export const loaiLienKet = (href: string): string => (href[0] === '#' ? 'liên kết trong trang' : /^https?:\/\//.test(href) ? 'liên kết ngoài' : 'liên kết trong')
/** Tìm tệp theo đường dẫn tương đối tính từ thư mục gốc của trang. */
export const coTep = (duong: string): boolean => TEP.includes(duong)
const dau: DongKe[] = [['<h2>Câu lạc bộ</h2>'], ['<p>Mời các bạn xem nhé.</p>']]
function lienKet(d: number): Canh[] {
  const ds: DongKe[] = [...dau, [`<p><a href="${HREF[d]}">${TEN_DICH[d]}</a></p>`], ...(d === 3 ? [['<hr>'], ['<h3 id="lienhe">Liên hệ</h3>'], ['<p>Phòng 12A, tầng 2</p>']] as DongKe[] : [])]
  const dong = ds.map((x) => x[0])
  const ma = dong.join('\n')
  const c = (nhan: string, chu: string, them: Partial<Canh>): Canh => ({ nhan, chu, ma, ten: CHU.bai, diaChi: 'index.html', cay: { dich: -1 }, phu: { ma: { dong, dang: 3, web: true } }, ...them })
  const den = [
    ['<h2>Lịch tập</h2>\n<ul><li>Thứ Hai: bóng đá</li><li>Thứ Tư: cờ vua</li></ul>', 'lich.html'],
    ['<h2>Cờ vua</h2>\n<p>Thầy dạy ở phòng số 3.</p>', 'monhoc/covua.html'],
    ['<h2>Wikipedia</h2>\n<p>Bách khoa toàn thư mở.</p>', 'vi.wikipedia.org'],
    [ma, 'index.html#lienhe'],
  ][d]
  return [
    c('Chữ bấm được', `Thẻ a biến chữ "${TEN_DICH[d]}" thành liên kết. Đích ghi ở thuộc tính href.`, { dang: 3 }),
    c('Tìm đích', ['Chỉ có tên tệp: tìm ngay trong thư mục của trang này.', 'Vào thư mục monhoc trước, rồi mới lấy tệp covua.html.', 'Có https:// nên đi thẳng ra Internet. Đây là đường dẫn tuyệt đối.', 'Dấu # nghĩa là ở lại trang này, tìm phần tử có id là lienhe.'][d], { dang: 3, cay: { dich: d } }),
    c('Mở ra', ['Trang lịch tập mở ra. Đây là liên kết trong.', 'Trang cờ vua mở ra. Đây cũng là liên kết trong.', 'Trang của người khác mở ra. Đây là liên kết ngoài.', 'Trang cuộn tới đúng chỗ có id="lienhe".'][d], { ma: den[0], diaChi: den[1], ten: d === 3 ? CHU.bai : TEN_DICH[d], cay: { dich: d }, chon: d === 3 ? '#lienhe' : undefined }),
  ]
}
function anh(duong: number, rong: number): Canh[] {
  const src = duong ? 'bong.png' : 'anh/bong.png'
  const co = coTep(src)
  const du = `<img src="${src}" alt="Quả bóng" width="${rong}">`
  const canh: [string, string, string][] = [
    [`<img src="${src}">`, 'Chèn ảnh', co ? 'img là thẻ đơn. src là đường dẫn tới tệp ảnh.' : 'Trong thư mục gốc không có bong.png nên trình duyệt không tìm thấy ảnh.'],
    [`<img src="${src}" alt="Quả bóng">`, 'Chữ thay thế', co ? 'alt là chữ thay thế. Ảnh đang hiện tốt nên chưa cần tới.' : 'Có alt thì chữ "Quả bóng" hiện thay cho ảnh.'],
    [du, 'Kích thước', `width="${rong}" cho ảnh rộng ${rong} px. Chiều cao tự giữ đúng tỉ lệ.`],
  ]
  return canh.map(([m, nhan, chu]) => {
    const dong = ['<h2>Bóng đá</h2>', m]
    return { nhan, chu, ma: dong.join('\n'), du: `<h2>Bóng đá</h2>\n${du}`, ten: CHU.bai, diaChi: 'index.html', dang: 2, phu: { ma: { dong, dang: 2, web: true } } }
  })
}
const MEDIA: DongKe[] = [
  ['<h3>Bài hát của lớp</h3>'],
  ['<audio src="hat.mp3" controls></audio>', 'Âm thanh', 'controls cho hiện thanh điều khiển để người xem tự bấm phát.'],
  ['<h3>Trận chung kết</h3>'],
  ['<video src="tran.mp4" width="180" height="90" controls></video>', 'Video', 'video có thêm width và height để đặt kích thước khung.'],
  ['<h3>Lịch tập</h3>'],
  ['<iframe src="lich.html" width="220" height="70"></iframe>', 'Khung con', 'iframe mở một trang khác ngay bên trong trang này.'],
]
const FORM: DongKe[] = [
  ['<form>', 'Mở biểu mẫu', 'Mọi ô nhập đều nằm trong cặp thẻ form.'],
  ['  <label for="ten">Tên:</label>', 'Nhãn', 'label là chữ đứng cạnh ô nhập. for ghi id của ô đó.'],
  ['  <input type="text" id="ten" name="ten"><br>', 'Ô chữ', 'type="text" cho gõ một dòng chữ. name là tên dữ liệu khi gửi.'],
  ['  <label for="lop">Lớp:</label>'],
  ['  <select id="lop" name="lop">'],
  ['    <option>12A</option><option>12B</option>'],
  ['  </select><br>', 'Danh sách', 'select cho chọn một trong các option.'],
  ['  <input type="radio" id="da" name="mon" value="bongda">Bóng đá'],
  ['  <input type="radio" id="co" name="mon" value="covua">Cờ vua<br>', 'Chọn một', 'Hai nút radio cùng name nên chỉ chọn được một.'],
  ['  <input type="checkbox" id="moi" name="moi">Mới tập<br>', 'Đánh dấu', 'checkbox bật hoặc tắt riêng từng ô.'],
  ['  <input type="submit" value="Gửi">', 'Nút gửi', 'type="submit" là nút gửi biểu mẫu.'],
  ['</form>'],
]
/** Dữ liệu biểu mẫu gửi đi: mỗi mục là name=value. */
export const duLieu = (n: Record<string, string>): string => [n.ten && `ten=${n.ten}`, `lop=${n.lop || '12A'}`, n.co === '1' ? 'mon=covua' : n.da === '1' ? 'mon=bongda' : '', n.moi === '1' ? 'moi=on' : ''].filter(Boolean).join(' & ')
function bieuMau(): Canh[] {
  const co = { ten: CHU.bai, diaChi: 'index.html' }
  const ds = keTungDong(FORM, co) as Canh[]
  const dong = FORM.map((x) => x[0])
  const them = (nhan: string, chu: string, nhap: Record<string, string>, dang: number, gui?: string): Canh => ({ nhan, chu, ma: dong.join('\n'), du: dong.join('\n'), dang, nhap, gui, ...co, phu: { ma: { dong, dang, web: true } } })
  const day = { ten: 'Lan', lop: '12B', co: '1', da: '0', moi: '1' }
  return [...ds, them('Gõ thử', 'Bạn Lan điền tên, chọn lớp, chọn môn.', day, 0), them('Bấm Gửi', 'Mỗi ô gửi đi một cặp name = value. Ô không có name thì không gửi.', day, 11, duLieu(day))]
}
export const init = (p: Params): KeVaChoi<Canh> => moKe<Canh>(p.buoc === BUOC.lk ? lienKet(p.dich) : p.buoc === BUOC.anh ? anh(p.duong, p.rong) : p.buoc === BUOC.media ? (keTungDong(MEDIA, { ten: CHU.bai, diaChi: 'index.html' }) as Canh[]) : bieuMau())
