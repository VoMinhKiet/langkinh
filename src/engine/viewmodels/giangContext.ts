import { createContext } from 'react'
import type { ConTro } from '../models/giang.ts'
import type { ButVe } from './ButVe.ts'

/** Đồ dùng khi giảng mà trang bài đưa xuống cho lớp phủ trên hình. */
export interface Giang {
  conTro: ConTro
  but: ButVe | null
}
export const GiangContext = createContext<Giang>({ conTro: 'thuong', but: null })
