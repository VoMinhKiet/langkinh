import { useEffect, useRef } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { loiMoSo, type Cap, type TrangSo } from '../../models/phan-ung/khamPha.ts'
import { HinhLo } from './HinhLo.tsx'
import { PhuongTrinh } from './PhuongTrinh.tsx'

/** Sổ khám phá: những phản ứng đã tự trộn ra, xếp theo loại. Bấm một dòng thì đặt lại cặp đó lên bàn. */
export function SoKhamPha({ so, dong, dat }: { so: TrangSo[]; dong: () => void; dat: (c: Cap) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => ref.current?.showModal(), [])
  const n = so.reduce((s, t) => s + t.ds.length, 0)
  return (
    <dialog ref={ref} className="so-kham-pha" aria-label="Sổ khám phá" onClose={dong} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="so-trang">
        <header>
          <Mascot size={56} mood={n ? 'vui' : 'nghi'} />
          <div><h2>Sổ khám phá</h2><p>{loiMoSo(n)}</p></div>
          <button type="button" className="so-dong" aria-label="Đóng sổ" onClick={() => ref.current?.close()}><Icon ten="dong" /></button>
        </header>
        {so.map((t) => (
          <section key={t.ten}>
            <h3>{t.ten} <span>{t.ds.length}</span></h3>
            <ul>
              {t.ds.map((m) => (
                <li key={m.khoa}>
                  <button type="button" onClick={() => { ref.current?.close(); dat(m.cap) }}>
                    <span className="so-hinh">{m.pu.phai.slice(0, 2).map((x) => <HinhLo key={x.chat.id} chat={x.chat} the={x.the} />)}</span>
                    <PhuongTrinh p={m.pu} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </dialog>
  )
}
