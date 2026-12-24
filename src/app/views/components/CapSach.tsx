import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { useBoBai } from '../../viewmodels/useBoBai.ts'
import { useKeoXep } from '../../viewmodels/useKeoXep.ts'
import { useSettingsMenu } from '../../viewmodels/useSettingsMenu.ts'
import { HinhBai } from './HinhBai.tsx'

const GAY_SACH = [
  { d: 'M20 14H40V44H20Z', vach: 'M25 20H35', mau: 'green' },
  { d: 'M37 9H55V44H37Z', vach: 'M42 15H50', mau: 'yellow' },
  { d: 'M52 15L70 12L74 44H55Z', vach: 'M58 20L66 19', mau: 'red' },
]

/** Cặp sách có tới ba quyển sách ló ra, theo số bài trong bộ. */
function HinhCap({ so }: { so: number }) {
  return (
    <svg viewBox="0 0 92 98" aria-hidden="true" focusable="false">
      <g stroke="var(--border)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M33 20Q33 6 46 6Q59 6 59 20" fill="none" strokeWidth="9" />
        <path d="M33 20Q33 6 46 6Q59 6 59 20" fill="none" stroke="var(--c-yellow)" />
        {GAY_SACH.slice(0, so).map((s) => (
          <g key={s.mau}>
            <path d={s.d} fill={`var(--c-${s.mau})`} />
            <path d={s.vach} strokeWidth="2.5" />
          </g>
        ))}
        <path d="M10 40Q3 56 8 84M82 40Q89 56 84 84" fill="none" />
        <path d="M13 42Q13 30 25 30H67Q79 30 79 42V84Q79 94 69 94H23Q13 94 13 84Z" fill="var(--c-blue)" />
        <path d="M13 42Q13 30 25 30H67Q79 30 79 42V50Q79 58 71 58H21Q13 58 13 50Z" fill="var(--cap-sang)" />
        <rect x="24" y="66" width="44" height="20" rx="5" fill="var(--cap-sang)" />
        <rect x="40" y="52" width="12" height="14" rx="3" fill="var(--c-yellow)" />
      </g>
      <path d="M46 69L54 82H38Z" fill="var(--surface)" stroke="var(--border)" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  )
}

/** Bộ bài của tôi: cặp sách ở góc trái dưới trang chủ, bấm thì mở danh sách để xếp thứ tự và bắt đầu dạy. Chưa ghim bài nào thì không hiện. */
export function CapSach() {
  const { cac, ghim, xep, boHet } = useBoBai()
  const { open, toggle, wrapRef, triggerRef, onBlur } = useSettingsMenu()
  const { nam, doi, thu, dangKeo } = useKeoXep(cac.length, xep)
  if (cac.length === 0) return null

  return (
    <div ref={wrapRef} className="cap-sach" onBlur={onBlur}>
      {open && (
        <div id="cap-bang" className="cap-bang" role="dialog" aria-label="Bộ bài của tôi">
          <div className="cap-dau">
            <h2>Bộ bài của tôi</h2>
            <button type="button" className="cap-bo-het" onClick={boHet}>
              Bỏ hết
            </button>
          </div>
          <ol className={dangKeo === null ? undefined : 'dang-xep'}>
            {cac.map((m, i) => (
              <li
                key={m.id}
                className={dangKeo === i ? 'dang-keo' : undefined}
                style={{ '--mau-mon': `var(--mon-${m.mon})`, transform: doi(i) ? `translateY(${doi(i)}px)` : undefined } as CSSProperties}
              >
                <button type="button" className="nut-tron tay-nam" aria-label={`Kéo hoặc dùng phím mũi tên lên, xuống để đổi thứ tự: ${m.title}`} title="Kéo để đổi thứ tự" {...nam(i)}>
                  <Icon ten="keoXep" />
                </button>
                <span className="cap-thu">{thu(i)}</span>
                <Link to={`/bai/${m.id}`} draggable={false}>
                  <HinhBai meta={m} />
                  <strong>{m.title}</strong>
                </Link>
                <button type="button" className="nut-tron" aria-label={`Bỏ khỏi bộ bài: ${m.title}`} title="Bỏ khỏi bộ bài" onClick={() => ghim(m.id)}>
                  <Icon ten="dong" />
                </button>
              </li>
            ))}
          </ol>
          <Link to={`/bai/${cac[0].id}`} className="cap-bat-dau">
            <Icon ten="chay" /> Bắt đầu dạy
          </Link>
        </div>
      )}
      <button ref={triggerRef} type="button" className="cap-nut" aria-label={`Bộ bài của tôi, ${cac.length} bài`} aria-haspopup="dialog" aria-expanded={open} aria-controls="cap-bang" onClick={toggle}>
        <HinhCap so={cac.length} />
        <span className="cap-thu" aria-hidden="true">
          {cac.length}
        </span>
      </button>
    </div>
  )
}
