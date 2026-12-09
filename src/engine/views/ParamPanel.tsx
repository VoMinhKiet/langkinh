import { useState } from 'react'
import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

/** Tự sinh thanh trượt + ô nhập số từ `def.params`. */
export function ParamPanel({ runner }: { runner: SimRunner }) {
  const ui = useRunnerUi(runner)
  // Chữ người dùng đang gõ trong ô số, để gõ dở dang (vd "-" hoặc rỗng) không bị ghi đè.
  const [drafts, setDrafts] = useState<Record<string, string>>({})

  if (runner.def.params.length === 0) return null

  return (
    <fieldset className="bang-tham-so">
      <legend>Tham số</legend>
      {runner.def.params.map((pd) => {
        const id = `tham-so-${pd.key}`
        const value = ui.params[pd.key]
        const name = pd.unit ? `${pd.label} (${pd.unit})` : pd.label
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
                type="number"
                aria-label={`${name}, nhập số`}
                min={pd.min}
                max={pd.max}
                step={pd.step}
                value={drafts[pd.key] ?? String(value)}
                onChange={(e) => {
                  const text = e.target.value
                  setDrafts((d) => ({ ...d, [pd.key]: text }))
                  const n = parseFloat(text)
                  if (Number.isFinite(n) && n >= pd.min && n <= pd.max) runner.setParam(pd.key, n)
                }}
                onBlur={() =>
                  setDrafts((d) => {
                    const { [pd.key]: _bo, ...rest } = d
                    void _bo
                    return rest
                  })
                }
              />
            </div>
          </div>
        )
      })}
    </fieldset>
  )
}
