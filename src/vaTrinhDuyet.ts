// Vá những hàm mà trình duyệt cũ chưa có, để máy nào cũng chạy được như nhau: iPhone dừng ở iOS 15, máy Windows 7 dừng ở Chrome 109, Android cũ.
// main.tsx nạp file này đầu tiên. Trình duyệt mới đã có sẵn thì không đụng gì. Cú pháp mới do Vite hạ xuống (build.target), màu pha thì xem vite.config.ts.

const them = (lop: { prototype: object } | undefined, ten: string, ham: unknown): void => {
  if (lop && !(ten in lop.prototype)) Object.defineProperty(lop.prototype, ten, { value: ham, writable: true, configurable: true })
}

/** Hình chữ nhật bo góc (có từ Chrome 99, Safari 16). Bán kính là một số hoặc mảng góc: trên trái, trên phải, dưới phải, dưới trái. */
export function roundRect(this: CanvasPath, x: number, y: number, w: number, h: number, r: number | number[] = 0): void {
  const goc = typeof r === 'number' ? [r] : r
  const [a = 0, b = a, c = a, d = b] = goc
  // Hai góc cộng lại dài hơn cạnh thì thu nhỏ cả bốn góc theo cùng tỉ lệ.
  const ti = Math.min(1, ...[[w, a + b], [w, c + d], [h, a + d], [h, b + c]].map(([canh, tong]) => (tong > 0 ? Math.abs(canh) / tong : 1)))
  const [A, B, C, D] = [a * ti, b * ti, c * ti, d * ti]
  const [i, j] = [w < 0 ? -1 : 1, h < 0 ? -1 : 1]
  this.moveTo(x + i * A, y)
  this.lineTo(x + w - i * B, y)
  this.arcTo(x + w, y, x + w, y + h, B)
  this.lineTo(x + w, y + h - j * C)
  this.arcTo(x + w, y + h, x, y + h, C)
  this.lineTo(x + i * D, y + h)
  this.arcTo(x, y + h, x, y, D)
  this.lineTo(x, y + j * A)
  this.arcTo(x, y, x + w, y, A)
  this.closePath()
  this.moveTo(x, y)
}

/** Chép sâu dữ liệu thường: số, chữ, mảng, đối tượng. */
export const chepSau = <T,>(v: T): T =>
  (Array.isArray(v) ? v.map(chepSau) : v !== null && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, chepSau(x)])) : v) as T

/** Phần tử thứ `i`, số âm thì đếm từ cuối. */
export function at<T>(this: ArrayLike<T>, i: number): T | undefined {
  return this[i < 0 ? this.length + i : i]
}

export function findLast<T>(this: T[], ham: (x: T, i: number, ds: T[]) => unknown): T | undefined {
  for (let i = this.length - 1; i >= 0; i--) if (ham(this[i], i, this)) return this[i]
  return undefined
}

if (typeof window !== 'undefined') {
  them(window.CanvasRenderingContext2D, 'roundRect', roundRect)
  them(window.Path2D, 'roundRect', roundRect)
  them(Array, 'at', at)
  them(String, 'at', at)
  them(Array, 'findLast', findLast)
  window.structuredClone ??= chepSau
  // Chưa có hộp thoại gốc (Safari trước 15.4): mở như một khung thường.
  if (!('HTMLDialogElement' in window)) {
    them(HTMLUnknownElement, 'showModal', function (this: HTMLElement) {
      this.setAttribute('open', '')
    })
    them(HTMLUnknownElement, 'close', function (this: HTMLElement) {
      this.removeAttribute('open')
      this.dispatchEvent(new Event('close'))
    })
  }
}
