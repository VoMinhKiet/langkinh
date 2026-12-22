// Model: địa chỉ tương đối và tuyệt đối khi sao chép công thức. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 5 "Sử dụng bảng tính giải quyết bài toán thực tế" (trang 21–26): tính doanh thu phần mềm,
// công thức có địa chỉ tuyệt đối dạng =E5*$F$2. Bảng trong bài này rút gọn, tên phần mềm và con số tự đặt.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Công thức được chép và tính thật bằng engine/models/bangTinh.ts, kể cả trường hợp chép sai.
import { LoiO, saoChep, TrangTinh, vietTrongO, type Bang } from '../../../../engine/models/bangTinh.ts'
import { thayGiaTri, type CanhBang, type VaiO } from '../../../../engine/models/canhBang.ts'
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.8
export const BUOC = { tuongDoi: 0, sai: 1, tuyetDoi: 2, tuThu: 3 }
export const HANG = [4, 5, 6, 7]
const RONG = [1.7, 1.1, 1, 1.35, 1.25]
const VAI: Record<string, VaiO> = { A1: 'ten', D2: 'ten', E2: 'tong', A3: 'dau', B3: 'dau', C3: 'dau', D3: 'dau', E3: 'dau' }

/** `soE`: đã có công thức thuế ở mấy hàng, `soD`: đã có công thức doanh thu ở mấy hàng. */
export function taoBang(p: Params, tuyetDoi: boolean, soD: number, soE: number): Record<string, string | number> {
  const b: Record<string, string | number> = {
    A1: 'DOANH THU PHẦN MỀM (nghìn đồng)', D2: 'Thuế suất', E2: p.thue / 100,
    A3: 'Phần mềm', B3: 'Giá bán', C3: 'Số bản', D3: 'Doanh thu', E3: 'Thuế',
    A4: 'Học vui', B4: 50, C4: 30,
    A5: 'Vẽ nhanh', B5: p.gia, C5: p.ban,
    A6: 'Sổ tay', B6: 20, C6: 45,
    A7: 'Nghe nhạc', B7: 80, C7: 10,
  }
  for (let i = 0; i < soD; i++) b[`D${HANG[i]}`] = saoChep('=B4*C4', 0, i)
  for (let i = 0; i < soE; i++) b[`E${HANG[i]}`] = saoChep(tuyetDoi ? '=D4*$E$2' : '=D4*E2', 0, i)
  return b
}

export type TrangThai = KichBan<CanhBang>

const viet = (bang: Bang, o: string) => vietTrongO(new TrangTinh(bang).giaTri(o))
export const laLoi = (bang: Bang, o: string): boolean => new TrangTinh(bang).giaTri(o) instanceof LoiO

function canh(bang: Bang, o: string, nhan: string, chu: string, them: Partial<CanhBang> = {}): CanhBang {
  const ct = String(bang[o] ?? '')
  return { bang, rong: RONG, soHang: 7, chon: o, thanh: ct, phanTram: ['E2'], giai: [ct, `${thayGiaTri(ct, bang)} = ${viet(bang, o)}`], nhan, chu, ...them, vai: { ...VAI, ...them.vai } }
}

function canhTuongDoi(p: Params): CanhBang[] {
  const b = (n: number) => taoBang(p, true, n, 0)
  return [
    canh(b(1), 'D4', 'Ô gốc', 'Doanh thu = giá bán × số bản. Ô D4 có công thức =B4*C4.'),
    canh(b(1), 'D4', 'Kéo xuống', 'Chép công thức xuống các ô D5, D6, D7.', { keo: 'D4:D7' }),
    ...HANG.slice(1).map((h, i) => canh(b(i + 2), `D${h}`, `Ô D${h}`, i === 0 ? 'Xuống một hàng, địa chỉ cũng xuống một hàng: B4 thành B5, C4 thành C5.' : `Công thức tự đổi thành ${b(i + 2)[`D${h}`]}. Vẫn là hai ô nằm ngay bên trái.`, { vai: { [`D${h}`]: 'noi' } })),
    canh(b(4), 'D7', 'Tương đối', 'Địa chỉ viết thường như B4 là địa chỉ tương đối: chép đi đâu thì trôi theo tới đó.'),
  ]
}
function canhSai(p: Params): CanhBang[] {
  const b = (n: number) => taoBang(p, false, 4, n)
  return [
    canh(b(1), 'E4', 'Ô gốc', 'Thuế = doanh thu × thuế suất. Ô E4 có công thức =D4*E2 và tính đúng.'),
    canh(b(1), 'E4', 'Kéo xuống', 'Thử chép công thức này xuống các ô bên dưới.', { keo: 'E4:E7' }),
    canh(b(2), 'E5', 'Ô E5 hỏng', 'E2 cũng trôi xuống thành E3. Ô E3 là chữ "Thuế" nên máy không nhân được.', { vai: { E5: 'sai' } }),
    canh(b(3), 'E6', 'Ô E6 sai', 'E2 trôi thành E4. Có ra số, nhưng là doanh thu nhân với tiền thuế: vô nghĩa!', { vai: { E5: 'sai', E6: 'sai' } }),
    canh(b(4), 'E7', 'Cần sửa', 'Phải có cách bảo máy: "Thuế suất luôn nằm ở ô E2, đừng đổi!"', { vai: { E5: 'sai', E6: 'sai', E7: 'sai' } }),
  ]
}
function canhTuyetDoi(p: Params): CanhBang[] {
  const b = (n: number) => taoBang(p, true, 4, n)
  return [
    canh(b(1), 'E4', 'Thêm dấu $', 'Viết $E$2: dấu $ đứng trước tên cột và trước số hàng để giữ chặt địa chỉ.'),
    canh(b(1), 'E4', 'Kéo xuống', 'Chép lại công thức =D4*$E$2 xuống dưới.', { keo: 'E4:E7' }),
    ...HANG.slice(1).map((h, i) => canh(b(i + 2), `E${h}`, `Ô E${h}`, i === 0 ? 'D4 trôi thành D5, còn $E$2 đứng yên. Đúng rồi!' : `Công thức là ${b(i + 2)[`E${h}`]}: vẫn lấy thuế suất ở ô E2.`, { vai: { [`E${h}`]: 'dung' } })),
    canh(b(4), 'E7', 'Tuyệt đối', 'Địa chỉ có dấu $ như $E$2 là địa chỉ tuyệt đối: chép đi đâu cũng không đổi.'),
  ]
}
function canhTuThu(p: Params): CanhBang[] {
  const td = p.kieu === 1
  const bang = taoBang(p, td, 4, 4)
  const vai = Object.fromEntries(HANG.slice(1).map((h) => [`E${h}`, td ? 'dung' : 'sai'] as const))
  return [canh(bang, 'E5', td ? 'Tuyệt đối' : 'Tương đối', td ? 'Ô thuế suất được giữ chặt. Đổi E2 một lần, cả cột Thuế tính lại đúng.' : 'Địa chỉ E2 trôi mất khi chép, nên các ô E5, E6, E7 đều sai.', { vai })]
}

export const init = (p: Params): TrangThai => moKichBan([canhTuongDoi, canhSai, canhTuyetDoi, canhTuThu][p.buoc](p))
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
/** Nét mặt của bạn Ô Tính: có ô sai thì ngạc nhiên. */
export const coSai = (c: CanhBang): boolean => Object.values(c.vai ?? {}).includes('sai')
