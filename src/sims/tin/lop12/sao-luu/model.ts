// Model: sao lưu và khôi phục dữ liệu. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 2 về phần mềm bảo trì máy tính (Bài 8, Bài 9: sao lưu và khôi phục, kiểm tra bản sao). TODO-KIEMTRA: số trang.
// Bản đầy đủ và bản gia tăng là phần mở rộng, TODO-KIEMTRA xem SGK có nêu không.
// Sao lưu vào cuối ngày k khi k chia hết cho chu kì. Sự cố xảy ra trong ngày h, trước giờ sao lưu của ngày đó.
// Lần sao lưu cuối: ⌊(h − 1)/chu kì⌋ · chu kì. Số ngày làm việc bị mất: h − lần cuối (tính cả ngày h).
// Dung lượng tự đặt: ngày đầu 40 GB, mỗi ngày thêm 5 GB. Bảng "cất ở đâu" nói về trường hợp thường gặp, không phải mọi trường hợp.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { ngay: 0, kieu: 1, cho: 2 }
export const SO_NGAY = 14
export const lanCuoi = (hong: number, chuKi: number): number => Math.floor((hong - 1) / chuKi) * chuKi
export const ngayMat = (hong: number, chuKi: number): number => hong - lanCuoi(hong, chuKi)

export const GOC = 40
export const THEM = 5
export const LAN = 5
export const banSao = (giaTang: boolean): number[] => Array.from({ length: LAN }, (_, i) => (giaTang && i > 0 ? THEM : GOC + THEM * i))
export const tong = (a: readonly number[]): number => a.reduce((s, x) => s + x, 0)
/** Muốn khôi phục ngày cuối thì cần những bản nào. */
export const canDung = (giaTang: boolean): number[] => (giaTang ? Array.from({ length: LAN }, (_, i) => i) : [LAN - 1])

export const NOI = ['Cùng ổ cứng', 'Ổ rời luôn cắm', 'Ổ rời cất tủ', 'Đám mây'] as const
export const SU_CO = ['Hỏng ổ cứng', 'Mã độc', 'Cháy nhà'] as const
/** Bản sao ở nơi thứ j còn dùng được sau sự cố thứ i không. */
export const CON: readonly (readonly boolean[])[] = [
  [false, true, true, true],
  [false, false, true, true],
  [false, false, false, true],
]
const VI_SAO: readonly (readonly string[])[] = [
  ['Bản sao nằm trên chính ổ vừa hỏng, mất theo luôn.', 'Ổ rời là ổ khác, không hỏng theo.', 'Ổ rời cất trong tủ còn nguyên.', 'Bản trên mạng không liên quan tới ổ cứng.'],
  ['Mã độc khóa mọi tệp trên ổ, kể cả bản sao.', 'Ổ rời đang cắm nên mã độc khóa luôn cả nó.', 'Ổ không cắm vào máy thì mã độc không với tới.', 'Còn, nếu dịch vụ giữ phiên bản cũ của tệp để quay lại.'],
  ['Máy cháy, bản sao cháy theo.', 'Ổ rời để cạnh máy nên cũng cháy.', 'Tủ ở cùng nhà, không thoát được.', 'Bản sao ở nơi khác nên còn nguyên.'],
]

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'lich'; lam: number; chuKi: number; daLuu: boolean; hong: number | null; tu: number | null; mat: boolean }
    | { kieu: 'kho'; ban: readonly number[]; hien: number; dung: readonly number[]; may: boolean; giaTang: boolean }
    | { kieu: 'noi'; suCo: number; xet: number; ketLuan: boolean }
  )
