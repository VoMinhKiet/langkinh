// Model: danh mục tất cả bài mô phỏng. Mỗi bài là một CatalogEntry: meta nhẹ (nạp ngay)
// cộng với hàm load() nạp phần chạy của bài khi cần (lazy import, tách thành file riêng khi build).
import type { AnySimDefinition, MonHoc, SimMeta } from '../../engine/models/types.ts'
import { meta as demoMeta } from '../../sims/vatly/lop10/demo-bong-roi/meta.ts'

export type { MonHoc, SimMeta }

/** Một dòng của danh mục. */
export interface CatalogEntry {
  /** Thông tin nhẹ, dùng ở trang chủ. */
  meta: SimMeta
  /** Nạp phần chạy của bài (model, vẽ, nội dung). Chỉ gọi khi học sinh mở bài. */
  load: () => Promise<AnySimDefinition>
}

export const TEN_MON: Record<MonHoc, string> = {
  vatly: 'Vật lý',
  hoahoc: 'Hóa học',
  sinhhoc: 'Sinh học',
  toan: 'Toán',
  tin: 'Tin học',
}

export const catalog: CatalogEntry[] = [
  {
    meta: demoMeta,
    load: () => import('../../sims/vatly/lop10/demo-bong-roi/viewModel.ts').then((m) => m.demoBongRoi),
  },
]

export function findEntry(id: string): CatalogEntry | undefined {
  return catalog.find((e) => e.meta.id === id)
}
