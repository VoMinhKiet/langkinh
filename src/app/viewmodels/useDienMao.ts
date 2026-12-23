import { useCallback } from 'react'
import { thayDo, type MonDo } from '../models/dienMao.ts'
import { PREF_MAU_TIA, PREF_TU_DO } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Màu tia sáng và tủ đồ của Lăng trong bảng Cài đặt. */
export function useDienMao() {
  const [mauTia, setMauTia] = usePersistentState(PREF_MAU_TIA)
  const [mac, setMac] = usePersistentState(PREF_TU_DO)
  const bamMon = useCallback((mon: MonDo) => setMac((dang) => thayDo(dang, mon)), [setMac])
  return { mauTia, setMauTia, mac, bamMon }
}
