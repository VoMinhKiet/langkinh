import { useSyncExternalStore } from 'react'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import type { TenIcon } from '../models/icon.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useSimShortcuts } from '../viewmodels/useSimShortcuts.ts'
import { Icon } from './Icon.tsx'

const SPEEDS = [0.25, 0.5, 1, 2]
const vietTocDo = (s: number) => `${s.toString().replace('.', ',')}×`

/** Biểu tượng, chữ và nhãn phím của một nút. Bản gọn (điện thoại) chỉ hiện biểu tượng, chữ nằm ở aria-label. */
function NhanNut({ hinh, chu, phim, gon }: { hinh: TenIcon; chu: string; phim: string; gon: boolean }) {
  if (gon) return <Icon ten={hinh} />
  return (
    <>
      <Icon ten={hinh} /> {chu}
      <kbd className="phim-tat" aria-hidden="true">
        {phim}
      </kbd>
    </>
  )
}

/** Các nút chạy mô phỏng. `gon`: một hàng nút biểu tượng cho điện thoại, tốc độ gom vào một nút bấm để đổi. */
export function ControlBar({ runner, gon = false }: { runner: SimRunner; gon?: boolean }) {
  const running = useRunnerChon(runner, (ui) => ui.running)
  const speed = useRunnerChon(runner, (ui) => ui.speed)
  useSimShortcuts(runner)
  const coTheLui = useSyncExternalStore(runner.subscribe, runner.canStepBack)
  const theoThoiGian = runner.def.mode === 'time'
  const chuChay = running ? 'Tạm dừng' : 'Chạy'

  return (
    <div className="thanh-dieu-khien">
      <button type="button" className="nut nut-chay" aria-label={gon ? chuChay : undefined} aria-keyshortcuts="Space" onClick={() => runner.setRunning(!running)}>
        <NhanNut hinh={running ? 'tamDung' : 'chay'} chu={chuChay} phim="Space" gon={gon} />
      </button>
      {theoThoiGian && (
        <button type="button" className="nut" aria-label="Lùi một bước" aria-keyshortcuts="ArrowLeft" disabled={!coTheLui} onClick={() => runner.stepBack()}>
          <NhanNut hinh="lui" chu="Lùi" phim="←" gon={gon} />
        </button>
      )}
      {theoThoiGian && (
        <button type="button" className="nut" aria-label="Tiến một bước" aria-keyshortcuts="ArrowRight" onClick={() => runner.stepOnce()}>
          <NhanNut hinh="tien" chu="Tiến" phim="→" gon={gon} />
        </button>
      )}
      <button type="button" className="nut" aria-label={gon ? 'Đặt lại' : undefined} aria-keyshortcuts="R" onClick={() => runner.reset()}>
        <NhanNut hinh="datLai" chu="Đặt lại" phim="R" gon={gon} />
      </button>
      {gon ? (
        <button
          type="button"
          className="nut"
          aria-label={`Tốc độ ${vietTocDo(speed)}, bấm để đổi`}
          onClick={() => runner.setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}
        >
          {vietTocDo(speed)}
        </button>
      ) : (
        <div className="nhom-nut" role="group" aria-label="Tốc độ mô phỏng">
          {SPEEDS.map((s) => (
            <button key={s} type="button" className="nut" aria-pressed={speed === s} onClick={() => runner.setSpeed(s)}>
              {vietTocDo(s)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
