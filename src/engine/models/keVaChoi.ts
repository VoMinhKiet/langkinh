// Bài kể theo cảnh có thêm một bước chơi xếp thẻ: gộp hai loại trạng thái để model và viewModel của từng bài ngắn gọn. Thuần TS.
import { loiKeCanh, moKichBan, NHIP_KE, type KichBan } from './kichBan.ts'
import type { HangKhoi } from './khoiLenh.ts'
import { loiKeThe, moThe, NHIP_THE, type BoThe, type TrangThaiThe } from './phanLoai.ts'
import type { SoDoKhoi } from './soDoKhoi.ts'
import { dangVao, hetVet, tienThoiGian } from './tungDong.ts'
import type { LoiKe, Params } from './types.ts'

export interface KeVaChoi<C extends LoiKe> extends KichBan<C> {
  /** Khác null khi bước đang mở là trò chơi. */
  the: TrangThaiThe | null
}
export const moKe = <C extends LoiKe>(canh: readonly C[]): KeVaChoi<C> => ({ ...moKichBan(canh), the: null })
export const moChoi = <C extends LoiKe>(bo: BoThe, p: Params): KeVaChoi<C> => ({ ...moKichBan<C>([]), the: moThe(bo, p) })
export const buocKe = <C extends LoiKe>(s: KeVaChoi<C>, dt: number): void => (s.the ? tienThoiGian(s.the, dt, NHIP_THE) : tienThoiGian(s, dt, NHIP_KE))
export const loiKeKe = <C extends LoiKe>(s: KeVaChoi<C>): LoiKe => (s.the ? loiKeThe(s.the) : loiKeCanh(s))
export const dangVaoKe = <C extends LoiKe>(s: KeVaChoi<C>): boolean => dangVao(s.the ?? s)
export const xongKe = <C extends LoiKe>(s: KeVaChoi<C>): boolean => hetVet(s.the ?? s)

/** Nội dung hình thứ hai của một cảnh: chương trình, các bước bằng lời, hoặc một bảng nhỏ. */
export interface PhuKe {
  /** Chương trình; `dang` là dòng đang chạy (từ 1, 0 là chưa chạy). `thuong`: chữ thường, không tô màu cú pháp. */
  ma?: { dong: readonly string[]; dang: number; thuong?: boolean; loi?: boolean; web?: boolean }
  /** Các bước bằng lời; `dang` từ 1. `phu`: số cấp thụt vào. */
  buoc?: { buoc: readonly string[]; dang: number; phu?: readonly number[] }
  /** Sơ đồ khối; `dang` là khối đang chạy, `truoc` là khối vừa xong. */
  soDo?: { so: SoDoKhoi; dang: string; truoc: string }
  /** Chồng khối lệnh kéo thả. */
  khoi?: { hang: readonly HangKhoi[]; dang: number }
  bang?: { dau: readonly string[]; hang: readonly (readonly string[])[]; dang?: number }
}
/** Nhịp Tiến/Lùi: bước chơi thì dài hơn để kịp nghĩ. */
export const nhipKe = (...buocChoi: number[]) => (p: Params): number => (buocChoi.includes(p.buoc) ? NHIP_THE : NHIP_KE)

/** Dùng trong test: các cảnh có lời kể quá dài. */
export const loiCanh = (canh: readonly LoiKe[]): string[] => canh.filter((c) => c.nhan.length > 13 || c.nhan.length + c.chu.length > 108).map((c) => `${c.nhan} (${c.nhan.length + c.chu.length}): ${c.chu}`)
