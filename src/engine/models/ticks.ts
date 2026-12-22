// Chia khoảng "đẹp" cho trục và định dạng số theo kiểu Việt Nam (dấu phẩy thập phân).

export interface Ticks {
  ticks: number[]
  min: number
  max: number
  step: number
}

export function niceTicks(min: number, max: number, target = 5): Ticks {
  if (!(max > min)) max = min + 1
  const raw = (max - min) / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  const norm = raw / mag
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag
  const start = Math.floor(min / step + 1e-9) * step
  const end = Math.ceil(max / step - 1e-9) * step
  const ticks: number[] = []
  for (let v = start; v <= end + step * 1e-9; v += step) ticks.push(Number(v.toPrecision(12)))
  return { ticks, min: start, max: end, step }
}

const cache = new Map<string, Intl.NumberFormat>()

/** @param fixed true: luôn đủ `digits` chữ số thập phân (cho số hiển thị, tránh nhảy chữ). */
export function formatNumber(v: number, digits = 2, fixed = false): string {
  if (!Number.isFinite(v)) return '—' // đại lượng không xác định (vd đỉnh parabol khi a = 0)
  const key = `${digits}:${fixed}`
  let f = cache.get(key)
  if (!f) {
    f = new Intl.NumberFormat('vi-VN', {
      maximumFractionDigits: digits,
      minimumFractionDigits: fixed ? digits : 0,
    })
    cache.set(key, f)
  }
  // Làm tròn trước để số âm rất nhỏ không hiện thành "-0".
  const rounded = Number(v.toFixed(digits))
  // Dấu trừ toán học (−) cho khớp với công thức, thay cho gạch nối.
  return f.format(rounded === 0 ? 0 : rounded).replace('-', '−')
}
