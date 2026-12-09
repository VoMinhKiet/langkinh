// Model: quả bóng rơi tự do có nảy lại. Thuần TS, không React/DOM.
// Đơn giản hóa (ghi cả trong content.md): bỏ qua lực cản không khí; va chạm sàn chỉ làm
// vận tốc đổi chiều và nhân với hệ số nảy e; tích phân Euler nửa ẩn với bước nhỏ.
import type { Params } from '../../../../engine/models/types.ts'

export interface BallState {
  t: number
  /** Độ cao của bóng so với sàn (m). */
  y: number
  /** Vận tốc theo phương thẳng đứng, chiều dương hướng lên (m/s). */
  v: number
  bounces: number
}

/** Dưới ngưỡng này (m/s) sau va chạm thì coi như bóng nằm yên, tránh rung vô hạn. */
const REST_SPEED = 0.3

export function initBall(p: Params): BallState {
  return { t: 0, y: p.h0, v: 0, bounces: 0 }
}

export function stepBall(s: BallState, dt: number, p: Params): void {
  s.t += dt
  if (s.y === 0 && s.v === 0) return // đã nằm yên trên sàn
  s.v -= p.g * dt
  s.y += s.v * dt
  if (s.y <= 0) {
    s.y = 0
    if (s.v < 0) {
      s.v = -s.v * p.e
      s.bounces++
      if (s.v < REST_SPEED) s.v = 0
    }
  }
}
