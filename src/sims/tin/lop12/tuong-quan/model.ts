// Model: hệ số tương quan r (hàm CORREL). Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 3, Bài 14 (trang 82 tới 85): r dương là cùng chiều, r âm là ngược chiều, các cặp (X, Y) phải giữ đúng thứ tự, nên có từ 5 cặp trở lên.
// TODO-KIEMTRA: số trang và các mốc gọi tên mạnh, vừa, yếu (ví dụ trong sách theo giáo án trên mạng: 0,32 là yếu, 0,88 là mạnh). Bài này tạm dùng mốc 0,5 và 0,7.
// r = Σ(x − x̄)(y − ȳ) / √(Σ(x − x̄)² · Σ(y − ȳ)²). Mẫu số bằng 0 thì r không xác định.
// Mọi bộ số đều tự đặt để dễ nhìn, không phải số khảo sát.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { cham: 0, goc: 1, la: 2, nhan: 3 }
export type Diem = readonly [number, number]
export interface Bo {
  x: string
  y: string
  ds: readonly Diem[]
}
export const BO: readonly Bo[] = [
  { x: 'Giờ ôn', y: 'Điểm', ds: [[1, 3], [2, 4], [3, 6], [5, 5], [6, 7], [7, 8], [9, 9]] },
  { x: 'Giờ lướt mạng', y: 'Điểm', ds: [[1, 9], [2, 8], [3, 8], [5, 5], [6, 6], [7, 3], [9, 2]] },
  { x: 'Số đôi giày', y: 'Điểm', ds: [[1, 6], [2, 3], [3, 8], [5, 5], [6, 9], [7, 4], [9, 6]] },
]
/** Cây kem bán được và lượt người đi bơi theo nhiệt độ trong ngày (chục cây, chục người, °C). */
export const KEM: readonly (readonly [number, number, number])[] = [[1, 2, 22], [2, 2, 24], [4, 3, 27], [5, 6, 30], [7, 6, 32], [8, 9, 35], [9, 9, 37]]
export const tb = (a: readonly number[]): number => a.reduce((s, x) => s + x, 0) / a.length
export function tuongQuan(ds: readonly Diem[]): number | null {
  const [mx, my] = [tb(ds.map((d) => d[0])), tb(ds.map((d) => d[1]))]
  let [xy, xx, yy] = [0, 0, 0]
  for (const [x, y] of ds) {
    xy += (x - mx) * (y - my)
    xx += (x - mx) ** 2
    yy += (y - my) ** 2
  }
  return xx * yy > 0 ? xy / Math.sqrt(xx * yy) : null
}
export type Goc = 'cung' | 'nguoc' | 'giua'
/** Tích hai độ lệch dương thì kéo r lên, âm thì kéo r xuống. */
export const gocCua = ([x, y]: Diem, mx: number, my: number): Goc => ((x - mx) * (y - my) > 0 ? 'cung' : (x - mx) * (y - my) < 0 ? 'nguoc' : 'giua')
export function goiTen(r: number | null): string {
  if (r === null) return 'không tính được'
  const m = Math.abs(r)
  if (m < 0.5) return 'tương quan yếu'
  return `${r > 0 ? 'cùng chiều' : 'ngược chiều'}, ${m >= 0.7 ? 'mạnh' : 'vừa'}`
}
const so = (x: number): string => String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−')
export const chuR = (r: number | null): string => (r === null ? 'r = ?' : `r = ${so(r)}`)

