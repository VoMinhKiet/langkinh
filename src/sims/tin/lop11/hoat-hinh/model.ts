// Model: bảng phân cảnh ba phần, khung khóa và khung chen giữa. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề "Thực hành sử dụng phần mềm làm phim hoạt hình" (Bài 6 tới Bài 10): phim có mở đầu, phần giữa, kết thúc.
// TODO-KIEMTRA: số trang. Khái niệm khung khóa và khung chen giữa là phần giải thích thêm cách phần mềm làm nhân vật chuyển động, cần đối chiếu cách gọi trong SGK.
// Vị trí khung thứ i trong n khung: t = i/(n − 1); đều: x = t; nhanh dần: x = t²; chậm dần: x = 1 − (1 − t)². Đường nảy: y = 4·h·x·(1 − x).
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { phanCanh: 0, chen: 1, nhip: 2, nay: 3 }
/** Quãng đường bóng đi (ô). */
export const DAI = 12
export const PHAN = [
  { ten: 'Mở đầu', ta: 'Bạn nhỏ chơi bóng' },
  { ten: 'Phần giữa', ta: 'Bóng mắc trên cây' },
  { ten: 'Kết thúc', ta: 'Có thang, lấy được bóng' },
] as const
export const TEN_NHIP = ['đều', 'nhanh dần', 'chậm dần'] as const
/** Phần quãng đường đã đi khi hết `t` phần thời gian. */
export const di = (t: number, nhip: number): number => (nhip === 1 ? t * t : nhip === 2 ? 1 - (1 - t) ** 2 : t)
export const cacKhung = (chen: number, nhip: number): number[] => Array.from({ length: chen + 2 }, (_, i) => di(i / (chen + 1), nhip))
export const doCao = (x: number, h: number): number => 4 * h * x * (1 - x)
const so = (x: number): string => String(Math.round(x * 10) / 10).replace('.', ',')

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'phan'; hien: readonly boolean[]; dang: number; xem: 'hieu' | 'roi' | null }
    | { kieu: 'phim'; khung: readonly number[]; ve: readonly number[]; khoa: readonly number[]; cao: number; o: number; chay: boolean; do: readonly number[]; dinh: boolean }
  )
