// Model: hàm tìm kiếm VLOOKUP (khớp đúng và khớp theo bậc), hàm IF và TODAY trong một tờ báo giá. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Tin học ứng dụng), Kết nối tri thức, Bài 3 "Xây dựng dự toán với hàm điều kiện", Bài 4 "Hoàn thiện dự toán với hàm tìm kiếm", Bài 6 "Tạo và xuất báo giá với hàm thời gian" (trang 49, 50 nói về NOW, TODAY, theo giáo án trên mạng). Sản phẩm trong sách cũng là báo giá dịch vụ du lịch. TODO-KIEMTRA: số trang.
// Mọi đơn giá, bậc giảm giá và hạn báo giá đều do bài tự đặt. Đơn vị tiền: nghìn đồng.
// VLOOKUP khớp đúng (tham số cuối FALSE): dò từ trên xuống, dừng ở dòng đầu tiên trùng mã; không có thì #N/A.
// VLOOKUP khớp theo bậc (TRUE): cột đầu phải tăng dần, kết quả là dòng cuối cùng có mốc không vượt quá giá trị cần tra.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { tra: 0, bac: 1, bao: 2 }
export interface DichVu {
  ma: string
  ten: string
  gia: number
}
export const BANG_GIA: readonly DichVu[] = [
  { ma: 'XE', ten: 'Xe đưa đón', gia: 120 },
  { ma: 'PHONG', ten: 'Phòng nghỉ', gia: 350 },
  { ma: 'AN', ten: 'Bữa ăn', gia: 180 },
  { ma: 'VE', ten: 'Vé tham quan', gia: 60 },
  { ma: 'HDV', ten: 'Dẫn đoàn', gia: 40 },
]
export const MA_TRA = [...BANG_GIA.map((d) => d.ma), 'ANN']
/** [từ bao nhiêu khách, giảm mấy phần trăm] */
export const BAC: readonly (readonly [number, number])[] = [[1, 0], [10, 5], [20, 10], [40, 15]]
export const HAN = 7

/** Khớp đúng: số thứ tự dòng tìm thấy, −1 là #N/A. */
export const traDung = (ma: string): number => BANG_GIA.findIndex((d) => d.ma === ma)
/** Khớp theo bậc: số thứ tự dòng có mốc lớn nhất mà không vượt quá `n`. */
export const traBac = (n: number, bac: readonly (readonly [number, number])[] = BAC): number => bac.reduce((k, b, i) => (b[0] <= n ? i : k), -1)
export const layCot = (d: DichVu, cot: number): string => (cot === 2 ? d.ten : String(d.gia))
export interface BaoGia {
  motKhach: number
  tong: number
  giam: number
  tra: number
  conHan: boolean
}
export function lapBaoGia(khach: number, mo: number): BaoGia {
  const motKhach = BANG_GIA.reduce((s, d) => s + d.gia, 0)
  const tong = motKhach * khach
  const giam = (tong * BAC[traBac(khach)][1]) / 100
  return { motKhach, tong, giam, tra: tong - giam, conHan: mo <= HAN }
}
const nghin = (n: number): string => Math.round(n * 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'tu'; ct: string; ma: string; dang: number; mo: number; lay: string | null; loi: boolean; cot: number }
    | { kieu: 'bac'; ct: string; khach: number; dang: number; chan: number; ketQua: string | null }
    | { kieu: 'giay'; ct: string; dong: readonly { ten: string; so: string; dam?: boolean }[]; dau: 'con' | 'het' | null; khach: number }
  )