export const CHU = { ngay: 'Ngày', mat: (n: number) => `mất ${n} ngày`, gb: (n: number) => `${n} GB`, tong: (n: number) => `Tổng ${n} GB`, nha: 'Trong nhà', xa: 'Ở nơi khác' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.ngay) {
    const { chuKi: k, hong: h } = p
    const cuoi = lanCuoi(h, k)
    const n = ngayMat(h, k)
    const phu: PhuKe = { bang: { dau: ['Sao lưu mỗi', `Hỏng ngày ${h} thì mất`], hang: [1, 2, 3, 5, 7].map((x) => [`${x} ngày`, `${ngayMat(h, x)} ngày`]), dang: [1, 2, 3, 5, 7].indexOf(k) } }
    const c = (nhan: string, chu: string, o: Partial<{ lam: number; daLuu: boolean; hong: number; tu: number; mat: boolean }>): Canh => ({ kieu: 'lich', nhan, chu, chuKi: k, lam: o.lam ?? h, daLuu: o.daLuu ?? true, hong: o.hong ?? null, tu: o.tu ?? null, mat: o.mat ?? false, phu })
    return moKe<Canh>([
      c('Làm việc', 'Mỗi ngày làm thêm một ít: bài viết, ảnh, bảng tính.', { daLuu: false }),
      c('Sao lưu', k === 1 ? 'Cuối mỗi ngày chép một bản sang nơi khác.' : `Cứ cuối ngày thứ ${k} lại chép một bản sang nơi khác.`, {}),
      c('Ổ cứng hỏng', `Giữa ngày ${h}, ổ cứng hỏng. Mọi thứ trên máy không đọc được nữa.`, { hong: h }),
      c('Khôi phục', cuoi > 0 ? `Lấy bản sao gần nhất, chép cuối ngày ${cuoi}. Mọi thứ tới ngày đó trở lại.` : 'Chưa kịp sao lưu lần nào nên không có gì để lấy lại.', { hong: h, tu: cuoi }),
      c(`Mất ${n} ngày`, n === 1 ? `Chỉ mất phần đang làm dở trong ngày ${h}. Sao lưu càng dày thì mất càng ít.` : `Việc làm từ ngày ${cuoi + 1} tới ngày ${h} chưa có bản sao nên mất hẳn.`, { hong: h, tu: cuoi, mat: true }),
    ])
  }
  if (p.buoc === BUOC.kieu) {
    const gt = p.kieu === 1
    const ban = banSao(gt)
    const dung = canDung(gt)
    const phu = (dang: number): PhuKe => ({ bang: { dau: ['Ngày', 'Chép (GB)', 'Tổng (GB)'], hang: ban.map((b, i) => [String(i + 1), String(b), String(tong(ban.slice(0, i + 1)))]), dang } })
    const c = (nhan: string, chu: string, hien: number, o: Partial<{ dung: readonly number[]; may: boolean }> = {}): Canh => ({ kieu: 'kho', nhan, chu, ban, hien, dung: o.dung ?? [], may: o.may ?? false, giaTang: gt, phu: phu(hien - 1) })
    return moKe<Canh>([
      c('Ngày 1', `Lần đầu phải chép tất cả: ${GOC} GB.`, 1),
      c('Ngày 2', gt ? `Chỉ chép phần mới thêm hôm nay: ${THEM} GB.` : `Chép lại tất cả, cũ lẫn mới: ${ban[1]} GB.`, 2),
      c('Sau 5 ngày', gt ? `Bốn bản sau đều nhỏ. Tổng cộng ${tong(ban)} GB.` : `Mỗi bản đều chứa lại những thứ cũ. Tổng cộng ${tong(ban)} GB.`, LAN),
      c('Khôi phục', gt ? 'Phải ghép đủ cả năm bản theo thứ tự. Hỏng một bản ở giữa là đứt chuỗi.' : 'Chỉ cần bản cuối cùng là đủ, làm rất nhanh.', LAN, { dung, may: true }),
      c('So hai kiểu', gt ? 'Gia tăng: ít tốn chỗ, chép nhanh, khôi phục lâu hơn. Thường xen vài bản đầy đủ.' : 'Đầy đủ: khôi phục đơn giản nhưng tốn chỗ và chép lâu.', LAN, { dung, may: true }),
    ])
  }
  const i = p.suCo
  const phu = (xet: number): PhuKe => ({ bang: { dau: ['Bản sao để ở', SU_CO[i]], hang: NOI.map((x, j) => [x, j <= xet ? (CON[i][j] ? 'còn' : 'mất') : '']), dang: xet < NOI.length ? xet : undefined } })
  const c = (nhan: string, chu: string, xet: number, ketLuan = false): Canh => ({ kieu: 'noi', nhan, chu, suCo: i, xet, ketLuan, phu: phu(xet) })
  return moKe<Canh>([
    c(SU_CO[i], ['Ổ cứng trong máy hỏng. Xem bản sao nào còn dùng được.', 'Mã độc khóa hết tệp để đòi tiền. Xem bản sao nào còn dùng được.', 'Lửa cháy cả căn phòng. Xem bản sao nào còn dùng được.'][i], -1),
    ...NOI.map((x, j) => c(CON[i][j] ? 'Còn' : 'Mất', `${x}: ${VI_SAO[i][j]}`, j)),
    c('Ít nhất 2 nơi', 'Một bản để gần cho tiện, một bản ở nơi khác. Thỉnh thoảng mở thử xem có đọc được không.', NOI.length, true),
  ])
}
