// Model: hiệu ứng có nút kích hoạt (Trigger) và sơ đồ liên kết giữa các trang chiếu. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 3 "Thực hành sử dụng phần mềm trình chiếu": Bài 3 (trò chơi tương tác, hiệu ứng có Trigger). TODO-KIEMTRA: số trang.
// Hiệu ứng thường: nằm trong một hàng đợi, bấm bất cứ đâu cũng chạy hiệu ứng kế tiếp. Hiệu ứng có nút kích hoạt: chỉ chạy khi bấm đúng vật đã gắn.
// Khi trình chiếu, bấm vào vùng không có liên kết thì sang trang kế tiếp theo thứ tự, trừ khi đã tắt chuyển trang bằng cú bấm.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { lat: 0, duong: 1, tat: 2 }
export const DAP = [{ chu: '54', dung: false }, { chu: '56', dung: true }, { chu: '64', dung: false }] as const
export const TEN_THE = ['A', 'B', 'C'] as const
/** Thẻ nào chạy hiệu ứng ở lần bấm thứ `lan` (từ 0) khi người chơi bấm thẻ `bam`. */
export const theLat = (trigger: boolean, lan: number, bam: number): number => (trigger ? bam : lan)
export type Trang = 'hoi' | 'dung' | 'sai' | 'sau'
export const THU_TU: readonly Trang[] = ['hoi', 'dung', 'sai', 'sau']
export const TEN_TRANG: Record<Trang, string> = { hoi: 'Câu 1', dung: 'Đúng rồi', sai: 'Chưa đúng', sau: 'Câu 2' }
export interface Noi {
  tu: Trang
  den: Trang
  nhan: string
}
export const lienKet = (coVe: boolean): Noi[] => [
  { tu: 'hoi', den: 'dung', nhan: '56' },
  { tu: 'hoi', den: 'sai', nhan: '54, 64' },
  { tu: 'dung', den: 'sau', nhan: 'Tiếp' },
  ...(coVe ? [{ tu: 'sai', den: 'hoi', nhan: 'Thử lại' } as const] : []),
]
/** Bấm vào vùng trống: sang trang kế tiếp, hoặc đứng yên nếu đã tắt. */
export const bamNgoai = (t: Trang, daTat: boolean): Trang => (daTat ? t : (THU_TU[THU_TU.indexOf(t) + 1] ?? t))

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'trang'; lat: readonly number[]; tro: number | null; moi: number | null; dung: boolean | null; trigger: boolean }
    | { kieu: 'soDo'; o: Trang; noi: readonly Noi[]; dang: number; ngo: boolean }
    | { kieu: 'hang'; o: Trang; tro: Trang | null; tat: boolean; dinh: boolean | null }
  )
