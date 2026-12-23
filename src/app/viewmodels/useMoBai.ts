import { PREF_CON_TRO, PREF_TOC_DO } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Tốc độ lúc mở bài (áp dụng từ bài mở sau). */
export function useTocDo() {
  const [tocDo, setTocDo] = usePersistentState(PREF_TOC_DO)
  return { tocDo, setTocDo }
}

/** Kiểu con trỏ trên hình khi giảng. */
export function useConTro() {
  const [conTro, setConTro] = usePersistentState(PREF_CON_TRO)
  return { conTro, setConTro }
}
