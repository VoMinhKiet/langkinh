import { describe, expect, it } from 'vitest'
import { cacBuocSapXepNoiBot } from './sapXep.ts'

/** Số cặp nghịch thế = số lần đổi chỗ tối thiểu của sắp xếp nổi bọt. */
function demNghichThe(a: number[]): number {
  let n = 0
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) n++
  return n
}

describe('cacBuocSapXepNoiBot', () => {
  const dau = [3, 5, 2, 4, 1]

  it('bước đầu là dãy ban đầu, bước cuối là dãy đã sắp tăng dần', () => {
    const buoc = cacBuocSapXepNoiBot(dau)
    expect(buoc[0]).toEqual({ mang: [3, 5, 2, 4, 1], doi: null })
    expect(buoc[buoc.length - 1].mang).toEqual([1, 2, 3, 4, 5])
  })
  it('số lần đổi chỗ bằng số cặp nghịch thế (7 với dãy mẫu, tính tay)', () => {
    expect(demNghichThe(dau)).toBe(7)
    expect(cacBuocSapXepNoiBot(dau)).toHaveLength(1 + 7)
  })
  it('mỗi bước chỉ đổi hai phần tử kề nhau', () => {
    const buoc = cacBuocSapXepNoiBot(dau)
    for (let k = 1; k < buoc.length; k++) {
      const [i, j] = buoc[k].doi!
      expect(j).toBe(i + 1)
      expect(buoc[k].mang[i]).toBe(buoc[k - 1].mang[j])
      expect(buoc[k].mang[j]).toBe(buoc[k - 1].mang[i])
    }
  })
  it('không sửa dãy truyền vào; dãy đã sắp hoặc rỗng thì không đổi gì', () => {
    const goc = [2, 1]
    cacBuocSapXepNoiBot(goc)
    expect(goc).toEqual([2, 1])
    expect(cacBuocSapXepNoiBot([1, 2, 3])).toHaveLength(1)
    expect(cacBuocSapXepNoiBot([])).toHaveLength(1)
  })
})
