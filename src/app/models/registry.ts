// Model: danh sách tất cả bài mô phỏng. Các bài thật sẽ được thêm vào ở Bước 4 trở đi.
import type { AnySimDefinition, MonHoc } from '../../engine/models/types.ts'
import { demoBongRoi } from '../../sims/vatly/lop10/demo-bong-roi/viewModel.ts'

export type { MonHoc }

export const TEN_MON: Record<MonHoc, string> = {
  vatly: 'Vật lý',
  hoahoc: 'Hóa học',
  sinhhoc: 'Sinh học',
  toan: 'Toán',
  tin: 'Tin học',
}

export const sims: AnySimDefinition[] = [demoBongRoi]

export function findSim(id: string): AnySimDefinition | undefined {
  return sims.find((s) => s.id === id)
}
