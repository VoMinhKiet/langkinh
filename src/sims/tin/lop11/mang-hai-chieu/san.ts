// Sân chơi "Thành phố từ bảng số": mỗi phần tử a[i][j] là số tầng của một tòa nhà. Phần luật, thuần TS.
import type { LuatSan } from '../../../../engine/models/sanChoi.ts'
import type { LoiKe } from '../../../../engine/models/types.ts'

export const CO = 5
export const TANG_TOI_DA = 8
export interface ThanhPho {
  a: number[][]
  /** Chiều cao đang vẽ, trôi dần tới số tầng thật. */
  hien: number[][]
  goc: number
  /** Ô vừa chạm. */
  o: { i: number; j: number } | null
  keo: { x: number; goc: number } | null
}
export const MON = { them: 0, bot: 1, xoay: 2 }
const MAU: number[][][] = [
  [[1, 2, 3, 2, 1], [2, 4, 5, 4, 2], [3, 5, 8, 5, 3], [2, 4, 5, 4, 2], [1, 2, 3, 2, 1]],
  [[1, 2, 3, 4, 5], [1, 0, 0, 0, 5], [1, 0, 2, 0, 5], [1, 0, 0, 0, 5], [1, 2, 3, 4, 5]],
  Array.from({ length: CO }, () => new Array<number>(CO).fill(0)),
]
export const tongTang = (a: readonly (readonly number[])[]): number => a.flat().reduce((x, y) => x + y, 0)
/** Thêm hoặc bớt một tầng ở ô (i, j); trả về false khi đã kịch trần hoặc đã là đất trống. */
export function doiO(s: ThanhPho, i: number, j: number, them: number): boolean {
  const moi = s.a[i][j] + them
  s.o = { i, j }
  if (moi < 0 || moi > TANG_TOI_DA) return false
  s.a[i][j] = moi
  return true
}
/** Phần không cần biết hình chiếu; `xuong`, `di`, `diem` nằm ở sanVe.ts vì phải dò theo hình 3D. */
export const luat: Omit<LuatSan<ThanhPho>, 'xuong' | 'di' | 'diem'> = {
  ten: 'Thành phố từ bảng số',
  loiMoi: 'Bấm hoặc kéo qua các ô để xây thêm tầng. Mỗi tòa nhà là một phần tử a[i][j]. Thử xây một cái cầu thang xem?',
  nen: 'pho',
  mau: ['Kim tự tháp', 'Khu nhà quanh sân', 'Đất trống'],
  hopDo: [
    { ten: 'Xây thêm tầng', hinh: 'xayThem' },
    { ten: 'Bớt một tầng', hinh: 'botTang' },
    { ten: 'Xoay thành phố', hinh: 'xoay' },
  ],
  khoiTao: (mau) => ({ a: MAU[mau].map((d) => [...d]), hien: MAU[mau].map((d) => d.map(() => 0)), goc: -28, o: null, keo: null }),
  tha(s) {
    s.keo = null
  },
  buoc(s, dt) {
    let con = false
    s.a.forEach((d, i) => d.forEach((v, j) => {
      const lech = v - s.hien[i][j]
      if (Math.abs(lech) < 0.01) s.hien[i][j] = v
      else {
        s.hien[i][j] += lech * Math.min(1, dt * 9)
        con = true
      }
    }))
    return con
  },
  loiKe(s): LoiKe {
    if (s.o) {
      const { i, j } = s.o
      const v = s.a[i][j]
      return { nhan: `a[${i}][${j}] = ${v}`, chu: `Hàng ${i}, cột ${j}: ${v === 0 ? 'đất trống' : `nhà ${v} tầng`}${v === TANG_TOI_DA ? ', cao hết mức rồi' : ''}. Cả thành phố có ${tongTang(s.a)} tầng.` }
    }
    return { nhan: `${CO} hàng, ${CO} cột`, chu: `Mảng a có ${CO * CO} phần tử, tổng là ${tongTang(s.a)}. Hàng và cột đều đếm từ 0.` }
  },
}
