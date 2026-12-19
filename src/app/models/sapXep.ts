// Model: các bước sắp xếp nổi bọt (bubble sort) cho phần minh họa "Tin học" ở intro. Thuần TS, không React.

export interface BuocSapXep {
  /** Dãy sau bước này. */
  mang: number[]
  /** Hai vị trí vừa được đổi chỗ ở bước này; null ở bước đầu (chưa đổi gì). */
  doi: [number, number] | null
}

/** Liệt kê từng lần đổi chỗ của thuật toán nổi bọt: bước 0 là dãy ban đầu, mỗi bước sau là một lần đổi hai phần tử kề nhau. Không sửa dãy truyền vào. */
export function cacBuocSapXepNoiBot(dau: readonly number[]): BuocSapXep[] {
  const a = [...dau]
  const buoc: BuocSapXep[] = [{ mang: [...a], doi: null }]
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        buoc.push({ mang: [...a], doi: [j, j + 1] })
      }
    }
  }
  return buoc
}
