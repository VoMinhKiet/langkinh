import { useEffect, useState, useSyncExternalStore } from 'react'
import type { SanHinhBatKy } from '../models/sanChoi.ts'
import { SanRunner } from './SanRunner.ts'

/** Tạo SanRunner cho một sân chơi, dừng vòng lặp khi rời sân, và vẽ lại component khi lời kể, món đang cầm hay nút hoàn tác đổi (hình thì canvas tự vẽ). */
export function useSanRunner(san: SanHinhBatKy): SanRunner {
  const [r] = useState(() => new SanRunner(san))
  useEffect(() => {
    r.sauDoi()
    return () => r.dung()
  }, [r])
  useSyncExternalStore(r.subscribe, r.giaoDien)
  return r
}
