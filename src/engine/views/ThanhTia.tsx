import type { Tia } from '../models/tia.ts'
import type { DieuKhienTia } from '../viewmodels/useTia.ts'

/** Nét vẽ biểu tượng của từng tia, khung 24 × 24. */
const HINH: Record<Tia, string> = {
  xem: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z',
  thu: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  tao: 'M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2zM19 16v4M17 18h4',
  hieu: 'M12 6.5C10 5 7 4.6 3.5 5v13.5c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5zM12 6.5V20',
  kiemTra: 'M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7',
}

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
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d={HINH[t.id]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.ten}
        </button>
      ))}
    </div>
  )
}
