import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import type { RunnerUi, SimRunner } from './SimRunner.ts'

/** Chỉ đọc một giá trị (số, chữ, đúng/sai): kéo thanh trượt hay kéo trên hình mà giá trị này không đổi thì component không vẽ lại. */
export function useRunnerChon<T extends number | string | boolean>(runner: SimRunner, chon: (ui: RunnerUi) => T): T {
  return useSyncExternalStore(runner.subscribeUi, () => chon(runner.ui))
}

/**
 * Như `runner.ui` nhưng lúc người dùng kéo thẳng trên hình thì báo thưa, vài lần mỗi giây, và luôn báo giá trị cuối. Bảng tham số có nhiều
 * thanh trượt, dựng lại nó ở từng khung hình làm máy yếu khựng tay kéo, mà lúc đó mắt đang nhìn hình.
 */
export class UiThua {
  static readonly NGHI = 150 // ms
  private readonly runner: SimRunner
  private ui: RunnerUi

  constructor(runner: SimRunner) {
    this.runner = runner
    this.ui = runner.ui
  }
  lay = (): RunnerUi => (this.runner.keoTrenHinh ? this.ui : (this.ui = this.runner.ui))
  subscribe = (fn: () => void): (() => void) => {
    let hen: ReturnType<typeof setTimeout> | undefined
    const bao = () => {
      hen = undefined
      this.ui = this.runner.ui
      fn()
    }
    const bo = this.runner.subscribeUi(() => {
      if (this.runner.keoTrenHinh) hen ??= setTimeout(bao, UiThua.NGHI)
      else {
        clearTimeout(hen)
        bao()
      }
    })
    return () => {
      clearTimeout(hen)
      bo()
    }
  }
}
export function useRunnerUiThua(runner: SimRunner): RunnerUi {
  const kho = useMemo(() => new UiThua(runner), [runner])
  return useSyncExternalStore(kho.subscribe, kho.lay)
}

const NGHI_LAC = 2000 // ms

/** Số lần Lăng lắc: tăng khi tham số đổi, đang kéo liên tục thì cách nhau ít nhất `NGHI_LAC` để không dựng lại hoạt ảnh ở từng khung. */
export function useLanLac(runner: SimRunner): number {
  const [lan, setLan] = useState(0)
  useEffect(() => {
    let params = runner.ui.params
    let truoc = -Infinity
    return runner.subscribeUi(() => {
      if (runner.ui.params === params) return
      params = runner.ui.params
      const now = performance.now()
      if (now - truoc < NGHI_LAC) return
      truoc = now
      setLan((n) => n + 1)
    })
  }, [runner])
  return lan
}
