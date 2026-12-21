// Lịch sử số liệu cho đồ thị. Khi đầy thì bỏ bớt một nửa điểm (giữ nguyên hình dạng toàn đường).

export class GraphHistory {
  xs: number[] = []
  ys: number[][]
  private stride = 1
  private counter = 0
  private readonly maxPoints: number

  constructor(seriesCount: number, maxPoints = 3000) {
    this.maxPoints = maxPoints
    this.ys = Array.from({ length: seriesCount }, () => [])
  }

  record(x: number, values: number[]): void {
    if (this.counter++ % this.stride !== 0) return
    this.xs.push(x)
    for (let i = 0; i < this.ys.length; i++) this.ys[i].push(values[i])
    if (this.xs.length >= this.maxPoints) this.decimate()
  }

  reset(): void {
    this.xs.length = 0
    for (const y of this.ys) y.length = 0
    this.stride = 1
    this.counter = 0
  }

  private decimate(): void {
    const last = this.xs.length - 1
    const keep = (_: number, i: number) => i % 2 === 0 || i === last
    this.xs = this.xs.filter(keep)
    this.ys = this.ys.map((y) => y.filter(keep))
    this.stride *= 2
  }
}
