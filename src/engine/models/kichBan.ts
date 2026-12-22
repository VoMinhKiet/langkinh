// Bài kể theo từng cảnh: mỗi nhịp là một cảnh có sẵn lời kể, model dựng cả dãy cảnh từ tham số, hình chỉ việc vẽ cảnh đang xem. Thuần TS.
import { batDau, type TungDong } from './tungDong.ts'
import type { LoiKe } from './types.ts'

/** Mỗi cảnh (giây): đủ để đọc hết một câu rồi nhìn hình. */
export const NHIP_KE = 3

export interface KichBan<C extends LoiKe> extends TungDong {
  canh: readonly C[]
}
export const moKichBan = <C extends LoiKe>(canh: readonly C[]): KichBan<C> => ({ ...batDau(canh.length), canh })
export const canhNay = <C extends LoiKe>(s: KichBan<C>): C => s.canh[s.i]
export const canhKe = <C extends LoiKe>(s: KichBan<C>): C => s.canh[Math.min(s.i + 1, s.canh.length - 1)]
export const loiKeCanh = <C extends LoiKe>(s: KichBan<C>): LoiKe => ({ nhan: canhNay(s).nhan, chu: canhNay(s).chu })
