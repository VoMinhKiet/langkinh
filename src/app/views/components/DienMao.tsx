import type { CSSProperties } from 'react'
import { DoTrenKe } from '../../../engine/views/DoLang.tsx'
import { Icon } from '../../../engine/views/Icon.tsx'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { KE_TU, MAU_TIA } from '../../models/dienMao.ts'
import { useDienMao } from '../../viewmodels/useDienMao.ts'
import { pha } from './phaMau.ts'

const NGOI_SAO = 'M67 -1l4 8 9 1-6.5 6 1.5 9-8-4-8 4 1.5-9-6.5-6 9-1z'

/** Khung gương đứng bằng gỗ, Lăng đứng phía trước. */
function KhungGuong() {
  return (
    <svg className="khung-guong" viewBox="-1 -3 136 185" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mat-guong" x2="1" y2="1">
          <stop offset="0" stopColor="var(--sang)" />
          <stop offset="1" stopColor="var(--sky)" />
        </linearGradient>
      </defs>
      <ellipse cx="67" cy="174" rx="60" ry="7" fill="var(--go-toi)" opacity="0.35" />
      <path d="M26 160L14 176M108 160L120 176" stroke="var(--border)" strokeWidth="9" strokeLinecap="round" />
      <path d="M26 160L14 176M108 160L120 176" stroke="var(--go)" strokeWidth="4" strokeLinecap="round" />
      <path d="M4 66A63 63 0 0 1 130 66V150Q130 166 114 166H20Q4 166 4 150Z" fill="var(--go)" stroke="var(--border)" strokeWidth="3.5" />
      <path d="M14 67A53 53 0 0 1 120 67V148Q120 156 112 156H22Q14 156 14 148Z" fill="url(#mat-guong)" stroke="var(--border)" strokeWidth="2.5" />
      <path d="M28 62L62 26M26 84L84 24" stroke="var(--sang)" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      <path d={NGOI_SAO} fill="var(--c-yellow)" stroke="var(--border)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/** Bảy màu, không kể lăng kính đứng giữa để trả về màu gốc. */
const BAY_MAU = MAU_TIA.filter((m) => m.id !== 'goc')

/** Phần "Diện mạo" của Cài đặt: Lăng soi gương cạnh tủ đồ, và ánh sáng qua lăng kính tỏa xuống bảy viên màu. */
export function DienMao() {
  const { mauTia, setMauTia, mac, bamMon } = useDienMao()
  return (
    <>
      <div className="thu-do">
        <div className="guong-lang">
          <KhungGuong />
          <Mascot size={106} />
        </div>
        <div className="tu-quan-ao" role="group" aria-label="Tủ đồ của Lăng">
          {KE_TU.map((ke) => (
            <div key={ke[0].cho} className="ke-do">
              {ke.map((m) => (
                <button key={m.id} type="button" className="mon-do" aria-pressed={mac.includes(m.id)} onClick={() => bamMon(m.id)}>
                  <DoTrenKe mon={m.id} />
                  {m.ten}
                  <Icon ten="dung" className="dau-chon" />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <h3 id="nhan-mau-tia" className="muc-dien-mao">
        Màu của tia sáng <small>{MAU_TIA.find((m) => m.id === mauTia)!.ten}</small>
      </h3>
      <div className={mauTia === 'goc' ? 'quat-tia du-mau' : 'quat-tia'} role="group" aria-labelledby="nhan-mau-tia">
        <svg className="tia-sang" viewBox="0 0 700 106" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 10L336 27V39L0 27Z" fill="var(--c-yellow)" opacity="0.55" />
          <path d="M0 14L336 30V36L0 23Z" fill={pha('var(--c-yellow)', 30, 'var(--sang)')} />
          {BAY_MAU.map((m, i) => (
            <path key={m.id} className={m.id === mauTia ? 'vach-sang dang-chon' : 'vach-sang'} data-mau={m.id} d={`M${330 + i * 6} 48L${i * 100 + 26} 90H${i * 100 + 74}L${336 + i * 6} 48Z`} />
          ))}
        </svg>
        <button type="button" className="khoi-goc" aria-label={MAU_TIA[0].ten} title={MAU_TIA[0].ten} aria-pressed={mauTia === 'goc'} onClick={() => setMauTia('goc')}>
          <svg viewBox="0 0 64 60" aria-hidden="true" focusable="false">
            <path className="khoi-than" d="M32 5L57 52H7Z" />
            <path d="M32 9L37 50H11Z" fill="var(--sang)" opacity="0.6" />
            <path d="M41 28L50 46" stroke="var(--sang)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </svg>
          <Icon ten="dung" className="dau-chon" />
        </button>
        {BAY_MAU.map((m, i) => (
          <button key={m.id} type="button" className="hat-mau" data-mau={m.id} style={{ '--i': i } as CSSProperties} aria-label={m.ten} title={m.ten} aria-pressed={m.id === mauTia} onClick={() => setMauTia(m.id)}>
            <Icon ten="dung" className="dau-chon" />
          </button>
        ))}
      </div>
    </>
  )
}
