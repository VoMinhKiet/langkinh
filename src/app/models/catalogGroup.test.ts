import { describe, expect, it } from 'vitest'
import type { SimMeta } from '../../engine/models/types.ts'
import { cacLopCo, chuanHoaTimKiem, locBai, nhomTheoMonLop } from './catalogGroup.ts'

function bai(id: string, mon: SimMeta['mon'], lop: number, chuDe: string, title = id): SimMeta {
  return { id, title, mon, lop, chuDe, params: [], cauHoiGoiY: [] }
}

const DS: SimMeta[] = [
  bai('hh10-a', 'hoahoc', 10, 'Nguyên tử'),
  bai('vl11-a', 'vatly', 11, 'Dao động'),
  bai('vl10-roi', 'vatly', 10, 'Chuyển động rơi tự do', 'Rơi tự do'),
  bai('vl10-nem', 'vatly', 10, 'Chuyển động ném', 'Ném xiên'),
  bai('vl10-roi2', 'vatly', 10, 'Chuyển động rơi tự do', 'Rơi có sức cản'),
]

describe('chuanHoaTimKiem', () => {
  it('bỏ dấu, đ thành d, viết thường', () => {
    expect(chuanHoaTimKiem('  Rơi Tự DO Đẹp ')).toBe('roi tu do dep')
  })
})

describe('nhomTheoMonLop', () => {
  const nhom = nhomTheoMonLop(DS)
  it('môn theo đúng thứ tự, bỏ môn không có bài', () => {
    expect(nhom.map((n) => n.mon)).toEqual(['vatly', 'hoahoc'])
  })
  it('lớp tăng dần', () => {
    expect(nhom[0].lops.map((l) => l.lop)).toEqual([10, 11])
  })
  it('chủ đề xếp theo bài xuất hiện đầu tiên, gom các bài cùng chủ đề', () => {
    const lop10 = nhom[0].lops[0]
    expect(lop10.chuDes.map((c) => c.chuDe)).toEqual(['Chuyển động rơi tự do', 'Chuyển động ném'])
    expect(lop10.chuDes[0].sims.map((s) => s.id)).toEqual(['vl10-roi', 'vl10-roi2'])
  })
  it('danh sách rỗng thì ra rỗng', () => {
    expect(nhomTheoMonLop([])).toEqual([])
  })
})

describe('cacLopCo', () => {
  it('theo môn hoặc mọi môn', () => {
    expect(cacLopCo(DS, 'vatly')).toEqual([10, 11])
    expect(cacLopCo(DS, 'hoahoc')).toEqual([10])
    expect(cacLopCo(DS, null)).toEqual([10, 11])
  })
})

describe('locBai', () => {
  it('lọc theo môn và lớp', () => {
    expect(locBai(DS, { mon: 'vatly', lop: 10, tuKhoa: '' })).toHaveLength(3)
    expect(locBai(DS, { mon: null, lop: 11, tuKhoa: '' }).map((m) => m.id)).toEqual(['vl11-a'])
  })
  it('tìm không dấu, cần đủ mọi từ', () => {
    expect(locBai(DS, { mon: null, lop: null, tuKhoa: 'roi tu do' }).map((m) => m.id)).toEqual(['vl10-roi', 'vl10-roi2'])
    expect(locBai(DS, { mon: null, lop: null, tuKhoa: 'roi suc can' }).map((m) => m.id)).toEqual(['vl10-roi2'])
    expect(locBai(DS, { mon: null, lop: null, tuKhoa: 'roi' })).toHaveLength(2)
  })
  it('không khớp thì rỗng', () => {
    expect(locBai(DS, { mon: null, lop: null, tuKhoa: 'xyz' })).toEqual([])
  })
})
