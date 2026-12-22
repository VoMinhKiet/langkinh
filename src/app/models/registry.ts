// Model: danh mục tất cả bài mô phỏng. Mỗi bài là một CatalogEntry: meta nhẹ (nạp ngay)
// cộng với hàm load() nạp phần chạy của bài khi cần (lazy import, tách thành file riêng khi build).
import type { AnySimDefinition, MonHoc, SimMeta } from '../../engine/models/types.ts'
import { meta as demoMeta } from '../../sims/vatly/lop10/demo-bong-roi/meta.ts'
import { meta as xeMeta } from '../../sims/vatly/lop10/chuyen-dong-thang-bien-doi-deu/meta.ts'
import { meta as tocDoMeta } from '../../sims/hoahoc/lop10/toc-do-phan-ung/meta.ts'
import { meta as mangMeta } from '../../sims/sinhhoc/lop10/van-chuyen-qua-mang/meta.ts'
import { meta as parabolMeta } from '../../sims/toan/lop10/ham-so-bac-hai/meta.ts'
import { meta as giaoThoaMeta } from '../../sims/vatly/lop11/giao-thoa-song/meta.ts'
import { meta as boyleMeta } from '../../sims/vatly/lop12/dinh-luat-boyle/meta.ts'
import { meta as chuanDoMeta } from '../../sims/hoahoc/lop11/chuan-do-acid-base/meta.ts'
import { meta as pinMeta } from '../../sims/hoahoc/lop12/pin-dien-hoa/meta.ts'
import { meta as quangHopMeta } from '../../sims/sinhhoc/lop11/quang-hop/meta.ts'
import { meta as mendelMeta } from '../../sims/sinhhoc/lop12/di-truyen-mendel/meta.ts'
import { meta as tichPhanMeta } from '../../sims/toan/lop12/tich-phan/meta.ts'
import { meta as daoHamMeta } from '../../sims/toan/lop11/dao-ham-tiep-tuyen/meta.ts'

export type { MonHoc, SimMeta }

/** Một dòng của danh mục. */
export interface CatalogEntry {
  /** Thông tin nhẹ, dùng ở trang chủ. */
  meta: SimMeta
  /** Nạp phần chạy của bài (model, vẽ, nội dung). Chỉ gọi khi học sinh mở bài. */
  load: () => Promise<AnySimDefinition>
}

/** Các bài Tin học 6–12. */
const TIN: CatalogEntry[] = [
]

export const catalog: CatalogEntry[] = [
  {
    meta: xeMeta,
    load: () => import('../../sims/vatly/lop10/chuyen-dong-thang-bien-doi-deu/viewModel.ts').then((m) => m.chuyenDongThangBienDoiDeu),
  },
  {
    meta: tocDoMeta,
    load: () => import('../../sims/hoahoc/lop10/toc-do-phan-ung/viewModel.ts').then((m) => m.tocDoPhanUng),
  },
  {
    meta: mangMeta,
    load: () => import('../../sims/sinhhoc/lop10/van-chuyen-qua-mang/viewModel.ts').then((m) => m.vanChuyenQuaMang),
  },
  {
    meta: parabolMeta,
    load: () => import('../../sims/toan/lop10/ham-so-bac-hai/viewModel.ts').then((m) => m.hamSoBacHai),
  },
  {
    meta: giaoThoaMeta,
    load: () => import('../../sims/vatly/lop11/giao-thoa-song/viewModel.ts').then((m) => m.giaoThoaSong),
  },
  {
    meta: boyleMeta,
    load: () => import('../../sims/vatly/lop12/dinh-luat-boyle/viewModel.ts').then((m) => m.dinhLuatBoyle),
  },
  {
    meta: chuanDoMeta,
    load: () => import('../../sims/hoahoc/lop11/chuan-do-acid-base/viewModel.ts').then((m) => m.chuanDoAcidBase),
  },
  {
    meta: pinMeta,
    load: () => import('../../sims/hoahoc/lop12/pin-dien-hoa/viewModel.ts').then((m) => m.pinDienHoa),
  },
  {
    meta: quangHopMeta,
    load: () => import('../../sims/sinhhoc/lop11/quang-hop/viewModel.ts').then((m) => m.quangHopThucVat),
  },
  {
    meta: mendelMeta,
    load: () => import('../../sims/sinhhoc/lop12/di-truyen-mendel/viewModel.ts').then((m) => m.diTruyenMendel),
  },
  {
    meta: tichPhanMeta,
    load: () => import('../../sims/toan/lop12/tich-phan/viewModel.ts').then((m) => m.tichPhan),
  },
  {
    meta: daoHamMeta,
    load: () => import('../../sims/toan/lop11/dao-ham-tiep-tuyen/viewModel.ts').then((m) => m.daoHamTiepTuyen),
  },
  {
    meta: demoMeta,
    load: () => import('../../sims/vatly/lop10/demo-bong-roi/viewModel.ts').then((m) => m.demoBongRoi),
  },
  ...TIN,
]

export function findEntry(id: string): CatalogEntry | undefined {
  return catalog.find((e) => e.meta.id === id)
}
