import { useMemo } from 'react'
import { nhomTheoMonLop, type NhomMon } from '../models/catalogGroup.ts'
import { catalog } from '../models/registry.ts'

/** Toàn bộ danh mục đã nhóm theo môn rồi lớp (chưa lọc). Chỉ dùng meta, không nạp bài. */
export function useRegistry(): NhomMon[] {
  return useMemo(() => nhomTheoMonLop(catalog.map((e) => e.meta)), [])
}