export const CHU = { hoi: '7 × 8 = ?', ngo: 'không có lối ra', vung: 'vùng trống', khop: 'khớp', lech: 'lệch', hang: 'Hàng đợi' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.lat) {
    const tg = p.trigger === 1
    const [x, l] = [p.bam, theLat(tg, 0, p.bam)]
    const [X, L] = [TEN_THE[x], TEN_THE[l]]
    const khop = l === x
    const phu = (dang: number): PhuKe => ({ bang: { dau: ['Bấm vào', 'Hiệu ứng chạy'], hang: tg ? TEN_THE.map((t) => [`thẻ ${t}`, `lật thẻ ${t}`]) : TEN_THE.map((t, i) => [`bất cứ đâu, lần ${i + 1}`, `lật thẻ ${t}`]), dang } })
    const c = (nhan: string, chu: string, o: Partial<{ lat: number[]; tro: number; moi: number; dung: boolean; dang: number }> = {}): Canh => ({ kieu: 'trang', nhan, chu, lat: o.lat ?? [], tro: o.tro ?? null, moi: o.moi ?? null, dung: o.dung ?? null, trigger: tg, phu: phu(o.dang ?? -1) })
    const k = [0, 1, 2].find((i) => i !== x && i !== l) ?? 0
    const x2 = tg ? k : x
    const l2 = theLat(tg, 1, x2)
    return moKe<Canh>([
      c('Trang đố', 'Ba thẻ úp, mỗi thẻ có một hiệu ứng lật. Người chơi muốn xem thẻ nào thì bấm thẻ đó.'),
      c(tg ? 'Có nút riêng' : 'Xếp hàng', tg ? 'Mỗi hiệu ứng gắn với một thẻ. Chỉ bấm đúng thẻ đó thì nó mới chạy.' : 'Ba hiệu ứng nằm trong một hàng: A, B, C. Cứ có một cú bấm là hiệu ứng đứng đầu chạy.'),
      c(`Bấm thẻ ${X}`, `Người chơi đoán và bấm vào thẻ ${X}.`, { tro: x }),
      c(`Lật thẻ ${L}`, khop ? `Đúng thẻ vừa bấm.${tg ? '' : ` May là ${L} đang đứng đầu hàng.`}` : `Bấm ${X} nhưng ${L} lật, vì ${L} đứng đầu hàng. Máy không để ý bấm vào đâu.`, { tro: x, lat: [l], moi: l, dung: khop, dang: tg ? x : 0 }),
      c(`Bấm thẻ ${TEN_THE[x2]}`, `Bấm lần nữa, lần này lật thẻ ${TEN_THE[l2]}.${l2 === x2 ? ' Khớp với thẻ vừa bấm.' : ' Vẫn không khớp.'}`, { tro: x2, lat: [l, l2], moi: l2, dung: l2 === x2, dang: tg ? x2 : 1 }),
      c(tg ? 'Đúng ý' : 'Cần Trigger', tg ? 'Thứ tự bấm do người chơi quyết định, trang chiếu thành trò chơi thật.' : 'Muốn bấm thẻ nào lật thẻ đó thì gắn cho mỗi hiệu ứng một nút kích hoạt (Trigger).', { lat: [l, l2] }),
    ])
  }
  if (p.buoc === BUOC.duong) {
    const coVe = p.ve === 1
    const noi = lienKet(coVe)
    const phu = (dang: number): PhuKe => ({ bang: { dau: ['Trang', 'Nút', 'Dẫn tới'], hang: noi.map((n) => [TEN_TRANG[n.tu], n.nhan, TEN_TRANG[n.den]]), dang } })
    const c = (nhan: string, chu: string, o: Trang, dang = -1, ngo = false): Canh => ({ kieu: 'soDo', nhan, chu, o, noi, dang, ngo, phu: phu(dang) })
    const dung = [c('Chọn 56', 'Nút 56 dẫn tới trang Đúng rồi.', 'dung', 0), c('Tiếp', 'Nút Tiếp đưa sang Câu 2. Trò chơi chạy đúng ý.', 'sau', 2)]
    return moKe<Canh>([
      c('Bốn trang', 'Mỗi nút trên trang gắn một liên kết. Vẽ mũi tên ra thì được sơ đồ đường đi.', 'hoi'),
      ...(p.chon === 1
        ? dung
        : [
            c('Chọn 54', 'Nút 54 và 64 cùng dẫn tới trang Chưa đúng.', 'sai', 1),
            ...(coVe ? [c('Thử lại', 'Nút Thử lại đưa về Câu 1 để chọn lại.', 'hoi', 3), ...dung] : [c('Mắc kẹt', 'Trang này không có nút nào. Vào được mà không ra được: một ngõ cụt.', 'sai', -1, true)]),
          ]),
      c('Kiểm tra', p.chon === 0 && !coVe ? 'Thêm nút Thử lại nối về Câu 1. Trang nào cũng cần ít nhất một lối ra.' : 'Trước khi chiếu, đi thử mọi mũi tên: trang nào cũng phải có lối vào và lối ra.', p.chon === 0 && !coVe ? 'sai' : 'sau', -1, p.chon === 0 && !coVe),
    ])
  }
  const tat = p.khoa === 1
  const den = bamNgoai('hoi', tat)
  const phu: PhuKe = { bang: { dau: ['Bấm vào', 'Kết quả'], hang: [['nút 56', 'Đúng rồi'], ['nút 54, 64', 'Chưa đúng'], ['vùng trống', tat ? 'đứng yên' : `${TEN_TRANG[den]} (trang kế tiếp)`]], dang: 2 } }
  const c = (nhan: string, chu: string, o: Trang, tro: Trang | null = null, dinh: boolean | null = null): Canh => ({ kieu: 'hang', nhan, chu, o, tro, tat, dinh, phu })
  return moKe<Canh>([
    c('Thứ tự trang', 'Trong tệp, bốn trang nằm nối tiếp nhau. Trang Đúng rồi đứng ngay sau Câu 1.', 'hoi'),
    c('Bấm bừa', 'Người chơi không biết đáp án, bấm đại vào vùng trống của trang.', 'hoi', 'hoi'),
    tat
      ? c('Đứng yên', 'Đã tắt chuyển trang bằng cú bấm, nên vùng trống không làm gì cả.', den, 'hoi', true)
      : c('Lọt qua', 'Bấm vùng trống nghĩa là "sang trang kế tiếp", mà trang kế là Đúng rồi. Không trả lời vẫn thắng.', den, 'hoi', false),
    tat ? c('Phải chọn', 'Muốn đi tiếp chỉ còn cách bấm một trong ba đáp án. Trò chơi đã công bằng.', 'hoi', null, true) : c('Cách bịt', 'Bỏ chọn "chuyển trang khi bấm chuột" ở mọi trang của trò chơi, chỉ để lại các nút.', den, null, false),
  ])
}
