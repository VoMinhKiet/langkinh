import { useCallback, useState } from 'react'
import { PREF_DA_XONG } from '../models/preferences.ts'
import { doiDaXong } from '../models/trangChu.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Dấu "Đã xong" của một bài. `vuaDong`: vừa bấm đóng dấu, để con dấu dập xuống đúng một lần. */
export function useDaXong(id: string) {
  const [ids, setIds] = usePersistentState(PREF_DA_XONG)
  const [vuaDong, setVuaDong] = useState(false)
  const doi = useCallback(() => {
    setIds((cu) => doiDaXong(cu, id))
    setVuaDong(true)
  }, [id, setIds])
  return { xong: ids.includes(id), vuaDong, doi }
}