export type Canh = LoiKe & { phu: PhuKe } & {
  tenX: string
  tenY: string
  ds: readonly Diem[]
  /** Số chấm đã hiện. */
  hien: number
  tb: Diem | null
  goc: readonly Goc[] | null
  r: number | null
  chuR: string | null
  ten: string
  la: Diem | null
  /** Bước cuối: hiện mặt trời là nguyên nhân chung (2), chỉ hiện dấu hỏi (1). */
  chung: 0 | 1 | 2
}
export const CHU = { cung: '+', nguoc: '−', la: 'điểm lạ', nong: 'Trời nóng', kem: 'Bán kem', boi: 'Đi bơi', hoi: '?' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.nhan) {
    const ds = KEM.map(([a, b]) => [a, b] as const)
    const r = tuongQuan(ds)
    const xet = p.xem === 1
    const c = (nhan: string, chu: string, hien: number, chung: 0 | 1 | 2, coR = true): Canh => ({
      nhan, chu, tenX: 'Kem (chục cây)', tenY: 'Đi bơi (chục người)', ds, hien, tb: null, goc: null, r, chuR: coR ? chuR(r) : null, ten: goiTen(r), la: null, chung,
      phu: { bang: { dau: chung === 2 ? ['Kem', 'Đi bơi', 'Nhiệt độ'] : ['Kem', 'Đi bơi'], hang: KEM.map(([a, b, t]) => (chung === 2 ? [String(a), String(b), `${t} °C`] : [String(a), String(b)])) } },
    })
    return moKe<Canh>([
      c('Kem và bơi', 'Mỗi chấm là một ngày: bán được bao nhiêu kem, có bao nhiêu người đi bơi.', ds.length, 0, false),
      c('r rất cao', `${chuR(r)}, ${goiTen(r)}. Vậy ăn kem khiến người ta đi bơi?`, ds.length, 1),
      ...(xet
        ? [
            c('Trời nóng', 'Ghi thêm nhiệt độ. Trời càng nóng, kem bán càng chạy, người đi bơi cũng càng đông.', ds.length, 2),
            c('Kết luận', 'Cả hai cùng do trời nóng. r cao chỉ nói hai việc đi cùng nhau, không chỉ ra nguyên nhân.', ds.length, 2),
          ]
        : [c('Khoan đã', 'r không trả lời được câu này. Hãy tìm xem có việc thứ ba tác động lên cả hai không.', ds.length, 1)]),
    ])
  }
  const bo = BO[p.buoc === BUOC.la ? 0 : p.bo]
  const goc = bo.ds
  const la: Diem | null = p.buoc === BUOC.la ? [p.xLa, p.yLa] : null
  const ds = la ? [...goc, la] : goc
  const [mx, my] = [tb(ds.map((d) => d[0])), tb(ds.map((d) => d[1]))]
  const r = tuongQuan(ds)
  const cs = ds.map((d) => gocCua(d, mx, my))
  const dem = (g: Goc) => cs.filter((x) => x === g).length
  const c = (nhan: string, chu: string, o: Partial<{ hien: number; tb: boolean; goc: boolean; r: boolean; dang: number; ds: readonly Diem[]; la: boolean }> = {}): Canh => {
    const d = o.ds ?? ds
    const rr = tuongQuan(d)
    const hien = o.hien ?? d.length
    return {
      nhan, chu, tenX: bo.x, tenY: bo.y, ds: d, hien, tb: o.tb ? [mx, my] : null, goc: o.goc ? cs : null, r: rr, chuR: o.r ? chuR(rr) : null, ten: goiTen(rr), la: o.la === false ? null : la, chung: 0,
      phu: { bang: { dau: o.goc ? [bo.x, bo.y, 'Góc'] : [bo.x, bo.y], hang: d.map((e, i) => (o.goc ? [so(e[0]), so(e[1]), cs[i] === 'cung' ? '+' : cs[i] === 'nguoc' ? '−' : '0'] : [so(e[0]), so(e[1])])), dang: o.dang } },
    }
  }
  if (p.buoc === BUOC.cham)
    return moKe<Canh>([
      c('Cặp đầu tiên', `Một bạn: ${bo.x.toLowerCase()} ${goc[0][0]}, điểm ${goc[0][1]}. Chấm vào đúng chỗ.`, { hien: 1, dang: 0 }),
      c('Cặp thứ hai', 'Hai số của cùng một bạn phải đi với nhau. Đảo thứ tự một cột là sai hết.', { hien: 2, dang: 1 }),
      c('Đủ 7 bạn', ['Các chấm đi chếch lên: ôn nhiều thường điểm cao.', 'Các chấm đi chếch xuống: lướt mạng nhiều thường điểm thấp.', 'Các chấm tản mát, không theo hướng nào.'][p.bo]),
      c('Một con số', `Hàm CORREL tóm cả đám chấm thành ${chuR(r)}: ${goiTen(r)}.`, { r: true }),
    ])
  if (p.buoc === BUOC.goc)
    return moKe<Canh>([
      c('Kẻ trung bình', `Kẻ hai đường qua số trung bình: ngang ${so(mx)}, dọc ${so(my)}. Mặt phẳng chia thành bốn góc.`, { tb: true }),
      c('Góc + và −', 'Trên phải và dưới trái là góc +. Trên trái và dưới phải là góc −.', { tb: true, goc: true }),
      c('Đếm hai phe', `${dem('cung')} chấm ở góc +, ${dem('nguoc')} chấm ở góc −. Chấm càng xa tâm thì kéo càng mạnh.`, { tb: true, goc: true }),
      c(goiTen(r).startsWith('tương') ? 'Kéo hòa nhau' : r !== null && r > 0 ? 'Phe + thắng' : 'Phe − thắng', `Gộp mọi lực kéo lại rồi thu về khoảng từ −1 tới 1, được ${chuR(r)}.`, { tb: true, goc: true, r: true }),
    ])
  const r0 = tuongQuan(goc)
  return moKe<Canh>([
    c('Bảy bạn', `Dữ liệu cũ, ${chuR(r0)}.`, { ds: goc, r: true, la: false }),
    c('Thêm một bạn', `Bạn thứ tám ở (${so(p.xLa)}; ${so(p.yLa)}). ${chuR(r)}: ${goiTen(r)}. Kéo chấm đỏ để thử chỗ khác.`, { tb: true, r: true, dang: ds.length - 1 }),
  ])
}
