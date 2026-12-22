// Model: dữ liệu và thông tin, đơn vị lưu trữ, bảng mã ASCII, mã hóa UTF-8. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 1 "Thông tin và xử lí thông tin" (trang 5–10), Bài 3 "Một số kiểu dữ liệu và dữ liệu văn bản" (15–19). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Mỗi đơn vị hơn kém nhau 1024 lần theo SGK (chuẩn quốc tế ghi KiB, MiB... cho cách tính này).
// TODO-KIEMTRA: bản tóm tắt SGK trên mạng nói các chữ có dấu của tiếng Việt dùng 2 byte, "một số rất ít" dùng 3 byte. Theo chuẩn UTF-8, các chữ như ệ, ấ, ở (U+1EA0 tới U+1EF9) dùng 3 byte.
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const DON_VI = ['byte', 'KB', 'MB', 'GB', 'TB']
export const nhiPhan = (n: number, dai = 8): string => n.toString(2).padStart(dai, '0')
/** Các byte UTF-8 của một điểm mã, tự tính theo quy tắc của chuẩn. */
export function utf8(ma: number): number[] {
  if (ma < 0x80) return [ma]
  if (ma < 0x800) return [0xc0 | (ma >> 6), 0x80 | (ma & 63)]
  if (ma < 0x10000) return [0xe0 | (ma >> 12), 0x80 | ((ma >> 6) & 63), 0x80 | (ma & 63)]
  return [0xf0 | (ma >> 18), 0x80 | ((ma >> 12) & 63), 0x80 | ((ma >> 6) & 63), 0x80 | (ma & 63)]
}
export const TU = ['Hoa', 'Bé Na', 'Việt', 'đẹp']
export const maHex = (n: number): string => `U+${n.toString(16).toUpperCase().padStart(4, '0')}`
export const NGHIA = [
  { hinh: 'nhietKe', ten: 'Nhiệt kế', ket: 'Sốt rồi!', chu: 'Dữ liệu là 39. Nằm trên nhiệt kế, nó cho biết thông tin: bạn ấy đang sốt 39 °C.' },
  { hinh: 'hop', ten: 'Hộp giày', ket: 'Cỡ giày 39', chu: 'Vẫn dữ liệu 39, nhưng thông tin bây giờ là cỡ giày.' },
  { hinh: 'nha', ten: 'Cổng nhà', ket: 'Nhà số 39', chu: 'Vẫn dữ liệu 39, giờ là số nhà. Xử lí trong ngữ cảnh khác thì ra thông tin khác.' },
] as const
export const SO_LIEU = '39'
export interface Canh extends LoiKe {
  loai: 'nghia' | 'don-vi' | 'ascii' | 'utf8'
  /** Số chữ cái đã mã hóa xong (bước Unicode). */
  so?: number
  /** Số nấc đã đổi (bước đơn vị). */
  nac?: number
}
export const CHU = { hang: 'hàng', cot: 'cột', tong: (n: number) => `Đã dùng ${n} byte`, giay: 'GIÀY' }
/** Tên đọc được của kí tự. */
export const tenKiTu = (m: number): string => (m === 32 ? 'dấu cách' : String.fromCharCode(m))
const viet = (n: number) => n.toLocaleString('vi-VN')
export const doi = (dl: number, dv: number, nac: number): number => dl * 1024 ** nac * (dv >= 0 ? 1 : 0)
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) return moKe<Canh>([{ loai: 'nghia', nhan: NGHIA[p.nghia].ten, chu: NGHIA[p.nghia].chu }])
  if (p.buoc === 1) {
    const cao = p.dv + 1
    return moKe(Array.from({ length: cao + 1 }, (_, i): Canh => ({
      loai: 'don-vi', nac: i, nhan: i === 0 ? `${p.dl} ${DON_VI[cao]}` : `Đổi ra ${DON_VI[cao - i]}`,
      chu: i === 0 ? 'Mỗi nấc thang xuống thì nhân với 1024, tức là 2 mũ 10. Bấm Tiến để bước xuống.' : `${viet(doi(p.dl, p.dv, i - 1))} × 1024 = ${viet(doi(p.dl, p.dv, i))} ${DON_VI[cao - i]}.`,
    })))
  }
  if (p.buoc === 2) {
    const b = nhiPhan(p.ma)
    const la = p.ma >= 65 && p.ma <= 90 ? ' Chữ thường cùng tên có mã lớn hơn 32.' : p.ma >= 97 && p.ma <= 122 ? ' Chữ hoa cùng tên có mã nhỏ hơn 32.' : p.ma >= 48 && p.ma <= 57 ? ' Đây là chữ số, không phải số để tính.' : ''
    return moKe<Canh>([{ loai: 'ascii', nhan: `Mã ${p.ma}`, chu: `${p.ma === 32 ? 'Dấu cách' : `Kí tự ${tenKiTu(p.ma)}`} có mã nhị phân ${b}: 4 bit chỉ hàng, 4 bit chỉ cột.${la}` }])
  }
  const kt = [...TU[p.tu]]
  let tong = 0
  return moKe<Canh>([
    { loai: 'utf8', so: 0, nhan: 'Unicode', chu: `Mỗi kí tự trên thế giới có một mã riêng. UTF-8 đổi mã đó thành 1 tới 4 byte.` },
    ...kt.map((k, i): Canh => {
      const m = k.codePointAt(0) ?? 0
      const n = utf8(m).length
      tong += n
      return { loai: 'utf8', so: i + 1, nhan: k === ' ' ? 'Dấu cách' : `Chữ ${k}`, chu: `${maHex(m)}: ${n === 1 ? 'có trong ASCII nên chỉ cần 1 byte' : n === 2 ? 'ngoài ASCII, cần 2 byte' : `dấu chồng dấu, cần ${n} byte`}. Tới đây hết ${tong} byte.` }
    }),
  ])
}
