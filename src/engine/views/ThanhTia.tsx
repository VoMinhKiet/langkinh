import type { TenIcon } from '../models/icon.ts'
import type { Tia } from '../models/tia.ts'
import type { DieuKhienTia } from '../viewmodels/useTia.ts'
import { Icon } from './Icon.tsx'

const HINH: Record<Tia, TenIcon> = { xem: 'xem', thu: 'thu', tao: 'sanTao', hieu: 'hieu', kiemTra: 'kiemTra' }

/** Dải quang phổ: mỗi màu là một việc của người học. Bấm lại màu đang mở thì thu bảng lại (chỉ máy tính, `thu`). */
export function ThanhTia({ dk, thu }: { dk: DieuKhienTia; thu: boolean }) {
  return (
    <div className="thanh-tia" role="group" aria-label="Phần đang xem">
      {dk.cac.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tia tia-${t.id}`}
          aria-pressed={t.id === dk.tia && (dk.mo || !thu)}
          title={t.mo}
          onClick={() => {
            if (thu) dk.bam(t.id)
            else {
              dk.chon(t.id)
              window.scrollTo(0, 0) // phần mới luôn bắt đầu từ đầu, ngay dưới hình
            }
          }}
        >
          <Icon ten={HINH[t.id]} />
          {t.ten}
        </button>
      ))}
    </div>
  )
}
