import { useMemo } from 'react'
import { catalog, TEN_MON, type MonHoc, type SimMeta } from '../models/registry.ts'

export interface NhomLop {
  lop: number
  sims: SimMeta[]
}

export interface NhomMon {
  mon: MonHoc
  ten: string
  lops: NhomLop[]
}

/** Nhóm các bài theo môn rồi theo lớp để trang chủ liệt kê. Chỉ dùng meta, không nạp bài. */
export function useRegistry(): NhomMon[] {
  return useMemo(() => {
    const monMap = new Map<MonHoc, Map<number, SimMeta[]>>()
    for (const { meta } of catalog) {
      const lopMap = monMap.get(meta.mon) ?? new Map<number, SimMeta[]>()
      const list = lopMap.get(meta.lop) ?? []
      list.push(meta)
      lopMap.set(meta.lop, list)
      monMap.set(meta.mon, lopMap)
    }
    return [...monMap.entries()].map(([mon, lopMap]) => ({
      mon,
      ten: TEN_MON[mon],
      lops: [...lopMap.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([lop, list]) => ({ lop, sims: list })),
    }))
  }, [])
}
