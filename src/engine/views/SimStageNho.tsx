import type { ReactNode } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import { useSimRunner } from '../viewmodels/useSimRunner.ts'
import { useTia } from '../viewmodels/useTia.ts'
import { BangTia } from './BangTia.tsx'
import { ControlBar } from './ControlBar.tsx'
import { Icon } from './Icon.tsx'
import { LoiKe } from './LoiKe.tsx'
import { KhungHinh } from './NutGocNhin.tsx'
import { SanChoi } from './SanChoi.tsx'
import { ThanhBuoc } from './ThanhBuoc.tsx'
import { ThanhTia } from './ThanhTia.tsx'

/**
 * Trang bài trên điện thoại: hình ghim ở trên nên chỉnh số hay đọc lý thuyết vẫn thấy hình, bên dưới là dải quang phổ và nội dung của tia đang chọn,
 * nút chạy và "Bước sau" nằm ở đáy trong tầm ngón cái. Xoay ngang thì hình bên trái, phần còn lại bên phải (xem didong.css).
 * Mở hai hình cùng lúc thì không đủ chỗ để ghim: hai hình xếp chồng và cuộn theo trang.
 */
export function SimStageNho({ def, autoStart = true, tocDo, cuoiKiemTra }: { def: AnySimDefinition; autoStart?: boolean; tocDo?: number; cuoiKiemTra?: ReactNode }) {
  const runner = useSimRunner(def, autoStart, tocDo)
  const haiHinh = useRunnerChon(runner, (ui) => ui.haiHinh)
  const buoc = useRunnerChon(runner, (ui) => ui.params.buoc)
  const dk = useTia(def, buoc)
  const mo = haiHinh && runner.hinhPhu() !== null
  const cacBuoc = def.cacBuoc

  if (dk.tia === 'tao' && def.san) {
    return (
      <div className="bai bai-nho dang-tao">
        <ThanhTia dk={dk} thu={false} />
        <SanChoi san={def.san} runner={runner} />
      </div>
    )
  }
  return (
    <div className={mo ? 'bai bai-nho hai-hinh' : 'bai bai-nho'}>
      <div className="ghim">
        <ThanhBuoc runner={runner} gon />
        <div className="o-canvas">
          <figure className="hinh">
            <KhungHinh runner={runner} />
          </figure>
        </div>
        <LoiKe runner={runner} />
        <ThanhTia dk={dk} thu={false} />
      </div>

      <div className="phan-the">
        <BangTia runner={runner} dk={dk} cuoiKiemTra={cuoiKiemTra} />
      </div>

      {(def.mode === 'time' || cacBuoc) && (
        <div className="thanh-day">
          {def.mode === 'time' && <ControlBar runner={runner} gon />}
          {cacBuoc && def.mode !== 'time' && (
            <button type="button" className="nut" disabled={buoc === 0} onClick={() => runner.setBuoc(buoc - 1)}>
              <Icon ten="trai" /> Bước trước
            </button>
          )}
          {cacBuoc && (
            <button type="button" className="nut nut-buoc-sau" disabled={buoc === cacBuoc.length - 1} onClick={() => runner.setBuoc(buoc + 1)}>
              Bước sau <Icon ten="phai" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
