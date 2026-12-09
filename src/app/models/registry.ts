// Model: danh sách tất cả bài mô phỏng. Các bài thật sẽ được thêm vào ở Bước 4 trở đi.

export type MonHoc = 'vatly' | 'hoahoc' | 'sinhhoc' | 'toan' | 'tin'

export const TEN_MON: Record<MonHoc, string> = {
  vatly: 'Vật lý',
  hoahoc: 'Hóa học',
  sinhhoc: 'Sinh học',
  toan: 'Toán',
  tin: 'Tin học',
}

export interface SimEntry {
  id: string
  title: string
  mon: MonHoc
  lop: number
  tomTat?: string
}

export const sims: SimEntry[] = []

export function findSim(id: string): SimEntry | undefined {
  return sims.find((s) => s.id === id)
}
