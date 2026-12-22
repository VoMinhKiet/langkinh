// Model: trang tính của dự án Trường học xanh. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 6 (trang 28–33), Bài 7 (34–38), Bài 8 (39–44), Bài 9 (45–50), Bài 10 (51–54).
// Bố cục "Dự kiến số lượng cây" (tiêu đề hàng 3, dữ liệu hàng 4 đến 6, công thức =C4*D4 ở ô E4, tổng ở ô E7) theo bài thực hành của Bài 7. Các con số là của bài này tự đặt.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Mọi kết quả trong ô do engine/models/bangTinh.ts tính thật.
import { docDiaChi, saoChep, tenO, TrangTinh, vietO, vietTrongO, type Bang } from '../../../../engine/models/bangTinh.ts'
import { thayGiaTri, type CanhBang, type VaiO } from '../../../../engine/models/canhBang.ts'
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.6
export const BUOC = { o: 0, congThuc: 1, saoChep: 2, ham: 3, tuThu: 4 }
export const HAM: readonly string[] = ['SUM', 'AVERAGE', 'MAX', 'MIN', 'COUNT']
const NGHIA_HAM: readonly string[] = ['tính tổng', 'tính trung bình cộng', 'tìm số lớn nhất', 'tìm số nhỏ nhất', 'đếm xem có bao nhiêu ô chứa số']

const RONG = [0.55, 1.7, 1.45, 1, 1.35]
const VAI: Record<string, VaiO> = { A1: 'ten', A2: 'ten', A3: 'dau', B3: 'dau', C3: 'dau', D3: 'dau', E3: 'dau', B7: 'tong', E7: 'tong', A7: 'tong', C7: 'tong', D7: 'tong' }

export function taoBang(p: Params): Record<string, string | number> {
  return {
    A1: 'DỰ ÁN TRƯỜNG HỌC XANH',
    A2: 'Bảng 2. Dự kiến số lượng cây',
    A3: 'STT', B3: 'Loại cây', C3: 'Cây mỗi lớp', D3: 'Số lớp', E3: 'Tổng số cây',
    A4: 1, B4: 'Hoa', C4: p.c4, D4: p.d4, E4: '=C4*D4',
    A5: 2, B5: 'Cây ăn quả', C5: p.c5, D5: p.d5, E5: '=C5*D5',
    A6: 3, B6: 'Cây bóng mát', C6: p.c6, D6: p.d6, E6: '=C6*D6',
    B7: 'Tổng cộng', E7: '=E4+E5+E6',
  }
}

export interface TrangThai extends KichBan<CanhBang> {
  /** Bấm chọn ô được không (chỉ ở bước đầu). */
  bam: boolean
}
const chung = (bang: Bang): Pick<CanhBang, 'bang' | 'rong' | 'soHang' | 'vai'> => ({ bang, rong: RONG, soHang: 7, vai: VAI })
const giaTri = (bang: Bang, o: string) => new TrangTinh(bang).giaTri(o)
const viet = (bang: Bang, o: string) => vietTrongO(giaTri(bang, o))

/** Bốn loại nội dung của ô theo SGK Bài 7: văn bản, số, ngày tháng, công thức (bảng này không có ngày tháng). */
export function loaiNoiDung(nd: string | number | undefined): string {
  if (nd === undefined || nd === '') return 'đang trống'
  if (typeof nd === 'number') return `chứa số ${nd}`
  if (nd.startsWith('=')) return `chứa công thức ${nd}`
  return `chứa văn bản "${nd}"`
}

