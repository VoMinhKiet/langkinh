// Model: phép tính nhịp chuyển động cho đoạn phim giới thiệu. Thuần số, không DOM.
export type Diem = [number, number]

export const TAU = Math.PI * 2
export const kep = (x: number, a = 0, b = 1): number => Math.min(b, Math.max(a, x))
export const giua = (a: number, b: number, k: number): number => a + (b - a) * k
/** Tiến độ 0..1 của thời điểm t trong đoạn từ a tới b. */
export const doan = (t: number, a: number, b: number): number => kep((t - a) / (b - a))
/** Chậm ở hai đầu. */
export const muot = (x: number): number => x * x * (3 - 2 * x)
/** Nhanh dần. */
export const vao = (x: number): number => x * x * x
/** Chậm dần. */
export const ra = (x: number): number => 1 - (1 - x) ** 3
export const vaoRa = (x: number): number => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
/** Vượt đích một chút rồi về. */
export const nay = (x: number): number => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2)
/** Dao động tắt dần quanh 0, bắt đầu từ x = 0. */
export const rung = (x: number, tanSo = 3, tat = 5): number => (x <= 0 ? 0 : Math.sin(x * TAU * tanSo) * Math.exp(-x * tat))
/** Số "ngẫu nhiên" 0..1 cố định theo chỉ số: chiếu lại lúc nào cũng ra đúng một hình. */
export const ngau = (i: number): number => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}
/** Điểm trên đường cong Bézier bậc ba. */
export const bezier = (p: readonly Diem[], u: number): Diem => {
  const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u
  return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]]
}
