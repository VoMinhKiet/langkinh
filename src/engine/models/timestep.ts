// Tính số bước cố định cần chạy trong một khung hình. Thuần hàm, dễ kiểm thử.

export interface StepPlan {
  steps: number
  acc: number
}

/**
 * @param acc        phần thời gian dư từ khung trước (giây mô phỏng)
 * @param frameDt    thời gian thật giữa 2 khung (giây)
 * @param speed      tốc độ mô phỏng (0.25, 0.5, 1, 2)
 * @param fixedDt    bước cố định (giây)
 * @param maxFrameDt trần cho frameDt: tab bị ẩn rồi quay lại thì không nhảy cóc
 * @param maxSteps   trần số bước mỗi khung, tránh "xoắn ốc chết" trên máy yếu
 */
export function planSteps(
  acc: number,
  frameDt: number,
  speed: number,
  fixedDt: number,
  maxFrameDt: number,
  maxSteps: number,
): StepPlan {
  const total = acc + Math.min(Math.max(frameDt, 0), maxFrameDt) * speed
  let steps = Math.floor(total / fixedDt)
  if (steps > maxSteps) {
    steps = maxSteps
    return { steps, acc: 0 }
  }
  return { steps, acc: total - steps * fixedDt }
}
