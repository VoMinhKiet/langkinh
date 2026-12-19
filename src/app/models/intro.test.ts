import { afterEach, describe, expect, it, vi } from 'vitest'
import { INTRO_SCENES_MS, introStore, resetIntroStoreForTest } from './intro.ts'

function gia(hash: string, daXem: string | null) {
  vi.stubGlobal('window', { location: { hash } })
  vi.stubGlobal('localStorage', {
    getItem: () => daXem,
    setItem: vi.fn(),
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
  resetIntroStoreForTest()
})

describe('introStore', () => {
  it('ba cảnh đầu tự chạy, tổng từ 5 đến 8 giây (cảnh thứ tư đợi người dùng)', () => {
    const tong = INTRO_SCENES_MS.reduce((a, b) => a + b, 0)
    expect(INTRO_SCENES_MS).toHaveLength(3)
    expect(tong).toBeGreaterThanOrEqual(5000)
    expect(tong).toBeLessThanOrEqual(8000)
  })
  it('lần đầu vào trang chủ thì mở', () => {
    gia('', null)
    expect(introStore.getSnapshot()).toBe(true)
  })
  it('đã xem rồi thì không mở', () => {
    gia('#/', '1')
    expect(introStore.getSnapshot()).toBe(false)
  })
  it('mở thẳng link bài thì không mở', () => {
    gia('#/bai/demo', null)
    expect(introStore.getSnapshot()).toBe(false)
  })
  it('finish đóng, ghi nhớ đã xem và báo cho người nghe; show mở lại', () => {
    gia('#/', null)
    const fn = vi.fn()
    introStore.subscribe(fn)
    expect(introStore.getSnapshot()).toBe(true)
    introStore.finish()
    expect(introStore.getSnapshot()).toBe(false)
    expect(localStorage.setItem).toHaveBeenCalledWith('langkinh.introSeen', '1')
    introStore.show()
    expect(introStore.getSnapshot()).toBe(true)
    expect(fn).toHaveBeenCalledTimes(2)
  })
})
