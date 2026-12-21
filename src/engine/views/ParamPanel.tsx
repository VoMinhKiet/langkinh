import { useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { decimalsOf, formatDecimal, parseDecimal } from '../models/decimal.ts'
import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

/**
 * Tự sinh thanh trượt + ô nhập số từ `def.params`.
 * Ô nhập là ô chữ (không phải type=number) để hiện và nhận dấu phẩy như SGK ("9,8"), nhận cả dấu chấm.
 */
export function ParamPanel({ runner }: { runner: SimRunner }) {
  const ui = useRunnerUi(runner)
  // Chữ người dùng đang gõ trong ô số, để gõ dở dang (vd "-" hoặc rỗng) không bị ghi đè.
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const daDoi = useSyncExternalStore(runner.subscribeUi, runner.hasChangedParams)

  if (runner.def.params.length === 0) return null

  return (
    <fieldset className="bang-tham-so">
      <legend>Tham số</legend>
      {runner.def.params.map((pd) => {
        const id = `tham-so-${pd.key}`
        const value = ui.params[pd.key]
        const name = pd.unit ? `${pd.label} (${pd.unit})` : pd.label
        const digits = decimalsOf(pd.step)
        const boBan = () =>
          setDrafts((d) => {
            const { [pd.key]: _bo, ...rest } = d
            void _bo
            return rest
          })
        // Enter hoặc rời ô: số ngoài khoảng được kẹp vào [min, max]; chữ không hợp lệ thì trả về giá trị đang dùng.
        const chot = () => {
          const n = parseDecimal(drafts[pd.key] ?? '')
          if (Number.isFinite(n)) runner.setParam(pd.key, n)
          boBan()
        }
        // Mũi tên lên/xuống đổi một bước như ô số thông thường.
        const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
          if (e.key === 'Enter') {
            chot()
            return
          }
          if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
          e.preventDefault()
          const next = Math.min(pd.max, Math.max(pd.min, Number((value + (e.key === 'ArrowUp' ? pd.step : -pd.step)).toFixed(digits))))
          setDrafts((d) => ({ ...d, [pd.key]: formatDecimal(next, digits, true) }))
          runner.setParam(pd.key, next)
        }
        return (
          <div className="tham-so" key={pd.key}>
            <label htmlFor={id}>{name}</label>
            <div className="tham-so-nhap">
              <input
                id={id}
                type="range"
                min={pd.min}
                max={pd.max}
                step={pd.step}
                value={value}
                onChange={(e) => runner.setParam(pd.key, e.target.valueAsNumber)}
              />
              <input
                type="text"
                inputMode={pd.min >= 0 ? 'decimal' : 'text'}
                autoComplete="off"
                aria-label={`${name}, nhập số`}
                value={drafts[pd.key] ?? formatDecimal(value, digits, true)}
                onKeyDown={onKeyDown}
                onChange={(e) => {
                  const text = e.target.value
                  setDrafts((d) => ({ ...d, [pd.key]: text }))
                  const n = parseDecimal(text)
                  if (Number.isFinite(n) && n >= pd.min && n <= pd.max) runner.setParam(pd.key, n)
                }}
                onBlur={chot}
              />
            </div>
          </div>
        )
      })}
      <button type="button" className="nut ve-mac-dinh" disabled={!daDoi} onClick={() => runner.resetParams()}>
        ↺ Về mặc định
      </button>
    </fieldset>
  )
}
