// Xoay hình 3D: một tham số góc nhìn dùng chung. Thanh trượt dùng được bằng bàn phím, còn trên hình thì kéo ngang. Thuần TS.
import type { DiemVe, KeoDef, ParamDef, Params } from './types.ts'

const LON_NHAT = 60
export const THAM_SO_XOAY: ParamDef = { key: 'goc', label: 'Xoay hình', unit: '°', min: -LON_NHAT, max: LON_NHAT, step: 5, default: -20, live: true, chiXoay: true, nhap: { min: -LON_NHAT, max: LON_NHAT, digits: 0 } }

/** Góc mới khi đã kéo ngang từ `dau` tới `d`: kéo hết bề ngang hình thì xoay 150 độ. */
export const xoayTheoKeo = (d: DiemVe, dau: { d: DiemVe; p: Params }): number => Math.max(-LON_NHAT, Math.min(LON_NHAT, (dau.p.goc ?? 0) + ((d.x - dau.d.x) / d.width) * 150))

/** Kéo ngang ở bất cứ đâu trên hình để xoay. */
export const keoXoay: KeoDef<unknown> = {
  tim: () => 'xoay',
  toi: (_s, p, _ten, d, dau) => (dau ? { goc: xoayTheoKeo(d, dau) } : p),
}
