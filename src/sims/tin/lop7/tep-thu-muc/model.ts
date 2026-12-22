// Model: hệ điều hành và phần mềm ứng dụng, loại tệp, thao tác trên cây thư mục, độ mạnh của mật khẩu, sao lưu. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 2 "Phần mềm máy tính" (trang 10–12) và Bài 3 "Quản lí dữ liệu trong máy tính" (trang 13–17). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Các điều kiện của mật khẩu lấy đúng theo SGK: ít nhất 8 kí tự, có số, chữ hoa, chữ thường, kí hiệu đặc biệt, không phải từ thông thường.
// ĐƠN GIẢN HÓA (ghi trong content.md): thùng rác không vẽ; "từ thông thường" chỉ so với một danh sách ngắn.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export type CapLop = 'nguoi' | 'ung-dung' | 'he-dieu-hanh' | 'phan-cung'
export const LOP_MAY = ['Bạn', 'Phần mềm\nứng dụng', 'Hệ điều hành', 'Phần cứng']

/** Cây thư mục: đường dẫn → là thư mục hay tệp. */
export type Cay = Readonly<Record<string, 'tm' | 'tep'>>
const cha = (d: string) => d.slice(0, d.lastIndexOf('\\'))
export const tenCuoi = (d: string): string => d.slice(d.lastIndexOf('\\') + 1)
export const capCua = (d: string): number => d.split('\\').length - 1
export const taoMuc = (c: Cay, d: string, loai: 'tm' | 'tep'): Cay => ({ ...c, [d]: loai })
const doi = (c: Cay, tu: string, den: string, giu: boolean): Cay => {
  const kq: Record<string, 'tm' | 'tep'> = {}
  for (const [k, v] of Object.entries(c)) {
    const thuoc = k === tu || k.startsWith(tu + '\\')
    if (!thuoc || giu) kq[k] = v
    if (thuoc) kq[den + k.slice(tu.length)] = v
  }
  return kq
}
export const doiTen = (c: Cay, d: string, ten: string): Cay => doi(c, d, `${cha(d)}\\${ten}`, false)
export const diChuyen = (c: Cay, d: string, vao: string): Cay => doi(c, d, `${vao}\\${tenCuoi(d)}`, false)
export const saoChep = (c: Cay, d: string, vao: string): Cay => doi(c, d, `${vao}\\${tenCuoi(d)}`, true)
export const xoa = (c: Cay, d: string): Cay => Object.fromEntries(Object.entries(c).filter(([k]) => k !== d && !k.startsWith(d + '\\')))
/** Các mục theo thứ tự hiện trên cây: thư mục trước, tệp sau, rồi theo tên. */
export function duyetCay(c: Cay): string[] {
  const con = (d: string): string[] =>
    Object.keys(c).filter((k) => k !== d && cha(k) === d).sort((a, b) => (c[a] === c[b] ? a.localeCompare(b, 'vi') : c[a] === 'tm' ? -1 : 1)).flatMap((k) => [k, ...con(k)])
  return ['D:', ...con('D:')]
}
export const DIEU_KIEN = ['Ít nhất 8 kí tự', 'Có chữ số', 'Có chữ in hoa', 'Có chữ thường', 'Có kí hiệu đặc biệt', 'Không phải từ quen thuộc']
const TU_QUEN = ['123456', '12345678', 'matkhau', 'password', 'qwerty']
export const MAT_KHAU = ['123456', 'matkhau', 'lananh2012', 'LanAnh2012', 'Mua_he7', 'Ca3Con!Boi']
export const xetMatKhau = (m: string): boolean[] => [m.length >= 8, /\d/.test(m), /[A-Z]/.test(m), /[a-z]/.test(m), /[^A-Za-z0-9]/.test(m), !TU_QUEN.includes(m.toLowerCase())]
/** Tệp có lấy lại được không: `luu` 0 không sao lưu, 1 cùng máy, 2 USB ở nhà, 3 đám mây; `co` 0 xóa nhầm, 1 hỏng ổ cứng, 2 ngập nhà. */
export const cuuDuoc = (luu: number, co: number): boolean => luu > 0 && (co === 0 || (co === 1 && luu >= 2) || luu === 3)

