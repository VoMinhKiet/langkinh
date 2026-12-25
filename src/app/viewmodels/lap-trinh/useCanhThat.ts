import { useCallback, useMemo, useState } from 'react'
import { quayPhim } from '../../models/lap-trinh/chieu.ts'
import { gonLai, lay, type ViDuThat } from '../../models/lap-trinh/khoaHoc.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { useDungYen } from './useChieu.ts'

/** Ví dụ đời thường: giá trị các nút chỉnh thành dữ liệu nhập, chương trình thật chạy lại mỗi lần chỉnh. */
export function useCanhThat(vd: ViDuThat, ngu: Ngu) {
  const [gt, dat] = useState<readonly string[]>(() => vd.nut.map((n) => String(n.md)))
  const chinh = useCallback((i: number, v: string) => dat((c) => c.map((x, j) => (j === i ? v : x))), [])
  const gui = useDungYen(gt, 160)
  const code = gonLai(lay(vd.code, ngu), ngu)
  const phim = useMemo(() => quayPhim(code, ngu, gui.map((x) => `${x}\n`).join('')), [code, ngu, gui])
  const doi = gt.some((x, i) => x !== String(vd.nut[i].md))
  const veDau = useCallback(() => dat(vd.nut.map((n) => String(n.md))), [vd])
  return { gt, chinh, gui, phim, doi, veDau }
}
