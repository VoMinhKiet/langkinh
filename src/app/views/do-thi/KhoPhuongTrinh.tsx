import { Fragment, memo, useEffect, useRef } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { DoThiKhoi, DoThiPhang, PhuongTrinh } from '../../models/do-thi/kieu.ts'
import { PT_KHOI } from '../../models/do-thi/khongGian.ts'
import { chiaO } from '../../models/do-thi/luoiO.ts'
import { PT_PHANG } from '../../models/do-thi/phang.ts'
import type { Che } from '../../viewmodels/do-thi/DoThi.ts'
import { docMauVe } from './mauVe.ts'
import { veNho2d } from './ve2d.ts'
import { ve3d } from './ve3d.ts'

const [RONG, CAO] = [100, 69]
const macDinh = <K,>(pt: PhuongTrinh<K>): K => pt.tinh(Object.fromEntries(pt.ts.map((t) => [t.k, t.mac])))
const laKhoi = (t: DoThiPhang | DoThiKhoi): t is DoThiKhoi => 'mat' in t || 'duong' in t

/** Hình nhỏ của một phương trình với tham số mặc định. */
function HinhNho({ pt }: { pt: PhuongTrinh<DoThiPhang> | PhuongTrinh<DoThiKhoi> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const M = docMauVe(cv)
    const t: DoThiPhang | DoThiKhoi = macDinh<DoThiPhang | DoThiKhoi>(pt)
    ctx.setTransform(2, 0, 0, 2, 0, 0)
    if (laKhoi(t)) ve3d(ctx, { xoay: 0.5, ngang: 0.36, R: 4.2 }, M, { rong: RONG, cao: CAO, nho: true, ds: [{ t, o: chiaO(t, 5, 2), q: 0 }] })
    else veNho2d(ctx, { rong: RONG, cao: CAO, tx: pt.id === 'pchinhtac' ? 3 : 0, ty: 0, don: 6.2 }, t, M.duong[0], M)
  }, [pt])
  return <canvas ref={canvas} width={RONG * 2} height={CAO * 2} />
}

/** Kho phương trình để chọn, xếp theo nhóm; ô đầu là tự gõ. */
export const KhoPhuongTrinh = memo(function KhoPhuongTrinh({ che, dang, chon }: { che: Che; dang: string; chon: (id: string) => void }) {
  const ds: readonly (PhuongTrinh<DoThiPhang> | PhuongTrinh<DoThiKhoi>)[] = che === '2' ? PT_PHANG : PT_KHOI
  return (
    <div className="dt-kho" role="group" aria-label="Chọn phương trình">
      <button type="button" className="dt-mau tu-go" aria-pressed={dang === 'go'} onClick={() => chon('go')}>
        <Icon ten="tuGo" /> Tự gõ
      </button>
      {ds.map((pt, i) => (
        <Fragment key={pt.id}>
          {pt.nhom !== ds[i - 1]?.nhom && <h2>{pt.nhom}</h2>}
          <button type="button" className="dt-mau" aria-pressed={dang === pt.id} onClick={() => chon(pt.id)}>
            <HinhNho pt={pt} />
            <span>{pt.ten}</span>
          </button>
        </Fragment>
      ))}
    </div>
  )
})
