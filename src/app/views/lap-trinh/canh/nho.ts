/** Hằng và hàm nhỏ dùng chung cho các cảnh. */
export const INK = 'var(--ink)'
export const day = (n: number): number[] => Array.from({ length: Math.max(0, n) }, (_, i) => i)
export const tien = (n: number | null): string => (n === null ? '?' : String(n).replace(/\B(?=(\d{3})+$)/g, '.'))
/** Nét và chữ nằm trên mảng màu sáng: ở Cổ điển mảng màu là phấn nhạt nên nét phải tối. */
export const TREN = 'var(--tren-mau)'
