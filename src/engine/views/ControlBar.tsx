import { useSyncExternalStore } from 'react'
import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useSimShortcuts } from '../viewmodels/useSimShortcuts.ts'

const SPEEDS = [0.25, 0.5, 1, 2]

/** Nhãn phím gợi ý trên nút; tự ẩn trên thiết bị cảm ứng (xem .phim-tat). */
function Phim({ children }: { children: string }) {
  return (
    <kbd className="phim-tat" aria-hidden="true">
      {children}
    </kbd>
  )
}

export function ControlBar({ runner }: { runner: SimRunner }) {
  const ui = useRunnerUi(runner)
  useSimShortcuts(runner)
  const coTheLui = useSyncExternalStore(runner.subscribe, runner.canStepBack)
  const theoThoiGian = runner.def.mode === 'time'

  return (
    <div className="thanh-dieu-khien">
      <button
        type="button"
        className="nut"
        aria-keyshortcuts="Space"
        onClick={() => runner.setRunning(!ui.running)}
      >
        {ui.running ? '⏸ Tạm dừng' : '▶ Chạy'}
        <Phim>Space</Phim>
      </button>
      {theoThoiGian && (
        <button
          type="button"
          className="nut"
          aria-label="Lùi một bước"
          aria-keyshortcuts="ArrowLeft"
          disabled={!coTheLui}
          onClick={() => runner.stepBack()}
        >
          ⏮ Lùi
          <Phim>←</Phim>
        </button>
      )}
      {theoThoiGian && (
        <button
          type="button"
          className="nut"
          aria-label="Tiến một bước"
          aria-keyshortcuts="ArrowRight"
          onClick={() => runner.stepOnce()}
        >
          ⏭ Tiến
          <Phim>→</Phim>
        </button>
      )}
      <button type="button" className="nut" aria-keyshortcuts="R" onClick={() => runner.reset()}>
        ↺ Đặt lại
        <Phim>R</Phim>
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
