import { useCallback, useMemo } from 'react'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { baiTiep, daDung, ghiDung, soDung, tongDung, xoaBai } from '../../models/lap-trinh/tienDo.ts'
import { PREF_LT_TIEN_DO } from '../../models/preferences.ts'
import { usePersistentState } from '../usePersistentState.ts'

/** Những câu đã làm đúng ở Góc lập trình, tính riêng cho từng ngôn ngữ. */
export function useTienDo(ngu: Ngu) {
  const [t, dat] = usePersistentState(PREF_LT_TIEN_DO)
  const dung = useCallback((bai: string, cau: number) => dat((x) => ghiDung(x, ngu, bai, cau)), [dat, ngu])
  const lamLai = useCallback((bai: string) => dat((x) => xoaBai(x, ngu, bai)), [dat, ngu])
  return useMemo(
    () => ({
      soDung: (bai: string) => soDung(t, ngu, bai),
      daDung: (bai: string, cau: number) => daDung(t, ngu, bai, cau),
      tong: tongDung(t, ngu),
      tongCua: (n: Ngu) => tongDung(t, n),
      tiep: baiTiep(t, ngu),
      dung,
      lamLai,
    }),
    [t, ngu, dung, lamLai],
  )
}
