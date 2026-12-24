import { useRef, useState, type CSSProperties } from 'react'
import { Mascot, type Mood } from '../../../engine/views/Mascot.tsx'
import { MAU_TIA } from '../../models/dienMao.ts'
import type { PhanUngLang } from '../../models/lang.ts'
import { useLang } from '../../viewmodels/useLang.ts'
import { DoTheoDip, RoiTheoDip } from './DoTheoDip.tsx'

const MAT: Record<PhanUngLang, Mood> = { cuoi: 'cuoi', giat: 'giat', cauVong: 'cuoi', chong: 'chong' }
const SAO_BUNG = [
  { x: -3.4, y: -2.2 },
  { x: 3.2, y: -2.6 },
  { x: -3.6, y: 1.2 },
  { x: 3.5, y: 0.9 },
  { x: 0, y: -3.6 },
]
const BAY_MAU = MAU_TIA.filter((m) => m.id !== 'goc')

/** Khung lời chào và chỗ Lăng đứng trong đó (px), để vẽ cầu vồng đi ra đúng từ người Lăng. */
interface Khung {
  rong: number
  cao: number
  x: number
  y: number
  nua: number
}

/** Tia trắng chiếu vào Lăng, ra bên kia thành bảy màu, nằm dưới chữ của lời chào. */
function CauVong({ k }: { k: Khung }) {
  const y = (i: number) => k.cao * (-0.12 + (i / 7) * 1.24)
  return (
    <svg className="cau-vong" viewBox={`0 0 ${k.rong} ${k.cao}`} aria-hidden="true" focusable="false">
      <path className="chum-trang" d={`M0 ${k.y + k.cao * 0.2}L${k.x - k.nua} ${k.y - 5}V${k.y + 7}L0 ${k.y + k.cao * 0.2 + 26}Z`} />
      <g className="chum-mau">
        {BAY_MAU.map((m, i) => (
          <path key={m.id} data-mau={m.id} d={`M${k.x + k.nua} ${k.y - 7 + i * 2}L${k.rong} ${y(i)}V${y(i + 1) + 1}L${k.x + k.nua} ${k.y - 5 + i * 2}Z`} />
        ))}
      </g>
    </svg>
  )
}

/** Lăng ở lời chào: chạm vào thì cười, giật mình, tách ra cầu vồng; ngày lễ thì thay đồ. Đặt trực tiếp trong .hero. */
export function LangCham() {
  const { dip, macDoDip, ve, lan, loi, cham } = useLang()
  const nut = useRef<HTMLButtonElement>(null)
  const [khung, setKhung] = useState<Khung | null>(null)

  const bam = () => {
    const l = nut.current?.getBoundingClientRect()
    const hero = nut.current?.closest('.hero')
    if (l && hero) {
      // Hình đặt trong .hero phủ phần bên trong viền, nên đo cũng không tính viền.
      const h = hero.getBoundingClientRect()
      setKhung({ rong: hero.clientWidth, cao: hero.clientHeight, x: l.left - h.left - hero.clientLeft + l.width / 2, y: l.top - h.top - hero.clientTop + l.height * 0.55, nua: l.width * 0.2 })
    }
    cham()
  }

  return (
    <>
      {dip && <RoiTheoDip dip={dip} />}
      {ve === 'cauVong' && khung && <CauVong key={lan} k={khung} />}
      <span className="mascot-troi">
        <button ref={nut} type="button" className="lang-cham" aria-label="Chạm vào Lăng" onClick={bam}>
          {/* key đổi theo lần chạm để diễn lại từ đầu, kể cả khi đang diễn dở. */}
          <span key={lan} className="lang-dien" data-lam={ve ?? undefined}>
            {ve === 'giat' && (
              <svg className="vach-giat" viewBox="0 0 100 40" aria-hidden="true" focusable="false">
                <path d="M50 4V22M22 10L31 26M78 10L69 26" />
              </svg>
            )}
            {ve === 'cuoi' &&
              SAO_BUNG.map((s, i) => (
                <svg key={i} className="sao-bung" viewBox="0 0 24 24" style={{ '--x': `${s.x}rem`, '--y': `${s.y}rem`, '--d': `${i * 0.09}s` } as CSSProperties} aria-hidden="true" focusable="false">
                  <path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6-2.6 7.9-2.6-7.9L1.5 12l7.9-2.6z" />
                </svg>
              ))}
            <Mascot size={72} mood={ve ? MAT[ve] : 'vui'}>
              {dip && <DoTheoDip dip={dip} mac={macDoDip} />}
            </Mascot>
          </span>
        </button>
        <span className="loi-lang" data-hien={ve ? '' : undefined} role="status">
          {loi}
        </span>
      </span>
    </>
  )
}
