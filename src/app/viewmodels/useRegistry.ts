import { useMemo } from 'react'
import type { AnySimDefinition } from '../../engine/models/types.ts'
import { sims, TEN_MON, type MonHoc } from '../models/registry.ts'

export interface NhomLop {
  lop: number
  sims: AnySimDefinition[]
}

export interface NhomMon {
  mon: MonHoc
  ten: string
  lops: NhomLop[]
}

/** Nhóm các sim theo môn rồi theo lớp để trang chủ liệt kê. */
export function useRegistry(): NhomMon[] {
  return useMemo(() => {
    const monMap = new Map<MonHoc, Map<number, AnySimDefinition[]>>()
    for (const s of sims) {
      const lopMap = monMap.get(s.mon) ?? new Map<number, AnySimDefinition[]>()
      const list = lopMap.get(s.lop) ?? []
      list.push(s)
      lopMap.set(s.lop, list)
      monMap.set(s.mon, lopMap)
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
