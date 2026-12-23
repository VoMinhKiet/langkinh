// Phần chung của các bài có chương trình Python chạy từng dòng: trạng thái, bước đang xem, lời kể. Thuần TS.
import type { LoiKe } from '../types.ts'
import { batDau, buocCu, type TungDong } from '../tungDong.ts'
import { chayPython, dongManHinh, TEN_CHINH, type BuocChay, type KetQuaChay, type LoaiBuoc, type TuyChon } from './chay.ts'

/** Thời gian mỗi dòng lệnh khi để tự chạy (giây). Chậm để mắt kịp nhìn dòng lệnh, hộp biến và màn hình. */
export const NHIP_PYTHON = 2

export interface BaiPython extends TungDong {
  dong: string[]
  vet: KetQuaChay
}

/** Trước khi chạy dòng đầu tiên: chưa có biến nào, màn hình trống. */
const CHUA_CHAY: BuocChay = { dong: 0, loai: 'lenh', khung: [{ ten: TEN_CHINH, bien: [] }], ra: '', doi: [], giai: '' }

export function moBaiPython(ma: string, tc: TuyChon = {}): BaiPython {
  const vet = chayPython(ma, tc)
  return { ...batDau(vet.buoc.length + 1), dong: ma.split('\n'), vet }
}

export const buocDang = (s: BaiPython): BuocChay => (s.i === 0 ? CHUA_CHAY : s.vet.buoc[s.i - 1])
/** Bước liền trước, để hình biết giá trị cũ. */
export const buocTruoc = (s: BaiPython): BuocChay => (s.i <= 1 ? CHUA_CHAY : s.vet.buoc[s.i - 2])

/** Cảnh liền trước, đã đứng yên: hình so hai cảnh để biết vật nào vừa đi từ đâu tới. */
export const canhTruoc = (s: BaiPython): BaiPython => ({ ...s, i: buocCu(s), u: 1 })

/** Dòng đang tô trên khung chương trình (0: chưa tô dòng nào). Chạy xong thì không tô nữa. */
export const dongDang = (s: BaiPython): number => (buocDang(s).loai === 'xong' ? 0 : buocDang(s).dong)

/** Giá trị (đã viết thành chữ) của một biến ở vùng đang chạy, không có thì tìm ở chương trình chính. */
export function giaTriBien(b: BuocChay, ten: string): string | undefined {
  return (b.khung[b.khung.length - 1].bien.find((v) => v.ten === ten) ?? b.khung[0].bien.find((v) => v.ten === ten))?.giaTri
}
export const soBien = (b: BuocChay, ten: string): number => Number(giaTriBien(b, ten) ?? NaN)

const NHAN: Record<LoaiBuoc, string> = { gan: 'Gán', in: 'In ra', nhap: 'Nhập', dung: 'Đúng', sai: 'Sai', khac: 'Còn lại', lap: 'Lặp', 'het-lap': 'Hết lặp', goi: 'Gọi hàm', 'tra-ve': 'Trả về', ham: 'Tạo hàm', lenh: 'Thực hiện', loi: 'Báo lỗi', xong: 'Xong' }

export function loiKePython(s: BaiPython, moDau = 'Máy sắp chạy từng dòng, từ trên xuống. Bấm Tiến để đi từng dòng một.'): LoiKe {
  if (s.i === 0) return { nhan: 'Sẵn sàng', chu: moDau }
  const b = buocDang(s)
  return { nhan: NHAN[b.loai], chu: b.giai }
}

/** Những dòng đang hiện trên màn hình và dòng báo lỗi (nếu có), viết như cửa sổ Python. */
export function manHinh(s: BaiPython): { dong: string[]; loi?: string; moi: boolean } {
  const b = buocDang(s)
  return { dong: dongManHinh(b.ra), loi: b.loi ? `${b.loi.ten}: ${b.loi.thongBao}` : undefined, moi: b.ra !== buocTruoc(s).ra }
}