export const CHU = { khoa: 'khung khóa', trong: '?', hieu: 'Hiểu rồi!', roi: 'Thang ở đâu ra?' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.phanCanh) {
    const bo = p.thieu === 1
    const phu = (dang: number): PhuKe => ({ bang: { dau: ['Phần', 'Chuyện xảy ra'], hang: PHAN.map((x, i) => [x.ten, bo && i === 1 ? '(chưa có)' : x.ta]), dang } })
    const c = (nhan: string, chu: string, k: number, dang: number, xem: 'hieu' | 'roi' | null = null): Canh => ({ kieu: 'phan', nhan, chu, hien: PHAN.map((_, i) => i < k && !(bo && i === 1)), dang, xem, phu: phu(dang) })
    return moKe<Canh>([
      c('Mở đầu', 'Giới thiệu nhân vật và nơi chốn: một bạn nhỏ chơi bóng ngoài vườn.', 1, 0),
      bo ? c('Bỏ trống', 'Phần giữa chưa vẽ, định bụng người xem tự hiểu.', 2, 1) : c('Phần giữa', 'Rắc rối xuất hiện: quả bóng mắc trên cây. Đây là phần khiến người ta muốn xem tiếp.', 2, 1),
      c('Kết thúc', 'Rắc rối được giải quyết: có chiếc thang, bạn nhỏ lấy lại được bóng.', 3, 2),
      bo ? c('Khó hiểu', 'Người xem không biết bóng bị mắc nên không hiểu chiếc thang để làm gì.', 3, -1, 'roi') : c('Liền mạch', 'Ba phần nối nhau bằng nguyên nhân và kết quả. Giờ mới bắt tay vẽ từng cảnh.', 3, -1, 'hieu'),
    ])
  }
  const nhip = p.buoc === BUOC.chen ? 0 : p.nhip
  const cao = p.buoc === BUOC.nay ? p.cao : p.buoc === BUOC.chen ? 3 : 0
  const khung = cacKhung(p.chen, nhip)
  const n = khung.length
  const cuoi = n - 1
  const tatCa = khung.map((_, i) => i)
  const c = (nhan: string, chu: string, ve: readonly number[], o: number, x: Partial<{ chay: boolean; do: number[]; khoa: number[] }> = {}): Canh => ({
    kieu: 'phim', nhan, chu, khung, ve, o, cao, khoa: x.khoa ?? [0, cuoi], chay: x.chay ?? false, do: x.do ?? [], dinh: p.buoc === BUOC.nay && !x.chay,
    phu: { bang: { dau: ['Khung', 'Đi được', 'Cao'], hang: khung.map((v, i) => [String(i + 1), ve.includes(i) ? `${so(v * DAI)} ô` : '', ve.includes(i) ? `${so(doCao(v, cao))} ô` : '']), dang: o } },
  })
  if (p.buoc === BUOC.chen) {
    const giua = Math.round(cuoi / 2)
    return moKe<Canh>([
      c('Khung khóa 1', 'Người vẽ đặt quả bóng ở chỗ bắt đầu. Đây là một khung khóa.', [0], 0, { khoa: [0] }),
      c('Khung khóa 2', `Đặt thêm quả bóng ở chỗ kết thúc, cách ${DAI} ô.`, [0, cuoi], cuoi),
      c('Chen giữa', `Máy tính ra khung ${giua + 1}: đi được ${so(khung[giua] * DAI)} ô, cao ${so(doCao(khung[giua], cao))} ô.`, [0, giua, cuoi], giua),
      c('Chen đủ', `Thêm ${p.chen} khung chen giữa, cả đoạn có ${n} khung. Người vẽ chỉ làm hai khung.`, tatCa, 0),
      c('Chiếu thử', 'Lật nhanh qua từng khung, mắt thấy quả bóng đang nảy đi.', tatCa, cuoi, { chay: true }),
    ])
  }
  const dau = (khung[1] - khung[0]) * DAI
  const het = (khung[cuoi] - khung[cuoi - 1]) * DAI
  if (p.buoc === BUOC.nhip)
    return moKe<Canh>([
      c('Hai khóa', `Hai khung khóa như cũ, vẫn ${p.chen} khung ở giữa. Chỉ đổi chỗ đặt các khung.`, [0, cuoi], 0),
      c(nhip === 0 ? 'Cách đều' : nhip === 1 ? 'Dày rồi thưa' : 'Thưa rồi dày', nhip === 0 ? 'Các khung cách nhau bằng nhau.' : nhip === 1 ? 'Lúc đầu các khung sát nhau, về sau cách xa dần.' : 'Lúc đầu các khung cách xa, về sau sát lại.', tatCa, 0),
      c('So khoảng', `Khoảng đầu ${so(dau)} ô, khoảng cuối ${so(het)} ô. Khung nào cũng chiếu lâu như nhau.`, tatCa, 0, { do: [0, cuoi - 1] }),
      c('Chiếu thử', nhip === 0 ? 'Mỗi khung đi một đoạn bằng nhau, bóng lăn đều.' : nhip === 1 ? 'Càng về sau mỗi khung đi càng xa, bóng lăn nhanh dần.' : 'Càng về sau mỗi khung đi càng ngắn, bóng lăn chậm dần rồi dừng.', tatCa, cuoi, { chay: true }),
    ])
  return moKe<Canh>([
    c('Đỉnh cú nảy', `Đỉnh ở giữa cao ${so(cao)} ô. Kéo hình thoi lên xuống, mọi khung chen tự tính lại.`, tatCa, 0),
    c('Chiếu thử', `Bóng nảy ${TEN_NHIP[nhip]}, cao nhất ${so(cao)} ô, qua ${n} khung.`, tatCa, cuoi, { chay: true }),
  ])
}
