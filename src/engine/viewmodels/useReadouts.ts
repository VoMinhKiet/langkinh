import { useEffect, useState } from 'react'
import { formatNumber } from '../models/ticks.ts'
import type { SimRunner } from './SimRunner.ts'

export interface ReadoutValue {
  label: string
  text: string
}

const REFRESH_MS = 100

function compute(runner: SimRunner): ReadoutValue[] {
  const { def, state } = runner
  return (def.readouts ?? []).map((r) => ({
    label: r.label,
    text: `${formatNumber(r.value(state), r.digits ?? 2, true)}${r.unit === '°' ? '°' : r.unit ? ` ${r.unit}` : ''}`,
  }))
}

/** Giá trị các ô số hiển thị, cập nhật tối đa ~10 lần/giây để không render React 60 lần/giây. */
export function useReadouts(runner: SimRunner): ReadoutValue[] {
  const [values, setValues] = useState(() => compute(runner))

  useEffect(() => {
    let timer = 0
    let last = 0
    const flush = () => {
      timer = 0
      last = performance.now()
      setValues(compute(runner))
    }
    const unsubscribe = runner.subscribe(() => {
      if (timer) return
      timer = window.setTimeout(flush, Math.max(0, REFRESH_MS - (performance.now() - last)))
    })
    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [runner])

  return values
}
