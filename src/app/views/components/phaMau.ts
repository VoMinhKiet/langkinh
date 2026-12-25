/** Trình duyệt có hàm pha màu của CSS không (Chrome 111, Safari 16.2 trở lên). */
const PHA_DUOC = typeof CSS !== 'undefined' && CSS.supports('color', 'color-mix(in srgb, red, red)')

/** Pha hai màu CSS: `phan` phần trăm màu `a`, còn lại màu `b`. Trình duyệt cũ thì lấy luôn màu chiếm phần nhiều hơn. */
export const pha = (a: string, phan: number, b: string): string => (PHA_DUOC ? `color-mix(in srgb, ${a} ${phan}%, ${b})` : phan >= 50 ? a : b)
