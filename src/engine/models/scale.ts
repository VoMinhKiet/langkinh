// Đổi qua lại giữa toạ độ thật (mét, giây, ...) và pixel. Thuần TS, không DOM.
// Trục y của thế giới thật hướng lên, trục y của pixel hướng xuống: scale lo việc lật trục.

/** Vùng chữ nhật trong thế giới thật. */
export interface WorldRange {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

/** Vùng chữ nhật trên màn hình (pixel CSS), gốc ở góc trên trái. */
export interface PixelBox {
  left: number
  top: number
  width: number
  height: number
}

export interface Scale {
  /** Toạ độ thật -> pixel. */
  px(x: number): number
  py(y: number): number
  /** Pixel -> toạ độ thật. */
  x(px: number): number
  y(py: number): number
  /** Độ dài thật -> độ dài pixel (theo phương x hoặc y), luôn không âm với đầu vào không âm. */
  lenX(dx: number): number
  lenY(dy: number): number
}

/**
 * Tạo hệ trục: [xMin, xMax] ↔ [left, left + width], [yMin, yMax] ↔ [top + height, top] (y thật hướng lên).
 * Khoảng suy biến (max <= min) được nới ra 1 đơn vị để tránh chia cho 0.
 */
export function createScale(world: WorldRange, box: PixelBox): Scale {
  const xSpan = world.xMax > world.xMin ? world.xMax - world.xMin : 1
  const ySpan = world.yMax > world.yMin ? world.yMax - world.yMin : 1
  const kx = box.width / xSpan
  const ky = box.height / ySpan
  const bottom = box.top + box.height
  return {
    px: (x) => box.left + (x - world.xMin) * kx,
    py: (y) => bottom - (y - world.yMin) * ky,
    x: (px) => world.xMin + (px - box.left) / kx,
    y: (py) => world.yMin + (bottom - py) / ky,
    lenX: (dx) => dx * kx,
    lenY: (dy) => dy * ky,
  }
}