function canhO(p: Params): CanhBang[] {
  const bang = taoBang(p)
  const o = tenO(p.cot, p.hang - 1)
  const [cot, hang] = [o.slice(0, 1), o.slice(1)]
  const nd = bang[o]
  return [{ ...chung(bang), chon: o, khoi: [], thanh: nd === undefined ? '' : String(nd), giai: [`${cot} + ${hang} = ${o}`], nhan: `Ô ${o}`, chu: `Nằm ở cột ${cot}, hàng ${hang}. Ô này ${loaiNoiDung(nd)}.` }]
}
function canhCongThuc(p: Params): CanhBang[] {
  const bang = taoBang(p)
  delete bang.E5
  delete bang.E6
  delete bang.E7
  return [{ ...chung(bang), chon: 'E4', thanh: '=C4*D4', giai: ['=C4*D4', `${thayGiaTri('=C4*D4', bang)} = ${viet(bang, 'E4')}`], nhan: 'Công thức', chu: 'Bắt đầu bằng dấu =. Máy lấy số trong ô C4 nhân với số trong ô D4. Dấu * là dấu nhân.' }]
}
function canhSaoChep(p: Params): CanhBang[] {
  const day = taoBang(p)
  const goc = { ...day }
  delete goc.E5
  delete goc.E6
  delete goc.E7
  const b5 = { ...goc, E5: saoChep('=C4*D4', 0, 1) }
  const b6 = { ...b5, E6: saoChep('=C4*D4', 0, 2) }
  const canh = (bang: Bang, o: string, nhan: string, chu: string, them: Partial<CanhBang> = {}): CanhBang => ({
    ...chung(bang), chon: o, thanh: String(bang[o]), giai: [String(bang[o]), `${thayGiaTri(String(bang[o]), bang)} = ${viet(bang, o)}`], nhan, chu, ...them,
  })
  return [
    canh(goc, 'E4', 'Ô gốc', 'Ô E4 đã có công thức =C4*D4: nhân hai ô bên trái nó.'),
    canh(goc, 'E4', 'Kéo xuống', 'Nắm chấm vuông ở góc ô E4 rồi kéo xuống tới ô E6 (hoặc Ctrl+C, Ctrl+V).', { keo: 'E4:E6' }),
    canh(b5, 'E5', 'Ô E5', 'Xuống một hàng nên địa chỉ cũng xuống một hàng: C4 thành C5, D4 thành D5.', { vai: { ...VAI, E5: 'noi' } }),
    canh(b6, 'E6', 'Ô E6', 'Xuống hai hàng: công thức tự đổi thành =C6*D6.', { vai: { ...VAI, E6: 'noi' } }),
    canh(day, 'E7', 'Cộng lại', 'Ô E7 cộng ba ô phía trên để có tổng số cây.'),
  ]
}
function canhHam(p: Params): CanhBang[] {
  const bang = taoBang(p)
  delete bang.E4
  delete bang.E5
  delete bang.E6
  bang.B7 = 'Kết quả'
  bang.C7 = `=${HAM[p.ham]}(C3:C6)`
  delete bang.E7
  const so = ['C4', 'C5', 'C6'].map((o) => String(bang[o])).join(', ')
  return [{ ...chung(bang), chon: 'C7', thanh: String(bang.C7), giai: [String(bang.C7), `${HAM[p.ham]}(${so}) = ${viet(bang, 'C7')}`], nhan: HAM[p.ham], chu: `Hàm ${HAM[p.ham]} ${NGHIA_HAM[p.ham]} trong vùng C3:C6. Ô C3 là chữ nên bị bỏ qua.` }]
}
function canhTuThu(p: Params): CanhBang[] {
  const bang: Record<string, string | number> = { ...taoBang(p), E7: '=SUM(E4:E6)' }
  return [{ ...chung(bang), chon: 'E7', thanh: '=SUM(E4:E6)', giai: ['=SUM(E4:E6)', `SUM(${['E4', 'E5', 'E6'].map((o) => viet(bang, o)).join(', ')}) = ${viet(bang, 'E7')}`], nhan: 'Tự cập nhật', chu: `Sửa một số, mọi ô liên quan tính lại ngay. Cả dự án có ${vietO(giaTri(bang, 'E7'), true)} cây.` }]
}

export function init(p: Params): TrangThai {
  const canh = [canhO, canhCongThuc, canhSaoChep, canhHam, canhTuThu][p.buoc](p)
  return { ...moKichBan(canh), bam: p.buoc === BUOC.o }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'

/** Bấm vào một ô thì chọn ô đó. */
export function chonO(p: Params, o: string): Params {
  const d = docDiaChi(o)
  return d ? { ...p, cot: d.cot, hang: d.hang + 1 } : p
}
