// Model: dư thừa dữ liệu, khóa chính, khóa ngoài, hệ CSDL tập trung và phân tán. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 10 "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí" (trang 49–52), Bài 11 "Cơ sở dữ liệu" (53–57), Bài 12 "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu" (58–63), Bài 13 "Cơ sở dữ liệu quan hệ" (64–68); Tin học ứng dụng Bài 17–20 (81–99). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// CSDL âm nhạc theo ví dụ của SGK (engine/models/bangDuLieu.ts). Việc thêm nhạc sĩ chạy bằng bộ chạy SQL thật nên trùng khóa thì bị từ chối đúng như hệ QTCSDL.
// ĐƠN GIẢN HÓA (ghi trong content.md): hệ phân tán ở đây có ba trạm, mỗi trạm giữ phần dữ liệu của vùng mình.
import { AM_NHAC, type BangDuLieuVe, bangVe } from '../../../../engine/models/bangDuLieu.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import { chaySql } from '../../../../engine/models/sql.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { tach: 0, chinh: 1, ngoai: 2, he: 3 }
/** Tên viết sai có trong bảng gộp lúc đầu, và tên đúng. */
export const SAI = 'Đỗ Nhuân'
export const DUNG = String(AM_NHAC.nhacsi.hang[0][1])
export const MOI = 'Trần Hoàn'
export const TRAM = ['Hà Nội', 'Đà Nẵng', 'Cần Thơ']
export const CHU = { qt: 'Hệ QTCSDL' }
export interface Canh extends LoiKe {
  i: number
  bang?: BangDuLieuVe[]
  /** Nối dòng của bảng thứ nhất với dòng của bảng thứ hai. */
  noi?: { tu: number; den: number }
}
/** Bảng gộp: mỗi bản nhạc chép luôn tên nhạc sĩ. */
export function bangGop(): BangDuLieuVe {
  return { ten: 'Kho nhạc', cot: ['Mid', 'TenBN', 'TenNS'], hang: AM_NHAC.bannhac.hang.map(([m, t, a]) => [m, t, a === 1 ? SAI : AM_NHAC.nhacsi.hang.find((n) => n[0] === a)![1]]) }
}
const suaO = (b: BangDuLieuVe, r: number, c: number, v: string): BangDuLieuVe => ({ ...b, hang: b.hang.map((h, i) => (i === r ? h.map((x, j) => (j === c ? v : x)) : h)), moi: [`${r},${c}`] })
/** Số tên khác nhau đang dùng cho cùng một nhạc sĩ (mã 1); hơn 1 là mâu thuẫn. */
export const soTen = (b: BangDuLieuVe): number => new Set(b.hang.filter((_, i) => AM_NHAC.bannhac.hang[i][2] === 1).map((h) => h[2])).size
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.tach) {
    if (p.cach === 0) {
      const g = bangGop()
      const g1 = suaO(g, 0, 2, DUNG)
      return moKe<Canh>([
        { i: 0, nhan: 'Một bảng to', chu: `Tên nhạc sĩ chép lại ở từng bản nhạc. "${SAI}" bị viết sai, có ở hai chỗ.`, bang: [{ ...g, moi: ['0,2', '4,2'] }] },
        { i: 1, nhan: 'Sửa một chỗ', chu: `Bạn sửa dòng 1 thành "${DUNG}". Còn dòng 5 thì sao?`, bang: [g1] },
        { i: 2, nhan: 'Mâu thuẫn', chu: 'Một người mà có hai tên. Dữ liệu chép lặp lại thì rất dễ sửa sót.', bang: [{ ...g1, dang: 4, loi: true }] },
      ])
    }
    const bn = bangVe(AM_NHAC.bannhac, { khoaNgoai: 'Aid' })
    const ns = bangVe(AM_NHAC.nhacsi)
    const sai = suaO(ns, 0, 1, SAI)
    return moKe<Canh>([
      { i: 0, nhan: 'Hai bảng', chu: 'Bảng bản nhạc chỉ ghi mã nhạc sĩ (Aid). Tên nhạc sĩ chỉ nằm một nơi duy nhất.', bang: [bn, sai] },
      { i: 1, nhan: 'Sửa một chỗ', chu: `Sửa một ô ở bảng nhạc sĩ thành "${DUNG}".`, bang: [bn, { ...ns, moi: ['0,1'] }] },
      { i: 2, nhan: 'Nhất quán', chu: 'Hai bản nhạc có Aid = 1 đều nhận tên đúng ngay, không sót chỗ nào.', bang: [{ ...bn, moi: ['0,2', '4,2'] }, { ...ns, dang: 0 }] },
    ])
  }
  if (p.buoc === BUOC.chinh) {
    const kq = chaySql(AM_NHAC, `INSERT INTO nhacsi VALUES (${p.ma}, '${MOI}')`)
    const b = kq.buoc[kq.buoc.length - 1]
    return moKe<Canh>([
      { i: 0, nhan: 'Khóa chính', chu: 'Cột Aid có dấu chìa khóa: mỗi dòng một mã, không được trùng, không được trống.', bang: [bangVe(AM_NHAC.nhacsi)] },
      { i: 1, nhan: kq.loi ? 'Từ chối' : 'Đã thêm', chu: kq.loi ? `Muốn thêm ${MOI} với mã ${p.ma}, nhưng mã này đã có ở dòng ${b.dang! + 1}.` : `Mã ${p.ma} chưa ai dùng, nên ${MOI} được thêm vào bảng.`, bang: [bangVe(kq.bang, { dang: b.dang, moi: b.moi, loi: kq.loi !== undefined })] },
    ])
  }
  if (p.buoc === BUOC.ngoai) {
    const r = p.bn - 1
    const [, ten, aid] = AM_NHAC.bannhac.hang[r]
    const den = AM_NHAC.nhacsi.hang.findIndex((h) => h[0] === aid)
    const bn = bangVe(AM_NHAC.bannhac, { khoaNgoai: 'Aid', dang: r })
    const con = AM_NHAC.bannhac.hang.filter((h) => h[2] === aid).length
    return moKe<Canh>([
      { i: 0, nhan: `Bản nhạc ${p.bn}`, chu: `"${ten}" có Aid = ${aid}. Đây là khóa ngoài, trỏ sang bảng nhạc sĩ.`, bang: [bn, bangVe(AM_NHAC.nhacsi)] },
      { i: 1, nhan: 'Dò theo khóa', chu: `Tìm dòng có Aid = ${aid} ở bảng nhạc sĩ: đó là ${AM_NHAC.nhacsi.hang[den][1]}.`, bang: [bn, bangVe(AM_NHAC.nhacsi, { dang: den })], noi: { tu: r, den } },
      { i: 2, nhan: 'Bảo vệ', chu: `Xóa nhạc sĩ này thì ${con} bản nhạc mất chỗ trỏ tới, nên hệ QTCSDL không cho xóa.`, bang: [bn, bangVe(AM_NHAC.nhacsi, { dang: den, loi: true })], noi: { tu: r, den } },
    ])
  }
  return moKe<Canh>((p.kieu === 0
    ? [['Tập trung', 'Dữ liệu nằm ở một máy chủ. Ứng dụng không đọc thẳng tệp mà nhờ hệ QTCSDL lấy giúp.'], ['Máy chủ hỏng', 'Máy chủ duy nhất gặp sự cố.'], ['Tất cả chờ', 'Cả ba nơi đều không tra cứu được. Bù lại, một chỗ thì dễ quản lí, dễ bảo mật.']]
    : [['Phân tán', 'Dữ liệu chia ra nhiều trạm nối mạng với nhau, người dùng vẫn thấy như một kho.'], ['Một trạm hỏng', 'Trạm Đà Nẵng gặp sự cố.'], ['Vẫn chạy', 'Hà Nội, Cần Thơ vẫn tra cứu được. Bù lại, thiết kế và quản lí phức tạp hơn.']]
  ).map(([nhan, chu], i) => ({ i, nhan, chu })))
}
