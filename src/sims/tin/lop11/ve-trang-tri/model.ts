// Model: chiếc lá là phần chung của hai hình tròn bằng nhau, xoay đều quanh một tâm. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề "Thực hành sử dụng phần mềm vẽ trang trí": phép ghép hình, nhóm đối tượng, nhân bản và xoay. TODO-KIEMTRA: số trang, tên bài.
// Hai hình tròn bán kính R, tâm cách nhau d (0 < d < 2R). Phần chung dài 2√(R² − d²/4), rộng 2R − d, góc ở đầu lá 2·arccos(d/2R).
// n cánh xoay đều: mỗi lần 360°/n. Đầu lá đặt ngay tâm thì các cánh không đè nhau khi góc đầu lá không quá 360°/n.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { cat: 0, nhom: 1, xoay: 2, phoi: 3 }
/** Bán kính hai hình tròn (cm). */
export const R = 5
export const la = (d: number): { dai: number; rong: number; goc: number } => ({ dai: 2 * Math.sqrt(R * R - (d * d) / 4), rong: 2 * R - d, goc: (2 * Math.acos(d / (2 * R)) * 180) / Math.PI })
export const gocXoay = (n: number): number => 360 / n
export const deNhau = (d: number, n: number): boolean => la(d).goc > gocXoay(n) + 1e-9
const so = (x: number): string => String(Math.round(x * 10) / 10).replace('.', ',')

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'cat'; d: number; muc: 0 | 1 | 2 | 3 | 4 }
    | { kieu: 'hoa'; d: number; n: number; so: number; xa: number; nghieng: number; coGan: number; tia: boolean; xong: boolean }
  )
export const CHU = { goc: (n: number) => `${so(gocXoay(n))}°`, dai: (d: number) => `${so(la(d).dai)} cm`, rong: (d: number) => `${so(la(d).rong)} cm` }
export function init(p: Params): KeVaChoi<Canh> {
  const d = p.cach
  const l = la(d)
  if (p.buoc === BUOC.cat) {
    const vat = ['Hình tròn trái', 'Hình tròn phải', 'Chiếc lá', 'Gân lá']
    const phu = (ds: number[], dang: number): PhuKe => ({ bang: { dau: ['Lớp', 'Đối tượng trên trang'], hang: ds.map((v, i) => [String(i + 1), vat[v]]), dang } })
    const c = (muc: 0 | 1 | 2 | 3 | 4, nhan: string, chu: string, ds: number[], dang: number): Canh => ({ kieu: 'cat', nhan, chu, d, muc, phu: phu(ds, dang) })
    return moKe<Canh>([
      c(0, 'Hình tròn 1', `Vẽ một hình tròn bán kính ${R} cm.`, [0], 0),
      c(1, 'Hình tròn 2', `Nhân bản rồi kéo sang phải ${so(d)} cm. Hai hình chồng lên nhau một phần.`, [0, 1], 1),
      c(2, 'Phần chung', 'Lệnh Giao chỉ giữ phần nằm trong cả hai hình tròn.', [0, 1], -1),
      c(3, 'Ra chiếc lá', `Hai hình tròn mất đi, còn lại một chiếc lá dài ${so(l.dai)} cm, rộng ${so(l.rong)} cm.`, [2], 0),
      c(4, 'Thêm gân', 'Vẽ thêm đường gân giữa lá. Giờ trang có hai đối tượng nằm chồng lên nhau.', [2, 3], 1),
    ])
  }
  if (p.buoc === BUOC.nhom) {
    const da = p.nhom === 1
    const n = 8
    const hang = (k: number): string[][] => Array.from({ length: k }, (_, i) => (da ? [`Nhóm ${i + 1}`, 'lá + gân'] : [`Lá ${i + 1}`, i === 0 ? 'gân nằm riêng, không đi theo' : 'không có gân']))
    const c = (nhan: string, chu: string, s: number): Canh => ({ kieu: 'hoa', nhan, chu, d, n, so: s, xa: 1, nghieng: 0, coGan: da ? s : 1, tia: false, xong: false, phu: { bang: { dau: ['Đối tượng', 'Gồm'], hang: hang(s), dang: s - 1 } } })
    return moKe<Canh>([
      c(da ? 'Đã nhóm' : 'Chưa nhóm', da ? 'Chọn cả lá lẫn gân rồi nhóm lại. Từ đây máy coi chúng là một vật.' : 'Lá và gân nằm chồng lên nhau, nhưng với máy đó là hai vật riêng.', 1),
      c('Nhân bản', da ? 'Bấm vào lá là chọn cả nhóm. Bản sao có đủ gân.' : 'Bấm vào lá, nhân bản rồi xoay. Bản sao chỉ có lá, gân ở lại chỗ cũ.', 2),
      c('Thêm nữa', da ? 'Cánh nào cũng đầy đủ như nhau.' : 'Càng nhân bản càng thiếu. Sửa tay từng cánh thì rất lâu.', 5),
      c(da ? 'Đủ 8 cánh' : 'Phải nhóm', da ? 'Nhóm trước, nhân bản sau: làm một lần, đúng mọi cánh.' : 'Quay lại từ đầu, nhóm lá với gân trước rồi mới nhân bản.', 8),
    ])
  }
  const n = p.canh
  const g = gocXoay(n)
  const de = deNhau(d, n)
  if (p.buoc === BUOC.xoay) {
    const c = (nhan: string, chu: string, s: number, xong = false): Canh => ({
      kieu: 'hoa', nhan, chu, d, n, so: s, xa: 0, nghieng: 0, coGan: s, tia: true, xong,
      phu: { bang: { dau: ['Cánh', 'Đã xoay'], hang: Array.from({ length: n }, (_, i) => [String(i + 1), `${so(i * g)}°`]), dang: s - 1 } },
    })
    return moKe<Canh>([
      c('Cánh đầu', 'Đặt đầu lá vào tâm. Tâm xoay phải ở đây, không phải ở giữa lá.', 1),
      c('Chia đều', `Một vòng 360° chia cho ${n} cánh, mỗi lần xoay ${so(g)}°.`, 2),
      c('Lặp lại', `Vẫn một thao tác: nhân bản, xoay thêm ${so(g)}°.`, Math.max(3, Math.ceil(n / 2))),
      c('Khép vòng', `Đủ ${n} cánh thì cánh cuối cách cánh đầu đúng ${so(g)}°, bông hoa khép kín.`, n),
      c(de ? 'Cánh đè nhau' : 'Không đè nhau', de ? `Đầu lá mở ${so(l.goc)}°, rộng hơn phần ${so(g)}° của mỗi cánh nên các cánh chồng lên nhau.` : `Đầu lá mở ${so(l.goc)}°, vừa trong phần ${so(g)}° của mỗi cánh.`, n, true),
    ])
  }
  return moKe<Canh>([
    {
      kieu: 'hoa', nhan: `${n} cánh`, d, n, so: n, xa: p.xa, nghieng: p.nghieng, coGan: n, tia: false, xong: true,
      chu: `Cách tâm ${so(p.xa)} cm, nghiêng ${so(p.nghieng)}°. Chỉ sửa một cánh, cả vòng tự đổi theo.`,
      phu: { bang: { dau: ['Thông số', 'Giá trị'], hang: [['Số cánh', String(n)], ['Mỗi lần xoay', `${so(g)}°`], ['Cách tâm', `${so(p.xa)} cm`], ['Nghiêng', `${so(p.nghieng)}°`], ['Lá dài', `${so(l.dai)} cm`], ['Lá rộng', `${so(l.rong)} cm`]] } },
    },
  ])
}
