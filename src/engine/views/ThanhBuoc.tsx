import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import { Icon } from './Icon.tsx'

/** Thanh các bước dạy phía trên hình: bấm số để nhảy tới một bước, bấm "Bước sau" khi cả lớp đã hiểu. `gon`: bỏ nút "Bước sau" (điện thoại đặt nó ở đáy màn hình). */
export function ThanhBuoc({ runner, gon = false }: { runner: SimRunner; gon?: boolean }) {
  const buoc = useRunnerChon(runner, (ui) => ui.params.buoc)
  const cac = runner.def.cacBuoc
  if (!cac) return null
  return (
    <nav className="thanh-buoc" aria-label="Các bước của bài">
      <ol>
        {cac.map((b, i) => (
          <li key={b.ten}>
            <button
              type="button"
              className="nut nut-buoc"
              aria-current={i === buoc ? 'step' : undefined}
              aria-label={`Bước ${i + 1}: ${b.ten}`}
              onClick={() => runner.setBuoc(i)}
            >
              <span>{i + 1}</span>
              <span className="nut-buoc-ten">{b.ten}</span>
            </button>
          </li>
        ))}
      </ol>
      {!gon && (
        <button type="button" className="nut nut-buoc-sau" disabled={buoc === cac.length - 1} onClick={() => runner.setBuoc(buoc + 1)}>
          Bước sau <Icon ten="phai" />
        </button>
      )}
    </nav>
  )
}
