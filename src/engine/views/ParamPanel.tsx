import { useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { formatDecimal, parseDecimal } from '../models/decimal.ts'
import { chuSoHienThi, chuanHoa, goiYNhap, khoangNhap } from '../models/param.ts'
import { useRunnerUiThua } from '../viewmodels/useRunnerUi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { Icon } from './Icon.tsx'

/**
 * Tự sinh thanh trượt + ô nhập số từ `def.params` (tham số có `luaChon` thì là hộp chọn).
 * Ô nhập là ô chữ (không phải type=number) để hiện và nhận dấu phẩy như SGK ("9,8"), nhận cả dấu chấm.
 */
export function ParamPanel({ runner }: { runner: SimRunner }) {
  const ui = useRunnerUiThua(runner)
  // Chữ người dùng đang gõ trong ô số, để gõ dở dang (vd "-" hoặc rỗng) không bị ghi đè.
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const daDoi = useSyncExternalStore(runner.subscribeUi, runner.hasChangedParams)

  const buoc = runner.buocDay()
  const cacThamSo = buoc ? runner.def.params.filter((pd) => buoc.thamSo.includes(pd.key)) : runner.def.params

  if (cacThamSo.length === 0) return null

  return (
    <fieldset className="bang-tham-so">
      <legend>Tham số</legend>
      {cacThamSo.map((pd) => {
        const id = `tham-so-${pd.key}`
        const value = ui.params[pd.key]
        const name = pd.unit ? `${pd.label} (${pd.unit})` : pd.label
        const digits = chuSoHienThi(pd, value)
        const khoang = khoangNhap(pd)
        const goiY = goiYNhap(pd)
        if (pd.luaChon) {
          return (
            <div className="tham-so" key={pd.key}>
              <label htmlFor={id}>{name}</label>
              <select id={id} className="tham-so-chon" value={value} onChange={(e) => runner.setParam(pd.key, Number(e.target.value))}>
                {pd.luaChon.map((ten, i) => (
                  <option key={ten} value={i}>
                    {ten}
                  </option>
                ))}
              </select>
            </div>
          )
        }
        const boBan = () =>
          setDrafts((d) => {
            const { [pd.key]: _bo, ...rest } = d
            void _bo
            return rest
          })
        // Enter hoặc rời ô: số ngoài khoảng cho phép được kẹp lại; chữ không hợp lệ thì trả về giá trị đang dùng.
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
          const next = chuanHoa(pd, value + (e.key === 'ArrowUp' ? pd.step : -pd.step))
          setDrafts((d) => ({ ...d, [pd.key]: formatDecimal(next, chuSoHienThi(pd, next), true) }))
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
                inputMode={khoang.min >= 0 ? 'decimal' : 'text'}
                autoComplete="off"
                aria-label={`${name}, nhập số`}
                aria-describedby={goiY ? `${id}-goi-y` : undefined}
                value={drafts[pd.key] ?? formatDecimal(value, digits, true)}
                onKeyDown={onKeyDown}
                onChange={(e) => {
                  const text = e.target.value
                  setDrafts((d) => ({ ...d, [pd.key]: text }))
                  const n = parseDecimal(text)
                  if (Number.isFinite(n) && n >= khoang.min && n <= khoang.max) runner.setParam(pd.key, n)
                }}
                onBlur={chot}
              />
            </div>
            {goiY && (
              <small className="tham-so-goi-y" id={`${id}-goi-y`}>
                {goiY}
              </small>
            )}
          </div>
        )
      })}
      <button type="button" className="nut ve-mac-dinh" disabled={!daDoi} onClick={() => runner.resetParams()}>
        <Icon ten="datLai" /> Về mặc định
      </button>
    </fieldset>
  )
}
