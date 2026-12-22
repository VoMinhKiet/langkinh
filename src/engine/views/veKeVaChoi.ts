// Vẽ bài kể theo cảnh bằng sân khấu (veSan), bước chơi thì vẽ trò xếp thẻ.
import type { KeVaChoi, PhuKe } from '../models/keVaChoi.ts'
import { NHIP_KE } from '../models/kichBan.ts'
import { sangBuocSau } from '../models/tungDong.ts'
import type { KeoDef, LoiKe, Params, View } from '../models/types.ts'
import { veBangNho } from './veBangNho.ts'
import { veKhoiLenh } from './veKhoiLenh.ts'
import { keoPhanLoai, vePhanLoai } from './vePhanLoai.ts'
import { vatTai, veSan, type San } from './veSan.ts'
import { nenSoDo, veSoDoKhoi } from './veSoDoKhoi.ts'
import { coChu, khungPhu, nenPhang, veCacBuoc, veChuongTrinh } from './veTin.ts'

export function veKe<C extends LoiKe>(ctx: CanvasRenderingContext2D, s: KeVaChoi<C>, view: View, san: (c: C) => San, phan = 0.35): void {
  if (s.the) return vePhanLoai(ctx, s.the, view)
  // Cảnh có hình thứ hai thì góc trên phải có nút bật hình đó: chừa một hàng cho nút.
  const san1 = (c: C): San => { const x = san(c); return x.chua === undefined && (c as { phu?: PhuKe }).phu ? { ...x, chua: true } : x }
  const a = san1(s.canh[s.i])
  const u = sangBuocSau(s, NHIP_KE, phan)
  veSan(ctx, view, a, u > 0 ? san1(s.canh[s.i + 1]) : a, u)
}
/** Hình thứ hai: chương trình, các bước bằng lời hoặc bảng của cảnh đang xem. */
export function vePhuKe<C extends LoiKe & { phu?: PhuKe }>(ctx: CanvasRenderingContext2D, s: KeVaChoi<C>, _p: Params, view: View): void {
  const { palette: c } = view
  nenPhang(ctx, view)
  const phu = s.canh[s.i]?.phu
  if (!phu) return
  const k = khungPhu(view)
  const co = coChu(view, 22) * 1.2
  if (phu.ma) veChuongTrinh(ctx, k, phu.ma, c, co)
  if (phu.buoc) veCacBuoc(ctx, k, phu.buoc, c, co)
  if (phu.soDo) veSoDoKhoi(ctx, nenSoDo(ctx, k, c), phu.soDo.so, phu.soDo.dang, phu.soDo.truoc, c, co)
  if (phu.khoi) veKhoiLenh(ctx, nenSoDo(ctx, k, c), phu.khoi.hang, phu.khoi.dang, c, co)
  if (phu.bang) veBangNho(ctx, k, phu.bang, c, co)
}
/** Kéo thả của bài: bước chơi bấm giỏ; bước khác thì `bam` nhận tên vật được bấm và trả tham số mới (null là vật không bấm được). */
export function keoKe<C extends LoiKe>(san: (c: C) => San, bam?: (p: Params, k: string, c: C) => Params | null): KeoDef<KeVaChoi<C>> {
  return {
    tim: (s, p, d) => (s.the ? keoPhanLoai.tim(s.the, d) : bam ? vatTai(san(s.canh[s.i]), d, (k) => bam(p, k, s.canh[s.i]) !== null) : null),
    toi: (_s, p) => p,
    bam: (s, p, ten) => (s.the ? keoPhanLoai.bam(s.the, p, ten) : (bam?.(p, ten, s.canh[s.i]) ?? p)),
  }
}
