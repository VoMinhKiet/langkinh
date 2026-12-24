import { useId, useMemo, useState, type KeyboardEvent } from 'react'
import type { SanChu } from '../models/sanChoi.ts'
import type { AnySimDefinition } from '../models/types.ts'
import { useSimRunner } from '../viewmodels/useSimRunner.ts'
import { ControlBar } from './ControlBar.tsx'
import { Icon } from './Icon.tsx'
import { LoiKe } from './LoiKe.tsx'
import { Mascot } from './Mascot.tsx'
import { MauBatDau } from './SanChoiHinh.tsx'
import { SimCanvas } from './SimCanvas.tsx'

/** Sân chơi bằng chữ: bên trái là hình dựng từ chữ đã chạy, bên phải là khung soạn. Bấm "Chạy" (hoặc Ctrl+Enter) thì hình dựng lại từ đầu. */
export function SanChoiChu({ san }: { san: SanChu }) {
  const [mau, setMau] = useState(0)
  const [chu, setChu] = useState(san.mau[0].chu)
  const [daChay, setDaChay] = useState({ chu: san.mau[0].chu, lan: 0 })
  const id = useId()
  const def = useMemo(() => san.dung(daChay.chu), [san, daChay.chu])
  const chay = (c = chu) => setDaChay((d) => ({ chu: c, lan: d.lan + 1 }))
  const moMau = (i: number) => {
    setMau(i)
    setChu(san.mau[i].chu)
    chay(san.mau[i].chu)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      chay()
    }
  }
  return (
    <>
      <HinhTuChu key={daChay.lan} def={def} ten={san.ten} chuaChay={chu !== daChay.chu} />
      <aside className="ban-bang bang-soan" aria-label="Khung soạn">
        <div className="tutor">
          <span className="tutor-nv"><Mascot mood="vui" size={48} /></span>
          <p className="tutor-noi">{san.loiMoi}</p>
        </div>
        <label htmlFor={id}>{san.ngonNgu}</label>
        <textarea id={id} value={chu} onChange={(e) => setChu(e.target.value)} onKeyDown={onKeyDown} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off" />
        <div className="hang-nut">
          <button type="button" className="nut nut-chay" onClick={() => chay()}>
            <Icon ten="chay" /> Chạy thử
          </button>
          <button type="button" className="nut" onClick={() => moMau(mau)}>
            <Icon ten="datLai" /> Làm lại
          </button>
        </div>
        <MauBatDau cac={san.mau.map((m) => m.ten)} dang={mau} chon={moMau} />
      </aside>
    </>
  )
}

function HinhTuChu({ def, ten, chuaChay }: { def: AnySimDefinition; ten: string; chuaChay: boolean }) {
  const runner = useSimRunner(def, true)
  return (
    <section className="ban-hinh san" aria-label={ten}>
      <div className="o-canvas">
        <figure className="hinh">
          <div className="khung-hinh">
            <div className="o-hinh">
              {chuaChay && <span className="ten-hinh">Bản vừa chạy, chữ bên cạnh đã đổi</span>}
              <SimCanvas runner={runner} />
            </div>
          </div>
          <LoiKe runner={runner} />
        </figure>
      </div>
      {def.mode === 'time' && <ControlBar runner={runner} />}
    </section>
  )
}
