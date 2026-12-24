/** Khung vẽ 200 × 200; các tia tỏa lên từ điểm (100, 110), chỗ người Lăng. */
const TAM = { x: 100, y: 110 }
const DAI = 96
/** Mỗi tia rộng 30 độ, bảy tia thì hơi hẹp lại để cả quạt không quá 200 độ. Giữa hai tia chừa 5 độ. */
const RONG = 30
const RONG_NHAT = 200
const HO = 2.5

/** Các tia sau lưng Lăng ở form góp ý: `d` của từng tia và số thứ tự màu (0 đỏ đến 6 tím), rải đều trên bảy sắc. */
export function quatGopY(n: number): { d: string; mau: number }[] {
  const mo = Math.min(RONG_NHAT, n * RONG)
  const w = mo / n
  const diem = (goc: number) => {
    const r = (goc * Math.PI) / 180
    return `${(TAM.x + DAI * Math.sin(r)).toFixed(1)} ${(TAM.y - DAI * Math.cos(r)).toFixed(1)}`
  }
  return Array.from({ length: n }, (_, i) => {
    const a = -mo / 2 + i * w + HO
    return { d: `M${TAM.x} ${TAM.y}L${diem(a)}L${diem(a + w - 2 * HO)}z`, mau: n === 1 ? 2 : Math.round((i * 6) / (n - 1)) }
  })
}
