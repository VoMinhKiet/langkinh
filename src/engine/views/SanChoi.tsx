import { useEffect, useState } from 'react'
import type { SanChu, SanCuaBai, SanHinhBatKy } from '../models/sanChoi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { SanChoiChu } from './SanChoiChu.tsx'
import { SanChoiHinh } from './SanChoiHinh.tsx'

type Nap = { kieu: 'hinh'; san: SanHinhBatKy } | { kieu: 'chu'; san: SanChu } | 'loi' | null

/** Sân chơi tự do của bài, chỉ tải khi người học mở. Bài đang chạy thì dừng lại chờ. */
export function SanChoi({ san, runner }: { san: SanCuaBai; runner: SimRunner }) {
  const [nap, setNap] = useState<Nap>(null)
  useEffect(() => {
    runner.setRunning(false)
    let huy = false
    const xong = (n: Nap) => {
      if (!huy) setNap(n)
    }
    const viec = san.kieu === 'hinh' ? san.nap().then((s) => xong({ kieu: 'hinh', san: s })) : san.nap().then((s) => xong({ kieu: 'chu', san: s }))
    viec.catch(() => xong('loi'))
    return () => {
      huy = true
    }
  }, [san, runner])
  if (nap === null) return <p role="status" className="san-cho">Đang dọn sân chơi...</p>
  if (nap === 'loi') return <p role="alert" className="san-cho">Không tải được sân chơi. Bạn kiểm tra mạng rồi mở lại nhé.</p>
  return nap.kieu === 'hinh' ? <SanChoiHinh san={nap.san} /> : <SanChoiChu san={nap.san} />
}
