// Model: ba chương trình khối lệnh kiểu Scratch, chạy thật bằng engine/models/khoiLenh.ts. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 17 "Chương trình máy tính" (trang 71–74): chương trình tính tiền bán thiệp viết bằng Scratch. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Các con số do bài tự đặt. ĐƠN GIẢN HÓA (ghi trong content.md): chữ trên khối viết theo Scratch tiếng Việt, có rút gọn cho vừa hình.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { chayKhoi, duyetKhoi, tienToi, type BuocKhoi, type KhoiLenh, type May } from '../../../../engine/models/khoiLenh.ts'

/** Số tiền lớp cần gây quỹ (nghìn đồng). */
export const MUC_TIEU = 200
export const CANH_VUONG = 100
export const BANG_QUAY = 'Thiệp lớp 6A'
/** Quầy bán thiệp: số tấm bày trên quầy, lọ tiền đầy tới đâu (0–1), vạch mục tiêu nếu bước này có. */
export interface Quay {
  tam: number
  day: number
  vach?: { muc: number; chu: string }
  du: boolean
}
export interface Canh extends LoiKe {
  may: May
  ve: boolean
  quay?: Quay
  phu: PhuKe
}
const so = (m: May, k: string) => Number(m.bien[k])
const viet = (n: number) => formatDecimal(n, 0)
const BAM_CO: KhoiLenh = { loai: 'su-kien', chu: 'khi bấm lá cờ xanh', giai: () => 'Bấm lá cờ: chương trình bắt đầu chạy từ trên xuống.' }
const hoi = (cau: string, ten: string, gt: number): KhoiLenh[] => [
  { loai: 'hoi', chu: `hỏi [${cau}] và đợi`, lam: (m) => Object.assign(m, { noi: cau, traLoi: gt }), giai: () => `Chú mèo hỏi. Người dùng gõ ${gt} rồi nhấn Enter.` },
  { loai: 'bien', chu: `đặt [${ten}] thành [trả lời]`, lam: (m) => { m.bien[ten] = m.traLoi; m.noi = '' }, giai: () => `Số ${gt} vừa gõ được cất vào biến ${ten}.` },
]
const tinh = (n: number, gia: number): KhoiLenh[] => [
  BAM_CO,
  ...hoi('Mấy tấm thiệp?', 'số tấm', n),
  ...hoi('Giá một tấm?', 'giá', gia),
  { loai: 'bien', chu: 'đặt [tiền] thành [số tấm * giá]', lam: (m) => (m.bien['tiền'] = so(m, 'số tấm') * so(m, 'giá')), giai: (m) => `Máy tính ${so(m, 'số tấm')} × ${so(m, 'giá')} = ${viet(so(m, 'tiền'))} rồi cất vào biến tiền.` },
]
export const TINH_TIEN = (n: number, gia: number): KhoiLenh[] => [
  ...tinh(n, gia),
  { loai: 'noi', chu: 'nói [tiền]', lam: (m) => (m.noi = `${viet(so(m, 'tiền'))} nghìn đồng`), giai: () => 'Chú mèo nói kết quả. Đó là đầu ra của chương trình.' },
]
export const RE_NHANH = (n: number, gia: number): KhoiLenh[] => [
  BAM_CO,
  ...hoi('Mấy tấm thiệp?', 'số tấm', n),
  { loai: 'bien', chu: `đặt [tiền] thành [số tấm * ${gia}]`, lam: (m) => (m.bien['tiền'] = so(m, 'số tấm') * gia), giai: (m) => `Máy tính ${so(m, 'số tấm')} × ${gia} = ${viet(so(m, 'tiền'))} rồi cất vào biến tiền.` },
  {
    loai: 'dieu-khien', kieu: 'neu', chu: `nếu <tiền ≻ ${MUC_TIEU - 1}> thì`, dieuKien: (m) => so(m, 'tiền') > MUC_TIEU - 1,
    giai: (m) => (so(m, 'tiền') > MUC_TIEU - 1 ? `${viet(so(m, 'tiền'))} lớn hơn ${MUC_TIEU - 1}: điều kiện đúng, làm phần "thì".` : `${viet(so(m, 'tiền'))} không lớn hơn ${MUC_TIEU - 1}: điều kiện sai, làm phần "nếu không thì".`),
    than: [{ loai: 'noi', chu: 'nói [Đủ rồi, hoan hô!]', lam: (m) => (m.noi = 'Đủ rồi, hoan hô!'), giai: () => 'Chú mèo báo tin vui.' }],
    khac: [{ loai: 'noi', chu: 'nói [Cố lên, bán thêm nhé!]', lam: (m) => (m.noi = 'Cố lên, bán thêm nhé!'), giai: () => 'Chưa đủ tiền, chú mèo động viên cả lớp.' }],
  },
]
export const VE_HINH = (lan: number): KhoiLenh[] => [
  BAM_CO,
  { loai: 'but', chu: 'đặt bút xuống', lam: (m) => (m.but = true), giai: () => 'Đặt bút xuống: từ giờ chú mèo đi tới đâu, nét vẽ theo tới đó.' },
  {
    loai: 'dieu-khien', chu: `lặp lại [${lan}] lần`, lap: () => lan,
    than: [
      { loai: 'di', chu: `di chuyển [${CANH_VUONG}] bước`, lam: (m) => tienToi(m, CANH_VUONG), giai: () => `Đi thẳng ${CANH_VUONG} bước, để lại một nét.` },
      { loai: 'di', chu: 'xoay phải [90] độ', lam: (m) => (m.huong += 90), giai: () => 'Đứng tại chỗ, quay một góc vuông sang phải.' },
    ],
  },
]
/** Vạch mục tiêu nằm ở 3/4 lọ; tiền nhiều quá thì lọ chỉ đầy chứ không tràn. */
const MUC_VACH = 0.75
export function quay(m: May, coMucTieu: boolean): Quay {
  const tien = Number(m.bien['tiền'] ?? 0)
  return {
    tam: Number(m.bien['số tấm'] ?? 0),
    day: Math.min(1, (tien / MUC_TIEU) * MUC_VACH),
    ...(coMucTieu ? { vach: { muc: MUC_VACH, chu: String(MUC_TIEU) } } : {}),
    du: coMucTieu && tien >= MUC_TIEU,
  }
}
function xem(ds: KhoiLenh[], v: BuocKhoi[], ve: boolean, coMucTieu = false): Canh[] {
  const hang = duyetKhoi(ds)
  return v.map((b) => ({ nhan: b.nhan, chu: b.chu, may: b.may, ve, ...(ve ? {} : { quay: quay(b.may, coMucTieu) }), phu: { khoi: { hang, dang: b.khoi } } }))
}
const loiVe = (n: number) => (n < 4 ? `Mới có ${n} cạnh, chưa kín hình vuông. Cần lặp 4 lần.` : n === 4 ? 'Bốn cạnh bằng nhau, bốn góc vuông: hình vuông đã xong.' : `Lặp ${n} lần thì ${n - 4} cạnh cuối vẽ đè lên cạnh cũ. Lặp 4 lần là đủ.`)
export const BO_THE: BoThe = {
  hoi: 'Trong chương trình tính tiền bán thiệp, đây là gì?',
  gio: ['Đầu vào', 'Bước xử lí', 'Đầu ra'],
  the: [
    { ten: 'Số tấm thiệp', hinh: 'vanBan', gio: 0, vi: 'chương trình hỏi và người dùng gõ vào.', goi: 'Ai cho máy biết con số này?' },
    { ten: 'Nhân số tấm với giá', hinh: 'cpu', gio: 1, vi: 'máy tính ra số mới từ các số đã có.', goi: 'Đây là một việc máy làm.' },
    { ten: 'Số tiền chú mèo nói ra', hinh: 'hopChat', gio: 2, vi: 'đó là kết quả đưa tới người dùng.', goi: 'Con số này có trước hay sau khi tính?' },
    { ten: 'Giá một tấm thiệp', hinh: 'tien', gio: 0, vi: 'phải biết giá thì mới tính được.', goi: 'Con số này có trước hay sau khi tính?' },
    { ten: `So sánh tiền với ${MUC_TIEU - 1}`, hinh: 'canhBao', gio: 1, vi: 'máy kiểm tra điều kiện để chọn câu nói.', goi: 'Đây là một việc máy làm.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 3) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 2) {
    const ds = VE_HINH(p.canh)
    return moKe(xem(ds, chayKhoi(ds, { moDau: 'Chú mèo cầm một cây bút vẽ. Bấm Tiến để chạy từng khối.', ketThuc: () => loiVe(p.canh) }), true))
  }
  const ds = (p.buoc === 0 ? TINH_TIEN : RE_NHANH)(p.n, p.gia)
  const moDau = p.buoc === 0 ? 'Lớp 6A bán thiệp gây quỹ. Chương trình sẽ tính số tiền thu được.' : `Lớp cần ${MUC_TIEU} nghìn đồng. Chương trình tự biết đã đủ hay chưa.`
  return moKe(xem(ds, chayKhoi(ds, { moDau, ketThuc: () => (p.buoc === 0 ? 'Đổi số tấm hoặc giá rồi chạy lại: chương trình không phải sửa gì.' : 'Mỗi lần chạy chỉ có một câu được nói ra, tùy theo điều kiện.') }), false, p.buoc === 1))
}
