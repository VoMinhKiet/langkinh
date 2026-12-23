// Model: nguyên lí của cảm biến siêu âm và cảm biến dò vạch hai mắt, động cơ servo quay đầu cảm biến. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức, Bài 1 "Cấu tạo chung của robot giáo dục", Bài 2 "Bảng mạch điều khiển và cơ cấu chấp hành", Bài 3 "Cảm biến và phụ kiện dùng trong robot" (tên bài và mục tiêu đọc từ giáo án trên mạng). TODO-KIEMTRA: số trang, kiểu cảm biến trong sách.
// Khoảng cách d = v · t / 2, v là tốc độ âm thanh trong không khí, lấy tròn 340 m/s = 34 cm mỗi mili giây.
// ĐƠN GIẢN HÓA (ghi trong content.md): sóng đi thẳng và dội thẳng về; mắt dò vạch chỉ có hai mức trắng, đen; kích thước vạch và khoảng cách hai mắt do bài tự đặt.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { phan: 0, sieuAm: 1, vach: 2, quet: 3 }
/** Tốc độ âm thanh, cm mỗi mili giây. */
export const V_AM = 34
/** Thời gian sóng đi tới vật cách `kc` cm rồi về, mili giây. */
export const thoiGianSong = (kc: number): number => (2 * kc) / V_AM
export const khoangCach = (t: number): number => (V_AM * t) / 2

/** Hai mắt đặt cách tâm xe ngần này, nửa bề rộng vạch là ngần kia (cm). */
export const MAT = 1.5
export const NUA_VACH = 1
/** Mắt ở toạ độ x (gốc là giữa vạch) có thấy đen không. */
export const thayDen = (x: number): boolean => Math.abs(x) <= NUA_VACH
export type Lai = 'thang' | 'trai' | 'phai' | 'lac'
/** Xe lệch `lech` cm so với giữa vạch (dương là lệch sang phải): mỗi mắt thấy gì và phải lái thế nào. */
export function doVach(lech: number): { trai: boolean; phai: boolean; lai: Lai } {
  const [trai, phai] = [thayDen(lech - MAT), thayDen(lech + MAT)]
  return { trai, phai, lai: trai ? 'trai' : phai ? 'phai' : Math.abs(lech) < MAT ? 'thang' : 'lac' }
}

export const AN_TOAN = 30
/** Hướng thoáng nhất trong ba hướng [trái, giữa, phải]; bằng nhau thì ưu tiên đi thẳng. −1: phía nào cũng quá gần. */
export function chonHuong(kc: readonly number[]): number {
  let tot = 1
  for (const i of [0, 2]) if (kc[i] > kc[tot]) tot = i
  return kc[tot] < AN_TOAN ? -1 : tot
}
export const GOC_QUET = [-60, 0, 60]

export type Phan = 'mat' | 'mach' | 'dongCo'
export type Canh = LoiKe & { phu?: PhuKe } & (
    | { kieu: 'phan'; noi: readonly Phan[]; /** Bánh xe đã quay tới góc này (độ). */ quay: number }
    | { kieu: 'song'; kc: number; /** Sóng đi từ đâu tới đâu, tính theo phần đường: 0 là ở robot, 1 là ở thùng. */ song: readonly [number, number] | null; ms: number; ketQua: boolean }
    | { kieu: 'vach'; lech: number; soi: 0 | 1 | 2; trai: boolean; phai: boolean; lai: Lai | null }
    | { kieu: 'quet'; kc: readonly number[]; goc: number; da: number; chon: number | null; than: number }
  )
