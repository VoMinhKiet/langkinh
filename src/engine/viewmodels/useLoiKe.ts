import { useSyncExternalStore } from 'react'
import type { LoiKe } from '../models/types.ts'
import type { SimRunner } from './SimRunner.ts'

/** Câu ngắn nói điều đang xảy ra trong hình; chỉ render lại khi câu đổi. Bài không có lời kể thì trả null. */
export function useLoiKe(runner: SimRunner): LoiKe | null {
  const chuoi = useSyncExternalStore(runner.subscribe, () => {
    const k = runner.def.loiKe?.(runner.state, runner.ui.params)
    return k ? `${k.nhan}\n${k.chu}` : ''
  })
  if (!chuoi) return null
  const i = chuoi.indexOf('\n')
  return { nhan: chuoi.slice(0, i), chu: chuoi.slice(i + 1) }
}
