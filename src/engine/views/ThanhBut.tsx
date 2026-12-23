import type { ReactNode } from 'react'
import { KIEU_NET, MAU_BUT, type KieuNet } from '../models/giang.ts'
import type { ButVe } from '../viewmodels/ButVe.ts'
import { useButUi } from '../viewmodels/useLopGiang.ts'

const HINH: Record<KieuNet | 'hoanTac' | 'xoa', ReactNode> = {
  tuDo: <path d="M4 20l1.2-4.6L16.4 4.2a1.6 1.6 0 0 1 2.3 0l1.1 1.1a1.6 1.6 0 0 1 0 2.3L8.6 18.8zM14.4 6.2l3.4 3.4" />,
  muiTen: <path d="M5 19L19 5M10 5h9v9" />,
  khoanh: <ellipse cx="12" cy="12" rx="9" ry="6.5" />,
  hoanTac: <path d="M9 5L4 10l5 5M4 10h10a5.5 5.5 0 0 1 0 11h-3" />,
  xoa: <path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13h9l1-13M10.5 11v5.5M13.5 11v5.5" />,
}
const Hinh = ({ ten }: { ten: keyof typeof HINH }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    {HINH[ten]}
  </svg>
)

/** Nút lấy và cất bút vẽ, đặt trên thanh đầu trang bài. */
export function NutBut({ but }: { but: ButVe }) {
  const { mo, coHinh } = useButUi(but)
  return (
    <button type="button" className="nut nut-but" aria-pressed={mo} disabled={!coHinh} aria-keyshortcuts="B" title={mo ? 'Cất bút và xóa nét vẽ (phím B)' : 'Vẽ lên hình để giảng (phím B)'} onClick={() => but.moCat()}>
      <Hinh ten="tuDo" />
      Bút vẽ
      <kbd className="phim-tat" aria-hidden="true">
        B
      </kbd>
    </button>
  )
}

/** Hộp bút: kiểu nét, màu mực, hoàn tác, xóa hết. Chỉ hiện khi đang lấy bút ra. */
export function ThanhBut({ but }: { but: ButVe }) {
  const { mo, kieu, mau, soNet } = useButUi(but)
  if (!mo) return null
  return (
    <div className="thanh-but" role="toolbar" aria-label="Bút vẽ lên hình">
      <div className="nhom-nut" role="group" aria-label="Kiểu nét">
        {KIEU_NET.map((k) => (
          <button key={k.id} type="button" className="nut nut-icon" aria-label={k.ten} title={k.ten} aria-pressed={k.id === kieu} onClick={() => but.chonKieu(k.id)}>
            <Hinh ten={k.id} />
          </button>
        ))}
      </div>
      <div className="nhom-nut" role="group" aria-label="Màu mực">
        {MAU_BUT.map((m) => (
          <button key={m.id} type="button" className="vien-mau" style={{ '--vien': `var(--${m.id})` } as React.CSSProperties} aria-label={m.ten} title={m.ten} aria-pressed={m.id === mau} onClick={() => but.chonMau(m.id)} />
        ))}
      </div>
      <div className="nhom-nut">
        <button type="button" className="nut nut-icon" aria-label="Hoàn tác nét vừa vẽ" title="Hoàn tác (Ctrl+Z)" aria-keyshortcuts="Control+Z" disabled={!soNet} onClick={but.hoanTac}>
          <Hinh ten="hoanTac" />
        </button>
        <button type="button" className="nut nut-icon" aria-label="Xóa hết nét vẽ" title="Xóa hết" disabled={!soNet} onClick={but.xoaHet}>
          <Hinh ten="xoa" />
        </button>
      </div>
    </div>
  )
}