export const CHU = { tu: 'Tủ giá', bac: (i: number) => `từ ${BAC[i][0]}`, giam: (i: number) => `giảm ${BAC[i][1]}%`, bao: 'BÁO GIÁ', con: 'CÒN HẠN', het: 'HẾT HẠN', na: '#N/A', nguoi: 'khách' }
const phuGia = (dang: number): PhuKe => ({ bang: { dau: ['Mã', 'Dịch vụ', 'Giá (nghìn đồng)'], hang: BANG_GIA.map((d) => [d.ma, d.ten, String(d.gia)]), dang } })
const phuBac = (dang: number): PhuKe => ({ bang: { dau: ['Từ (khách)', 'Giảm giá'], hang: BAC.map((b) => [String(b[0]), `${b[1]}%`]), dang } })
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.tra) {
    const ma = MA_TRA[p.ma]
    const k = traDung(ma)
    const ct = `=VLOOKUP("${ma}",E2:G6,${p.cot},FALSE)`
    const c = (nhan: string, chu: string, dang: number, o: Partial<{ mo: number; lay: string; loi: boolean }> = {}): Canh => ({ kieu: 'tu', nhan, chu, ct, ma, cot: p.cot, dang, mo: o.mo ?? -1, lay: o.lay ?? null, loi: o.loi ?? false, phu: phuGia(dang) })
    const do_ = BANG_GIA.slice(0, k < 0 ? undefined : k + 1)
    return moKe<Canh>([
      c('Cần tra', `Tìm mã ${ma} trong bảng giá. Hàm dò từng mã ở cột đầu tiên, từ trên xuống.`, -1),
      ...do_.map((d, i) => c(d.ma === ma ? 'Trùng rồi' : 'Chưa phải', d.ma === ma ? `Ngăn "${d.ma}" đúng mã cần tìm. Hàm dừng ở đây, không dò tiếp nữa.` : `Ngăn "${d.ma}" khác mã ${ma}, xuống ngăn kế tiếp.`, i)),
      k < 0
        ? c('#N/A', `Hết bảng mà không có mã ${ma}. Hàm báo #N/A, nghĩa là không tìm thấy.`, -1, { loi: true })
        : c(`Lấy cột ${p.cot}`, `Mở ngăn ra, lấy ô ở cột thứ ${p.cot} của bảng: ${p.cot === 2 ? `"${BANG_GIA[k].ten}"` : `giá ${BANG_GIA[k].gia} nghìn đồng`}.`, k, { mo: k, lay: layCot(BANG_GIA[k], p.cot) }),
    ])
  }
  if (p.buoc === BUOC.bac) {
    const n = p.khach
    const k = traBac(n)
    const ct = `=VLOOKUP(${n},A2:B5,2,TRUE)`
    const c = (nhan: string, chu: string, dang: number, chan = -1, ketQua: string | null = null): Canh => ({ kieu: 'bac', nhan, chu, ct, khach: n, dang, chan, ketQua, phu: phuBac(dang) })
    const trung = BAC.some((b) => b[0] === n)
    return moKe<Canh>([
      c(`${n} khách`, trung ? `Bảng giảm giá có đúng mốc ${n}. Xem hàm leo lên bậc nào.` : `Bảng giảm giá chỉ có vài mốc, không có số ${n}. Tra theo bậc thì vẫn ra kết quả.`, -1),
      ...BAC.slice(0, k + 1).map((b, i) => c(`Đủ ${b[0]}`, `${n} không nhỏ hơn ${b[0]} nên bước lên bậc này: ${b[1] ? `giảm ${b[1]}%` : 'chưa được giảm'}.`, i)),
      ...(k + 1 < BAC.length ? [c(`Chưa đủ ${BAC[k + 1][0]}`, `Bậc kế tiếp cần từ ${BAC[k + 1][0]} khách. ${n} chưa tới nên dừng lại.`, k, k + 1)] : []),
      c(`Giảm ${BAC[k][1]}%`, `Hàm trả về ô ở bậc đang đứng. Nhờ vậy chỉ cần ghi ${BAC.length} mốc cho mọi số khách.`, k, -1, `${BAC[k][1]}%`),
    ])
  }
  const b = lapBaoGia(p.khach, p.mo)
  const pt = BAC[traBac(p.khach)][1]
  const dong = [
    { ten: 'Giá một khách', so: nghin(b.motKhach) },
    { ten: `Nhân ${p.khach} khách`, so: nghin(b.tong) },
    { ten: `Giảm ${pt}%`, so: b.giam ? `-${nghin(b.giam)}` : '0' },
    { ten: 'Phải trả', so: nghin(b.tra), dam: true },
  ]
  const cts = ['=SUM(D2:D6)', '=D7*B1', '=D8*VLOOKUP(B1,A2:B5,2,TRUE)', '=D8-D9']
  const phu = (n: number): PhuKe => ({ bang: { dau: ['Mục', 'Công thức'], hang: [...dong.map((d, i) => [d.ten, cts[i]]), ['Còn hạn không', `=IF(TODAY()<=B2+${HAN},"Còn hạn","Hết hạn")`]], dang: n } })
  const c = (nhan: string, chu: string, n: number, dau: 'con' | 'het' | null = null): Canh => ({ kieu: 'giay', nhan, chu, ct: n > 0 ? (dau ? `=IF(TODAY()<=B2+${HAN},...)` : cts[n - 1]) : '', dong: dong.slice(0, n), dau, khach: p.khach, phu: phu(dau ? 4 : n - 1) })
  return moKe<Canh>([
    c('Tờ báo giá', `Đoàn ${p.khach} khách muốn biết phải trả bao nhiêu. Mỗi dòng là một công thức.`, 0),
    c('Một khách', `Cộng năm giá vừa tra được: ${b.motKhach} nghìn đồng một khách.`, 1),
    c('Cả đoàn', `Nhân với ${p.khach} khách, chưa trừ gì cả.`, 2),
    c(pt ? `Giảm ${pt}%` : 'Chưa giảm', pt ? `Tra theo bậc được ${pt}%, máy tính luôn số tiền được bớt.` : 'Đoàn dưới 10 khách nên chưa được giảm.', 3),
    c('Phải trả', 'Lấy tổng trừ đi phần được bớt. Sửa số khách là cả tờ tự tính lại.', 4),
    b.conHan
      ? c('Còn hạn', `Khách mở tệp sau ${p.mo} ngày. TODAY() lấy ngày hôm đó, so với hạn ${HAN} ngày thì vẫn kịp.`, 4, 'con')
      : c('Hết hạn', `Khách mở tệp sau ${p.mo} ngày, quá hạn ${HAN} ngày. Hàm IF tự đổi chữ thành "Hết hạn".`, 4, 'het'),
  ])
}