export interface Canh extends LoiKe {
  loai: 'lop' | 'cay' | 'mk' | 'luu'
  o: number
  cay: Cay
  /** Mục vừa thay đổi. */
  noi: string
  mk: string
  luu: number
  co: number
  phu?: PhuKe
}
const nen = { cay: {}, noi: '', mk: '', luu: 0, co: 0, o: 0 }
const LOP_KE: [number, string, string][] = [
  [0, 'Bấm Lưu', 'Bạn vẽ xong bức tranh và bấm nút Lưu trong phần mềm vẽ.'],
  [1, 'Ứng dụng', 'Phần mềm ứng dụng giúp bạn làm một việc cụ thể, ở đây là vẽ. Nó nhờ hệ điều hành cất tệp.'],
  [2, 'Hệ điều hành', 'Hệ điều hành quản lí thiết bị và dữ liệu. Nó tìm chỗ trống rồi ra lệnh cho ổ cứng.'],
  [3, 'Phần cứng', 'Ổ cứng ghi các bit của bức tranh xuống.'],
  [2, 'Báo xong', 'Hệ điều hành ghi nhớ tên tệp và chỗ cất, rồi báo lại cho phần mềm vẽ.'],
  [0, 'Đã lưu', 'Không có hệ điều hành thì phần mềm ứng dụng không chạy được. Windows, Android là hệ điều hành.'],
]
const LENH = ['Tạo thư mục Hoc_tap', 'Đổi tên "New Folder" thành Anh', 'Di chuyển tho.docx vào Hoc_tap', 'Sao chép meo.jpg vào Anh', 'Xóa nhap.txt']
function thuMuc(): Canh[] {
  const c0: Cay = { 'D:': 'tm', 'D:\\New Folder': 'tm', 'D:\\meo.jpg': 'tep', 'D:\\nhap.txt': 'tep', 'D:\\tho.docx': 'tep' }
  const c1 = taoMuc(c0, 'D:\\Hoc_tap', 'tm')
  const c2 = doiTen(c1, 'D:\\New Folder', 'Anh')
  const c3 = diChuyen(c2, 'D:\\tho.docx', 'D:\\Hoc_tap')
  const c4 = saoChep(c3, 'D:\\meo.jpg', 'D:\\Anh')
  const c5 = xoa(c4, 'D:\\nhap.txt')
  const ds: [Cay, string, string, string][] = [
    [c0, '', 'Ổ đĩa D', 'Mọi thứ để lẫn lộn ngoài ổ D. Ta sẽ sắp xếp lại bằng năm lệnh.'],
    [c1, 'D:\\Hoc_tap', 'Tạo mới', 'Tạo thư mục mới, đặt tên dễ hiểu để biết bên trong chứa gì.'],
    [c2, 'D:\\Anh', 'Đổi tên', '"New Folder" không nói lên điều gì. Đổi thành "Anh" thì ai cũng hiểu.'],
    [c3, 'D:\\Hoc_tap\\tho.docx', 'Di chuyển', 'Lệnh Cut rồi Paste: tệp rời chỗ cũ, sang nằm trong Hoc_tap.'],
    [c4, 'D:\\Anh\\meo.jpg', 'Sao chép', 'Lệnh Copy rồi Paste: chỗ cũ vẫn còn, trong Anh có thêm một bản giống hệt.'],
    [c5, '', 'Xóa', 'Lệnh Delete: tệp nháp biến khỏi cây thư mục. Hãy nhìn kĩ trước khi xóa.'],
  ]
  return ds.map(([cay, noi, nhan, chu], i) => ({ ...nen, loai: 'cay', cay, noi, nhan, chu, phu: { buoc: { buoc: LENH, dang: i } } }))
}
function matKhau(i: number): Canh {
  const mk = MAT_KHAU[i]
  const kq = xetMatKhau(mk)
  const n = kq.filter(Boolean).length
  const thieu = DIEU_KIEN.filter((_, j) => !kq[j])
  return {
    ...nen, loai: 'mk', mk, o: n,
    nhan: n === 6 ? 'Mạnh' : n >= 4 ? 'Còn thiếu' : 'Yếu',
    chu: n === 6 ? 'Đủ mọi điều. Nhớ giữ kín và không dùng chung cho nhiều nơi.' : `Đạt ${n} trên 6 điều. Cần sửa: ${thieu[0].toLowerCase()}${thieu.length > 1 ? ` và ${thieu.length - 1} điều nữa` : ''}.`,
    phu: { bang: { dau: ['Điều kiện', 'Kết quả'], hang: DIEU_KIEN.map((d, j) => [d, kq[j] ? '✓ Đạt' : '✗ Chưa']) } },
  }
}
const CO_CHU = ['Bạn lỡ tay xóa mất tệp bài tập.', 'Ổ cứng của máy hỏng hẳn.', 'Nước ngập cả máy tính lẫn ngăn bàn.']
function saoLuu(luu: number, co: number): Canh {
  const duoc = cuuDuoc(luu, co)
  const vi = luu === 0 ? 'Không có bản sao nào nên mất luôn.' : duoc ? 'Bản sao vẫn còn nguyên, chép lại là xong.' : luu === 1 ? 'Bản sao nằm cùng máy nên hỏng theo.' : 'USB cũng để trong nhà nên hỏng theo.'
  return { ...nen, loai: 'luu', luu, co, nhan: duoc ? 'Cứu được' : 'Mất tệp', chu: `${CO_CHU[co]} ${vi}` }
}
export const BO_TEP: BoThe = {
  hoi: 'Tệp này thuộc loại nào?',
  gio: ['Văn bản', 'Hình ảnh', 'Trình chiếu', 'Chương trình'],
  the: [
    { ten: 'TapLamVan.docx', hinh: 'vanBan', gio: 0, vi: 'docx là tệp của phần mềm soạn thảo Word.', goi: 'docx là tệp của Word.' },
    { ten: 'con_meo.jpg', hinh: 'anh', gio: 1, vi: 'jpg, png, bmp là các loại tệp ảnh.', goi: 'jpg là ảnh chụp.' },
    { ten: 'Truonghocxanh.pptx', hinh: 'chieu', gio: 2, vi: 'pptx là tệp của phần mềm PowerPoint.', goi: 'pptx là tệp của PowerPoint.' },
    { ten: 'caidat.exe', hinh: 'chayDuoc', gio: 3, vi: 'exe là tệp chạy được. Không rõ nguồn gốc thì đừng mở.', goi: 'exe viết tắt của từ "chạy" trong tiếng Anh.' },
    { ten: 'logo_lop.png', hinh: 'anh', gio: 1, vi: 'png là một loại tệp ảnh.', goi: 'png là một loại ảnh.' },
    { ten: 'anh_lop.jpg.exe', hinh: 'canhBao', gio: 3, vi: 'chỉ phần sau dấu chấm cuối cùng mới tính. Đây là mẹo lừa hay gặp!', goi: 'Chỉ nhìn phần sau dấu chấm CUỐI CÙNG.' },
  ],
}
export const CHU = {
  goc: 'Bản gốc', ban: ['Chưa có bản sao', 'Bản sao\ncùng máy', 'Bản sao\ntrong USB', 'Bản sao\ntrên mây'], luu: 'Lưu tranh.png', nha: 'Nhà của bạn',
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 1) return moChoi<Canh>(BO_TEP, p)
  if (p.buoc === 0) return moKe(LOP_KE.map(([o, nhan, chu]): Canh => ({ ...nen, loai: 'lop', o, nhan, chu })))
  if (p.buoc === 2) return moKe(thuMuc())
  return moKe([p.buoc === 3 ? matKhau(p.mk) : saoLuu(p.luu, p.co)])
}
