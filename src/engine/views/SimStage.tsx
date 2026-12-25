import type { ReactNode } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import { useSimRunner } from '../viewmodels/useSimRunner.ts'
import { useTia } from '../viewmodels/useTia.ts'
import { BangTia } from './BangTia.tsx'
import { ControlBar } from './ControlBar.tsx'
import { LoiKe } from './LoiKe.tsx'
import { KhungHinh } from './NutGocNhin.tsx'
import { SanChoi } from './SanChoi.tsx'
import { ThanhBuoc } from './ThanhBuoc.tsx'
import { ThanhTia } from './ThanhTia.tsx'

/**
 * Trang bài trên máy tính và máy chiếu: một bàn làm việc vừa đúng màn hình. Bên trái là hình với lời kể và nút chạy,
 * bên phải là một bảng duy nhất, nội dung tùy tia đang chọn ở dải quang phổ sát mép. Dùng `key={def.id}`.
 * `cuoiKiemTra`: phần app đặt thêm ở cuối tia Kiểm tra.
 */
export function SimStage({ def, autoStart = true, tocDo, moBang = true, cuoiKiemTra }: { def: AnySimDefinition; autoStart?: boolean; tocDo?: number; moBang?: boolean; cuoiKiemTra?: ReactNode }) {
  const runner = useSimRunner(def, autoStart, tocDo)
  const haiHinh = useRunnerChon(runner, (ui) => ui.haiHinh)
  const buoc = useRunnerChon(runner, (ui) => ui.params.buoc)
  const dk = useTia(def, buoc, moBang)

  return (
    <div className={`ban ban-${dk.tia}${dk.mo ? ' co-bang' : ''}`}>
      {dk.tia === 'tao' && def.san ? (
        <SanChoi san={def.san} runner={runner} />
      ) : (
        <>
          <section className="ban-hinh" aria-label="Mô phỏng">
            <ThanhBuoc runner={runner} />
            <div className="o-canvas">
              <figure className={haiHinh && runner.hinhPhu() !== null ? 'hinh hai-hinh' : 'hinh'}>
                <KhungHinh runner={runner} />
                <LoiKe runner={runner} />
              </figure>
            </div>
            {def.mode === 'time' && <ControlBar runner={runner} />}
          </section>
          {dk.mo && (
            <aside className="ban-bang" aria-label={dk.cac.find((t) => t.id === dk.tia)!.ten}>
              <BangTia runner={runner} dk={dk} cuoiKiemTra={cuoiKiemTra} />
            </aside>
          )}
        </>
      )}
      <ThanhTia dk={dk} thu />
    </div>
  )
}
