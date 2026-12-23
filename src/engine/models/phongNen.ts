// Tên các phông nền của hình mô phỏng. Bài chọn phông hợp với chuyện đang kể; tầng view lo vẽ (views/vePhongNen.ts). Thuần TS.

/** Phông tối: canvas đổi sang bộ màu ban đêm (xem `.nen-toi` trong styles/phongnen.css). */
export const PHONG_TOI = ['dem', 'mach', 'banVe', 'bang', 'dongLenh', 'sanKhau'] as const
/** Phông sáng. */
export const PHONG_SANG = ['tron', 'lop', 'banHoc', 'pho', 'soTay', 'diemAnh', 'phanMem', 'chat', 'banDo', 'vuon', 'kho', 'nuoc'] as const

export type TenPhong = (typeof PHONG_TOI)[number] | (typeof PHONG_SANG)[number]
export const laPhongToi = (ten: TenPhong | undefined): boolean => (PHONG_TOI as readonly string[]).includes(ten ?? '')
