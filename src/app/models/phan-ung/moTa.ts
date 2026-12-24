// Model: các câu chữ quanh bàn thí nghiệm: tả một chất, đọc phương trình, ví dụ mở sẵn, kệ hóa chất.
import type { TenIcon } from '../../../engine/models/icon.ts'
import { layChat, TEN_THE, TU_HOA_CHAT, type Chat, type NhomHC, type The } from './chat.ts'
import { TEN_NHOM_HC } from './chatHuuCo.ts'
import { chiSoDuoi } from './congThuc.ts'
import { TEN_MAU } from './mau.ts'
import type { KetQua, Muc, PhanUng } from './phanUng.ts'
import { nguyHai, TEN_NGUY_HAI } from './vat.ts'
import { viTri } from './kimLoai.ts'

/** "dung dịch, màu xanh lam", "chất khí, không màu, mùi xốc, độc". */
export function taChat(c: Chat, the: The = c.the): string {
  const mau = TEN_MAU[the === 'r' ? c.mauRan : c.mau]
  // chữ tả thêm nói về dạng thường gặp nên chỉ ghép khi đúng thể đó
  return [TEN_THE[the], mau.startsWith('không') ? mau : `màu ${mau}`, ...(c.ta && the === c.the ? [c.ta] : [])].join(', ')
}
/** Tên quen dùng bằng tiếng Việt, bỏ trống khi trùng với tên chính. */
// cắt ở dấu phẩy có dấu cách, vì tên như 2,4,6-tribromphenol cũng có dấu phẩy
export const tenQuen = (c: Chat): string => (c.tenCu.split(', ')[0] === c.ten ? '' : c.tenCu.split(', ')[0])
/** Các chất trùng công thức với chất khác hoặc không có công thức: gọi bằng tên để khỏi lẫn. */
const TEN_THAY = ['glucose', 'fructose', 'saccharose', 'maltose', 'tinh-bot', 'cellulose', 'protein']
/** Công thức kèm "đặc"/"loãng" cho hai acid có hai nồng độ. */
export const congThucDep = (c: Chat): string => chiSoDuoi(c.ct) + (c.id === 'H2SO4' || c.id === 'HNO3' ? ' loãng' : c.id.endsWith('-dac') ? ' đặc' : '')
/** Cho phép công thức dài xuống dòng sau một nhóm trong ngoặc, không ngắt giữa kí hiệu và chỉ số. */
export const choNgat = (ct: string): string => ct.replace(/[)\]][₀-₉ₙ]*(?![₀-₉ₙ)\]])/g, '$&\u200b')
/** Cách gọi ngắn nhất mà không lẫn: thường là công thức. */
export const tenNgan = (c: Chat): string => (TEN_THAY.includes(c.id) ? c.ten[0].toUpperCase() + c.ten.slice(1) : congThucDep(c))

const doc = (m: Muc) => `${m.heChu && `${m.heChu} `}${m.chat.ten}`
/** Câu đọc phương trình cho trình đọc màn hình. */
export const docPhuongTrinh = (p: PhanUng): string => `${p.trai.map(doc).join(' cộng ')} ${p.thuanNghich ? 'phản ứng thuận nghịch tạo' : 'tạo'} ${p.phai.map(doc).join(' cộng ')}`

