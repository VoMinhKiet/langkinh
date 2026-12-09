import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

const SPEEDS = [0.25, 0.5, 1, 2]

export function ControlBar({ runner }: { runner: SimRunner }) {
  const ui = useRunnerUi(runner)

  return (
    <div className="thanh-dieu-khien">
      <button type="button" className="nut" onClick={() => runner.setRunning(!ui.running)}>
        {ui.running ? '⏸ Tạm dừng' : '▶ Chạy'}
      </button>
      <button type="button" className="nut" onClick={() => runner.reset()}>
        ↺ Đặt lại
      </button>
      <div className="nhom-nut" role="group" aria-label="Tốc độ mô phỏng">
        {SPEEDS.map((s) => (
          <button
            key={s}
            type="button"
            className="nut"
            aria-pressed={ui.speed === s}
            onClick={() => runner.setSpeed(s)}
          >
            {s.toString().replace('.', ',')}×
          </button>
        ))}
      </div>
    </div>
  )
}
