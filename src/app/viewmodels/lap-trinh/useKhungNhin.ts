import { useEffect, useState } from 'react'

/** Phần màn hình còn thấy được khi bàn phím của máy đang mở. Trả null khi không cần theo dõi. */
export function useKhungNhin(bat: boolean): { cao: number; tren: number } | null {
  const [k, dat] = useState<{ cao: number; tren: number } | null>(null)
  useEffect(() => {
    const v = window.visualViewport
    if (!bat || !v) return
    const doc = () => dat({ cao: Math.round(v.height), tren: Math.round(v.offsetTop) })
    doc()
    v.addEventListener('resize', doc)
    v.addEventListener('scroll', doc)
    return () => {
      v.removeEventListener('resize', doc)
      v.removeEventListener('scroll', doc)
    }
  }, [bat])
  return bat ? k : null
}
