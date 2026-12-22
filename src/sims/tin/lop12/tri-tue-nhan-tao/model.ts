// Model: các khả năng của trí tuệ nhân tạo, nhận dạng chữ số bằng cách so mẫu, hệ chuyên gia dùng luật nếu – thì. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 1 "Làm quen với Trí tuệ nhân tạo" (trang 5–10), Bài 2 "Trí tuệ nhân tạo trong khoa học và đời sống" (11–16). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): nhận dạng chữ bằng cách đếm ô giống mẫu trên lưới 5 × 5, hệ thống thật học từ hàng nghìn chữ viết tay; hệ chuyên gia chỉ có 4 luật.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { NHIP_KE } from '../../../../engine/models/kichBan.ts'
export type HinhVe = 'sach' | 'den' | 'camera' | 'hopChat' | 'co'

export const BUOC = { gi: 0, chu: 1, luat: 2, choiAI: 3, choiLo: 4 }
export const KHA_NANG: readonly { ten: string; hinh: HinhVe; vd: string }[] = [
  { ten: 'Học', hinh: 'sach', vd: 'Xem nhiều ví dụ rồi tự làm tốt hơn, như lọc thư rác.' },
  { ten: 'Suy luận', hinh: 'den', vd: 'Từ dữ kiện và luật rút ra kết luận, như tìm nguyên nhân hỏng máy.' },
  { ten: 'Nhận thức', hinh: 'camera', vd: 'Nhìn và nghe thế giới quanh mình, như nhận ra khuôn mặt.' },
  { ten: 'Hiểu ngôn ngữ', hinh: 'hopChat', vd: 'Hiểu câu ta nói, câu ta viết, như dịch từ tiếng Việt sang tiếng Anh.' },
  { ten: 'Giải quyết', hinh: 'co', vd: 'Tìm cách làm tốt nhất để đạt mục tiêu, như chọn đường tránh kẹt xe.' },
]
export const N = 5
/** Mẫu các chữ số trên lưới 5 × 5, # là ô tô đen. */
export const MAU: readonly { so: string; hang: string }[] = [
  { so: '0', hang: '.###.#...##...##...#.###.' },
  { so: '1', hang: '..#...##....#....#...###.' },
  { so: '2', hang: '####.....#.###.#....#####' },
  { so: '3', hang: '####.....#.###.....#####.' },
  { so: '4', hang: '#..#.#..#.#####...#....#.' },
  { so: '7', hang: '#####....#...#...#....#..' },
]
export const NET = ['#..#.#..#.####....#....#.', '#####....#..###..#....#..', '####.....#..##.....#.###.', '.........................']
export const CHU = { em: 'Bạn vẽ', mau: 'Mẫu số', robot: 'Hẹp', nguoi: 'Tổng quát', den: 'Đèn không sáng!', hepVD: 'giỏi một việc', tongVD: 'làm được như người' }
export const LUAT = ['NẾU hàng xóm cũng mất điện THÌ cả khu mất điện', 'NẾU phích bị tuột THÌ cắm lại phích', 'NẾU bóng khác vẫn sáng THÌ bóng cũ đã cháy', 'CÒN LẠI: hỏng công tắc hoặc dây, gọi thợ']
export const KET_LUAN = ['Cả khu đang mất điện. Chờ có điện lại.', 'Phích bị tuột. Cắm lại là đèn sáng.', 'Bóng cũ đã cháy. Thay bóng mới.', 'Hỏng công tắc hoặc dây điện. Gọi thợ, đừng tự sửa.']
export interface Canh extends LoiKe {
  loai: 'gi' | 'chu' | 'luat'
  /** Khả năng đang nói tới; 5 là so sánh AI hẹp và AI tổng quát. */
  kn?: number
  luoi?: string
  mau?: number
  kq?: string
  /** Hệ chuyên gia: câu máy hỏi, câu trả lời, kết luận. */
  hoi?: string
  dap?: string
  ketLuan?: number
  phu?: PhuKe
}
const so = (v: number, d = 0) => formatDecimal(v, d)
/** Lưới đang có: nét có sẵn, đảo những ô đã bấm. Ô đã sửa chỉ có hiệu lực với đúng nét vẽ lúc bấm. */
export function luoi(p: Params): string {
  const sua = Math.floor(p.lat / 2 ** (N * N)) === p.net ? p.lat % 2 ** (N * N) : 0
  return [...NET[p.net]].map((c, i) => ((sua >> i) & 1 ? (c === '#' ? '.' : '#') : c)).join('')
}
export const batO = (p: Params, i: number): Params => {
  const sua = Math.floor(p.lat / 2 ** (N * N)) === p.net ? p.lat % 2 ** (N * N) : 0
  return { ...p, lat: p.net * 2 ** (N * N) + (sua ^ (1 << i)) }
}
/** Số ô giống nhau giữa hai lưới. */
export const giong = (a: string, b: string): number => [...a].filter((c, i) => c === b[i]).length
/** Kết quả nhận dạng: chữ số giống nhất, hoặc null nếu không đủ chắc. */
export function nhanDang(l: string): { diem: number[]; kq: string | null } {
  const diem = MAU.map((m) => giong(l, m.hang))
  const to = Math.max(...diem)
  return { diem, kq: to < 19 || diem.filter((d) => d === to).length > 1 ? null : MAU[diem.indexOf(to)].so }
}
function keGi(): Canh[] {
  const c = { loai: 'gi' as const }
  return [
    { ...c, kn: -1, nhan: 'AI', chu: 'Trí tuệ nhân tạo (AI): khả năng của máy làm được những việc cần trí tuệ của con người.' },
    ...KHA_NANG.map((k, i): Canh => ({ ...c, kn: i, nhan: k.ten, chu: k.vd })),
    { ...c, kn: 5, nhan: 'Hai loại', chu: 'AI ngày nay đều là AI hẹp: chỉ giỏi việc được tạo ra để làm. AI tổng quát thì chưa có.' },
  ]
}
function keChu(p: Params): Canh[] {
  const l = luoi(p)
  const { diem, kq } = nhanDang(l)
  const c = { loai: 'chu' as const, luoi: l }
  const phu = (n: number, dang = n - 1): PhuKe => ({ bang: { dau: ['Mẫu', 'Số ô giống', 'Độ giống'], hang: MAU.map((m, i) => [`Số ${m.so}`, i < n ? `${diem[i]}/25` : '...', i < n ? `${so((diem[i] / 25) * 100)}%` : '...']), dang } })
  const tot = Math.max(...diem)
  return [
    { ...c, nhan: 'Ảnh', chu: 'Với máy, chữ viết tay chỉ là lưới ô đen, ô trắng. Bấm vào ô để vẽ thêm hoặc xóa.', phu: phu(0) },
    ...MAU.map((m, i): Canh => ({ ...c, mau: i, nhan: `So số ${m.so}`, chu: `Có ${diem[i]} trong 25 ô giống nhau. Những ô khác nhau có viền đỏ.`, phu: phu(i + 1) })),
    { ...c, mau: kq === null ? undefined : diem.indexOf(tot), kq: kq ?? '?', nhan: 'Kết luận', chu: kq === null ? 'Không mẫu nào giống hẳn. Máy trả lời: không chắc.' : `Giống mẫu số ${kq} nhất: ${so((tot / 25) * 100)}%. Máy đoán đây là số ${kq}.`, phu: phu(MAU.length, kq === null ? -1 : diem.indexOf(tot)) },
  ]
}
/** Luật đầu tiên thỏa mãn các câu trả lời. */
export const luatDung = (p: Params): number => (p.xom ? 0 : p.cam ? 1 : p.bong ? 3 : 2)
function keLuat(p: Params): Canh[] {
  const c = { loai: 'luat' as const }
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: LUAT, dang } })
  const k = luatDung(p)
  const hoi = ['Nhà hàng xóm có điện không?', 'Phích cắm có chặt không?', 'Lắp bóng khác vào có sáng không?']
  const dap = [p.xom ? 'Cũng mất điện.' : 'Có điện.', p.cam ? 'Bị tuột rồi.' : 'Cắm chặt.', p.bong ? 'Vẫn tối.' : 'Đèn sáng!']
  const ds: Canh[] = [{ ...c, nhan: 'Hệ chuyên gia', chu: 'Chuyên gia dạy máy bốn luật. Máy hỏi rồi suy luận theo luật.', phu: phu(0) }]
  for (let i = 0; i <= Math.min(k, 2); i++) {
    ds.push({ ...c, hoi: hoi[i], nhan: 'Máy hỏi', chu: `Muốn dùng luật ${i + 1}, máy phải biết điều kiện của luật.`, phu: phu(i + 1) })
    ds.push({ ...c, hoi: hoi[i], dap: dap[i], nhan: i === k ? 'Khớp luật' : 'Không khớp', chu: i === k ? `Điều kiện của luật ${i + 1} đúng.` : `Điều kiện của luật ${i + 1} sai. Chuyển sang luật sau.`, phu: phu(i + 1) })
  }
  ds.push({ ...c, ketLuan: k, nhan: 'Kết luận', chu: KET_LUAN[k], phu: phu(k + 1) })
  return ds
}
export const BO_AI: BoThe = {
  hoi: 'Máy này có AI hay chỉ tự động theo quy tắc cố định?',
  gio: ['Chỉ tự động', 'Có AI'],
  the: [
    { ten: 'Cửa tự mở khi có người', hinh: 'cua', gio: 0, vi: 'thấy người thì mở, lúc nào cũng làm y như vậy.', goi: 'Cánh cửa có học được gì không?' },
    { ten: 'Mở khóa bằng khuôn mặt', hinh: 'webcam', gio: 1, vi: 'máy phải nhận ra khuôn mặt dù bạn đổi kiểu tóc.', goi: 'Máy có cần nhìn và nhận ra ai không?' },
    { ten: 'Máy giặt hẹn giờ', hinh: 'mayGiat', gio: 0, vi: 'hết giờ thì dừng, chỉ theo đúng chương trình đã đặt.', goi: 'Máy có phải suy nghĩ gì không?' },
    { ten: 'Dịch câu tiếng Anh', hinh: 'hopChat', gio: 1, vi: 'muốn dịch đúng thì phải hiểu ngôn ngữ.', goi: 'Hiểu ngôn ngữ là khả năng của ai?' },
    { ten: 'Đèn giao thông đếm giây', hinh: 'denGiaoThong', gio: 0, vi: 'đèn đổi màu theo thời gian đã cài sẵn.', goi: 'Đèn có biết đường đang đông hay vắng không?' },
    { ten: 'Ô tô tự lái', hinh: 'oto', gio: 1, vi: 'xe phải nhìn đường, nhận ra người và tự quyết định.', goi: 'Đường phố lúc nào cũng thay đổi.' },
  ],
}
export const BO_LO: BoThe = {
  hoi: 'Đây là lợi ích hay điều đáng lo khi dùng AI?',
  gio: ['Lợi ích', 'Đáng lo'],
  the: [
    { ten: 'Giúp bác sĩ xem phim', hinh: 'bacSi', gio: 0, vi: 'AI chỉ ra chỗ nghi ngờ, bác sĩ kiểm tra lại.', goi: 'Người bệnh được lợi hay bị hại?' },
    { ten: 'Giả giọng người thân', hinh: 'taiNghe', gio: 1, vi: 'kẻ xấu dùng giọng giả để lừa đảo.', goi: 'Nghe giọng mẹ nhờ chuyển tiền, có chắc là mẹ không?' },
    { ten: 'Báo đường kẹt xe', hinh: 'banDo', gio: 0, vi: 'mọi người chọn được đường đi nhanh hơn.', goi: 'Biết trước chỗ kẹt xe thì sao?' },
    { ten: 'Lộ ảnh khuôn mặt', hinh: 'matKhau', gio: 1, vi: 'AI cần nhiều dữ liệu, dễ xâm phạm quyền riêng tư.', goi: 'Bạn có muốn ai cũng có ảnh của mình không?' },
    { ten: 'Từ chối mà không rõ lí do', hinh: 'canhBao', gio: 1, vi: 'nhiều hệ thống AI như hộp đen, khó giải thích.', goi: 'Bị từ chối mà không biết vì sao, có công bằng không?' },
    { ten: 'Dạy theo sức từng người', hinh: 'baiHoc', gio: 0, vi: 'phần mềm chọn bài vừa sức cho mỗi học sinh.', goi: 'Học sinh học dễ hơn hay khó hơn?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc >= BUOC.choiAI) return moChoi<Canh>(p.buoc === BUOC.choiAI ? BO_AI : BO_LO, p)
  return moKe<Canh>(p.buoc === BUOC.gi ? keGi() : p.buoc === BUOC.chu ? keChu(p) : keLuat(p))
}
/** Bấm ô thì dựng lại các cảnh nhưng vẫn đứng ở cảnh đang xem. */
export function capNhat(s: KeVaChoi<Canh>, p: Params): void {
  if (s.the || p.buoc !== BUOC.chu) return
  s.canh = init(p).canh
  s.tong = s.canh.length
  if (s.i >= s.tong) {
    s.i = s.tong - 1
    s.t = s.i * NHIP_KE
  }
}
