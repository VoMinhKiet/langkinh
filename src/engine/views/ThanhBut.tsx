import { KIEU_NET, MAU_BUT, type KieuNet } from '../models/giang.ts'
import type { TenIcon } from '../models/icon.ts'
import type { ButVe } from '../viewmodels/ButVe.ts'
import { useButUi } from '../viewmodels/useLopGiang.ts'
import { Icon } from './Icon.tsx'

const HINH: Record<KieuNet, TenIcon> = { tuDo: 'butVe', muiTen: 'muiTen', khoanh: 'khoanh' }

/** Nút lấy và cất bút vẽ, đặt trên thanh đầu trang bài. */
export function NutBut({ but }: { but: ButVe }) {
  const { mo, coHinh } = useButUi(but)
  return (
    <button type="button" className="nut nut-but" aria-pressed={mo} disabled={!coHinh} aria-keyshortcuts="B" title={mo ? 'Cất bút và xóa nét vẽ (phím B)' : 'Vẽ lên hình để giảng (phím B)'} onClick={() => but.moCat()}>
      <Icon ten="butVe" />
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
            <Icon ten={HINH[k.id]} />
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
          <Icon ten="hoanTac" />
        </button>
        <button type="button" className="nut nut-icon" aria-label="Xóa hết nét vẽ" title="Xóa hết" disabled={!soNet} onClick={but.xoaHet}>
          <Icon ten="thungRac" />
        </button>
      </div>
    </div>
  )
}