export const CHU = {
  mat: 'Cảm biến', mach: 'Bảng mạch', dongCo: 'Động cơ', phat: 'phát', nghe: 'nghe', trang: 'trắng', den: 'đen',
  lai: { thang: 'Đi thẳng', trai: 'Rẽ trái', phai: 'Rẽ phải', lac: 'Lạc vạch' },
  huong: ['Trái', 'Trước', 'Phải'], ms: 'ms', cm: 'cm', matTrai: 'Mắt trái', matPhai: 'Mắt phải', lui: 'Lùi',
}
const so = (x: number, n = 2) => formatDecimal(x, n)
const LAI: Record<Lai, [string, string]> = {
  thang: ['Đi thẳng', 'Vạch nằm giữa hai mắt nên cả hai cùng thấy trắng. Hai bánh quay đều nhau.'],
  trai: ['Rẽ trái', 'Mắt trái chạm vạch, tức là xe đã lệch sang phải. Cho bánh trái quay chậm lại.'],
  phai: ['Rẽ phải', 'Mắt phải chạm vạch, tức là xe đã lệch sang trái. Cho bánh phải quay chậm lại.'],
  lac: ['Lạc vạch', 'Hai mắt cùng thấy trắng, nhưng vì xe đã ra khỏi vạch. Phải nhớ lần trước thấy đen ở bên nào.'],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.phan) {
    const c = (nhan: string, chu: string, noi: readonly Phan[], quay = 0): Canh => ({ kieu: 'phan', nhan, chu, noi, quay })
    return moKe<Canh>([
      c('Ba phần', 'Robot giáo dục nào cũng có ba phần chính: cảm biến, bảng mạch điều khiển và động cơ.', []),
      c('Cảm biến', 'Thu thông tin xung quanh: phía trước còn bao xa, dưới sàn là trắng hay đen.', ['mat']),
      c('Bảng mạch', 'Nhận số đo từ cảm biến, chạy chương trình rồi quyết định làm gì tiếp.', ['mach']),
      c('Động cơ', 'Là cơ cấu chấp hành: nhận lệnh từ bảng mạch và làm bánh xe quay.', ['dongCo'], 360),
      c('Cả vòng', 'Đo, quyết định, làm, rồi lại đo. Vòng này lặp đi lặp lại rất nhanh suốt lúc robot chạy.', ['mat', 'mach', 'dongCo'], 1080),
    ])
  }
  if (p.buoc === BUOC.sieuAm) {
    const t = thoiGianSong(p.kc)
    const buoc = ['Phát tiếng siêu âm, bấm giờ', 'Sóng dội về, dừng giờ', 't = thời gian đo được', 'quãng đường = 34 × t', 'khoảng cách = quãng đường : 2']
    const c = (nhan: string, chu: string, song: readonly [number, number] | null, ms: number, dang: number, ketQua = false): Canh => ({ kieu: 'song', nhan, chu, song, ms, kc: p.kc, ketQua, phu: { buoc: { buoc, dang } } })
    return moKe<Canh>([
      c('Còn bao xa?', 'Trước mặt là thùng hàng. Robot không có mắt, nó đo bằng tiếng dội.', null, 0, 0),
      c('Phát sóng', 'Đầu bên này kêu một tiếng siêu âm, cao tới mức tai người không nghe được.', [0, 1], t / 2, 1),
      c('Dội về', 'Sóng chạm thùng rồi dội lại. Đầu bên kia nghe thấy thì dừng đồng hồ.', [1, 0], t, 2),
      c(`${so(t)} ms`, `Cả đi lẫn về hết ${so(t)} mili giây. Mỗi mili giây âm thanh đi được ${V_AM} cm.`, null, t, 3),
      c('Cả hai lượt', `${V_AM} × ${so(t)} = ${so(2 * p.kc, 0)} cm. Đây là quãng đường của cả lượt đi lẫn lượt về.`, null, t, 4),
      c(`${so(p.kc, 0)} cm`, `Chia đôi còn ${so(p.kc, 0)} cm: đúng bằng khoảng cách tới thùng hàng.`, null, t, 5, true),
    ])
  }
  if (p.buoc === BUOC.vach) {
    const k = doVach(p.lech)
    const mau = (den: boolean, ben: string) => (den ? `Mắt ${ben} nằm trên vạch đen: ánh sáng bị hút gần hết, hầu như không có tia nào dội lên.` : `Mắt ${ben} nằm trên sàn trắng: ánh sáng dội lên nhiều.`)
    const c = (nhan: string, chu: string, soi: 0 | 1 | 2, lai: Lai | null): Canh => ({ kieu: 'vach', nhan, chu, soi, lai, lech: p.lech, trai: k.trai, phai: k.phai })
    return moKe<Canh>([
      c('Hai mắt', 'Dưới gầm xe có hai mắt, đặt hai bên vạch. Mỗi mắt tự chiếu đèn xuống sàn.', 0, null),
      c(`Trái: ${k.trai ? CHU.den : CHU.trang}`, mau(k.trai, 'trái'), 1, null),
      c(`Phải: ${k.phai ? CHU.den : CHU.trang}`, mau(k.phai, 'phải'), 2, null),
      c(LAI[k.lai][0], LAI[k.lai][1], 0, k.lai),
    ])
  }
  const kc = [p.trai, p.giua, p.phai]
  const chon = chonHuong(kc)
  const bang = (da: number, dang: number): PhuKe => ({ bang: { dau: ['Hướng', 'Góc servo', 'Đo được'], hang: kc.map((k, i) => [CHU.huong[i], `${GOC_QUET[i]}°`, i < da ? `${k} cm` : '']), dang } })
  const c = (nhan: string, chu: string, goc: number, da: number, o: Partial<{ chon: number; than: number }> = {}): Canh => ({ kieu: 'quet', nhan, chu, kc, goc, da, chon: o.chon ?? null, than: o.than ?? 0, phu: bang(da, o.chon === undefined ? da - 1 : o.chon) })
  return moKe<Canh>([
    c('Động cơ servo', 'Cảm biến gắn trên động cơ servo, loại quay tới đúng một góc được bảo rồi dừng.', 0, 0),
    ...kc.map((k, i) => c(`${['Nhìn trái', 'Nhìn thẳng', 'Nhìn phải'][i]}`, `Servo quay tới ${GOC_QUET[i]}°, cảm biến đo được ${k} cm.`, GOC_QUET[i], i + 1)),
    chon < 0
      ? c('Bí lối', `Phía nào cũng gần hơn ${AN_TOAN} cm. Robot lùi lại rồi đo lần nữa.`, 0, 3, { chon })
      : c('So sánh', `Số lớn nhất là ${kc[chon]} cm, ở ${['bên trái', 'phía trước', 'bên phải'][chon]}. Lối đó thoáng nhất.`, 0, 3, { chon }),
    ...(chon < 0 ? [] : [c(chon === 1 ? 'Đi thẳng' : chon === 0 ? 'Rẽ trái' : 'Rẽ phải', chon === 1 ? 'Phía trước thoáng nhất nên robot cứ đi tiếp.' : 'Robot xoay cả thân về phía đó rồi đi tiếp. Đi một đoạn lại dừng và đo.', 0, 3, { chon, than: GOC_QUET[chon] })]),
  ])
}