export const KY_HIEU_THE: Record<The, string> = { r: 'r', l: 'l', k: 'k', dd: 'dd' }
/** Ghi khi phương trình có chất không viết được công thức. */
export const GHI_SO_DO = 'Sơ đồ phản ứng: có chất không viết được công thức phân tử nên không cân bằng.'
/** Một tầng kệ: nhãn và các chất đứng trên đó. */
export interface Tang { ten: string; ds: Chat[] }
export interface Ngan { id: string; ten: string; tang: Tang[]; so: number }
const tang = (ten: string, loc: (c: Chat) => boolean): Tang => ({ ten, ds: TU_HOA_CHAT.filter(loc) })
const ngan = (id: string, ten: string, cac: Tang[]): Ngan => {
  const co = cac.filter((t) => t.ds.length)
  return { id, ten, tang: co, so: co.reduce((s, t) => s + t.ds.length, 0) }
}
const muoi = (...goc: string[]) => (c: Chat) => c.loai === 'muoi' && goc.includes(c.anion ?? '')
/** Tủ hóa chất: mỗi ngăn một loại chất, mỗi tầng một nhóm nhỏ. */
export const TU: readonly Ngan[] = [
  ngan('kim-loai', 'Kim loại', [
    tang('Tác dụng với nước ở nhiệt độ thường', (c) => ['Li', 'K', 'Ba', 'Ca', 'Na'].includes(c.id)),
    tang('Đứng trước H trong dãy hoạt động', (c) => c.loai === 'kim-loai' && viTri(c.id) > viTri('Na') && viTri(c.id) < viTri('H')),
    tang('Đứng sau H trong dãy hoạt động', (c) => c.loai === 'kim-loai' && viTri(c.id) > viTri('H')),
  ]),
  ngan('phi-kim', 'Phi kim', [tang('Chất khí', (c) => c.loai === 'phi-kim' && c.the === 'k'), tang('Chất rắn và chất lỏng', (c) => c.loai === 'phi-kim' && c.the !== 'k')]),
  ngan('acid', 'Acid', [tang('Acid vô cơ', (c) => c.loai === 'acid')]),
  ngan('base', 'Base', [tang('Kiềm và ammonia, tan trong nước', (c) => c.loai === 'base' && c.the !== 'r'), tang('Base không tan', (c) => c.loai === 'base' && c.the === 'r')]),
  ngan('oxide', 'Oxide', [tang('Oxide base', (c) => c.loai === 'oxide-base'), tang('Oxide lưỡng tính', (c) => c.loai === 'oxide-luong-tinh'), tang('Oxide acid', (c) => c.loai === 'oxide-acid'), tang('Oxide khác', (c) => c.loai === 'oxide-khac')]),
  ngan('muoi', 'Muối', [
    tang('Chloride', muoi('Cl')), tang('Bromide và iodide', muoi('Br', 'I')), tang('Nitrate', muoi('NO3')), tang('Sulfate', muoi('SO4')), tang('Carbonate và hydrogencarbonate', muoi('CO3', 'HCO3')), tang('Sulfide và sulfite', muoi('S', 'SO3')), tang('Phosphate và silicate', muoi('PO4', 'SiO3')),
    tang('Muối khác, nhiều chất oxi hóa mạnh', (c) => c.loai === 'muoi' && !c.anion),
  ]),
  ngan('huu-co', 'Hữu cơ', (Object.keys(TEN_NHOM_HC) as NhomHC[]).filter((n) => n !== 'dan-xuat').map((n) => tang(n === 'hidrocacbon' ? 'Hydrocarbon và dẫn xuất halogen' : TEN_NHOM_HC[n], (c) => c.nhom === n || (n === 'hidrocacbon' && c.nhom === 'dan-xuat')))),
  ngan('khac', 'Nước, thuốc thử', [tang('Nước và chất khác', (c) => c.loai === 'khac')]),
]
/** Ngăn đang chứa một chất. */
export const nganCua = (id: string): string => TU.find((n) => n.tang.some((t) => t.ds.some((c) => c.id === id)))?.id ?? TU[0].id
/** Câu tả đủ về một chất, cho trình đọc màn hình và chú thích khi rê chuột. */
export const taDu = (c: Chat): string => [`${c.ten}${tenQuen(c) && ` (${tenQuen(c)})`}`, taChat(c), ...nguyHai(c).map((n) => TEN_NGUY_HAI[n].toLowerCase()).filter((t) => !c.ta?.includes(t))].join(', ')

export interface ViDu { a: string; b: string | null; dun: boolean; chu: string }
export const VI_DU: readonly ViDu[] = [
  { a: 'Fe', b: 'CuSO4', dun: false, chu: 'Đinh sắt đổi màu' },
  { a: 'CuSO4', b: 'NaOH', dun: false, chu: 'Kết tủa xanh lam' },
  { a: 'CaCO3', b: 'HCl', dun: false, chu: 'Đá vôi sủi bọt' },
  { a: 'Na', b: 'H2O', dun: false, chu: 'Chạy trên mặt nước' },
]

export const DOAN_THU = 'Thử đoán xem: hai chất này có phản ứng không? Nếu có thì sẽ thấy gì?'
export const DOAN_DUN = 'Thử đoán xem: đun nóng thì chất này biến đổi thế nào?'

/** Dòng kết luận lớn trên thẻ kết quả. */
export function ketLuan(k: KetQua): { chu: string; dau: TenIcon } {
  if (k.loai === 'co') return { dau: 'dung', chu: 'Có phản ứng' }
  if (k.loai === 'can-dun') return { dau: 'dunNong', chu: 'Chưa phản ứng, cần đun nóng' }
  if (k.loai === 'khong') return { dau: 'dong', chu: 'Không phản ứng' }
  return { dau: 'hoi', chu: 'Chưa có dữ liệu' }
}
/** Chỗ đơn giản hóa, ghi nhỏ dưới kết quả. */
export const GHI_CHU_HINH = 'Lượng chất và tốc độ trong hình chỉ để minh họa.'

/**
 * Bấm một lọ trong tủ: chất vào chỗ còn trống, bấm lại lọ đang chọn thì bỏ ra.
 * Bàn đã đủ hai chất thì trả về null: phải hỏi người dùng muốn thay chất nào.
 */
export function bamLo(a: string | null, b: string | null, id: string): { a: string | null; b: string | null } | null {
  if (id === a) return { a: null, b }
  if (id === b) return { a, b: null }
  if (!a) return { a: id, b }
  return b ? null : { a, b: id }
}
/** Lời nhắc trên thẻ kết quả khi chưa trộn. */
export const loiMoi = (soChat: number, tronDuoc: boolean): string =>
  tronDuoc ? 'Bấm Trộn để xem chuyện gì xảy ra.' : soChat ? 'Chọn thêm một chất nữa. Muốn đun riêng chất này thì bật Đun nóng.' : 'Chọn hai chất rồi bấm Trộn. Chưa biết thử gì thì bấm Lọ bí ẩn.'

/** Đọc lựa chọn từ địa chỉ trang; mã lạ thì bỏ qua. */
export function docLuaChon(a: string | null, b: string | null, dun: string | null): { a: string | null; b: string | null; dun: boolean } {
  const dung = (id: string | null) => (id && TU_HOA_CHAT.some((c) => c.id === id) ? layChat(id).id : null)
  return { a: dung(a), b: dung(b), dun: dun === '1' }
}
