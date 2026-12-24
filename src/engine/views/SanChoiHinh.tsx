import type { SanHinhBatKy } from '../models/sanChoi.ts'
import { useCanvasRenderer } from '../viewmodels/useCanvasRenderer.ts'
import { useSanCanvas } from '../viewmodels/useSanCanvas.ts'
import { useSanRunner } from '../viewmodels/useSanRunner.ts'
import { Icon } from './Icon.tsx'
import { LopGiang } from './LopGiang.tsx'
import { Mascot } from './Mascot.tsx'

/** Sân chơi trên hình: hộp đồ, khung vẽ, lời kể, vài mẫu để bắt đầu, hoàn tác và làm lại. */
export function SanChoiHinh({ san }: { san: SanHinhBatKy }) {
  const r = useSanRunner(san)
  const ref = useCanvasRenderer(
    r,
    (ctx, view) => {
      san.draw(ctx, r.s, view)
      const t = r.diemTro(view)
      if (!t) return
      // Vòng chỉ chỗ bàn phím đang đứng.
      ctx.strokeStyle = view.palette.accent
      ctx.lineWidth = 4 * view.palette.line
      ctx.setLineDash(r.dangKeo ? [] : [7, 5])
      ctx.beginPath()
      ctx.arc(t.x, t.y, 24, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
    },
    () => san.nen,
  )
  const doc = useSanCanvas(r, ref)
  const k = san.loiKe(r.s)
  return (
    <>
      <section className="ban-hinh san" aria-label={san.ten}>
        <div className="hop-do" role="toolbar" aria-label="Hộp đồ">
          {san.hopDo.map((m, i) => (
            <button key={m.ten} type="button" className="nut nut-do" aria-pressed={r.mon === i} onClick={() => r.cam(i)}>
              {typeof m.hinh === 'string' ? <Icon ten={m.hinh} /> : <span aria-hidden="true">{m.hinh.chu}</span>}
              {m.ten}
            </button>
          ))}
        </div>
        <div className="o-canvas">
          <figure className="hinh">
            <div className="khung-hinh">
              <div className="o-hinh">
                <canvas ref={ref} className="canvas-sim canvas-san" tabIndex={0} role="application" aria-label={`${san.ten}. Mũi tên để đi giữa các chỗ, Enter để bấm.`} />
              </div>
              <LopGiang />
            </div>
            <p className="loi-ke" role="status">
              <strong className="loi-ke-nhan">{k.nhan}</strong>
              <span>{k.chu}</span>
            </p>
          </figure>
        </div>
        <div className="thanh-dieu-khien">
          {san.chay && (
            <button type="button" className="nut nut-chay" onClick={() => r.chay()}>
              <Icon ten="chay" /> {san.chay.ten}
            </button>
          )}
          <button type="button" className="nut" disabled={!r.coTheLui()} onClick={() => r.lui()}>
            <Icon ten="hoanTac" /> Hoàn tác
          </button>
          <button type="button" className="nut" onClick={() => r.moMau()}>
            <Icon ten="datLai" /> Làm lại
          </button>
        </div>
        <p className="chi-doc" role="status">{doc}</p>
      </section>
      <aside className="ban-bang" aria-label="Gợi ý sáng tạo">
        <div className="tutor">
          <span className="tutor-nv"><Mascot mood="vui" size={64} /></span>
          <p className="tutor-noi">{san.loiMoi}</p>
        </div>
        <MauBatDau cac={san.mau} dang={r.mau} chon={(i) => r.moMau(i)} />
      </aside>
    </>
  )
}

export function MauBatDau({ cac, dang, chon }: { cac: readonly string[]; dang: number; chon(i: number): void }) {
  return (
    <div className="mau-bat-dau" role="group" aria-label="Bắt đầu từ mẫu">
      <h2>Bắt đầu từ</h2>
      {cac.map((m, i) => (
        <button key={m} type="button" className="nut" aria-pressed={i === dang} onClick={() => chon(i)}>
          {m}
        </button>
      ))}
    </div>
  )
}
