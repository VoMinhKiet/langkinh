import { Mascot } from '../../../engine/views/Mascot.tsx'
import { MAU_TIA, TU_DO } from '../../models/dienMao.ts'
import { useDienMao } from '../../viewmodels/useDienMao.ts'

/** Phần "Diện mạo" của Cài đặt: Lăng đứng trước gương thử đồ, và bảy viên màu tách ra từ lăng kính. */
export function DienMao() {
  const { mauTia, setMauTia, mac, bamMon } = useDienMao()
  return (
    <>
      <div className="tu-do">
        <span className="tu-do-guong">
          <Mascot size={92} />
        </span>
        <div className="tu-do-mon" role="group" aria-label="Tủ đồ của Lăng">
          <strong>Tủ đồ của Lăng</strong>
          {TU_DO.map((m) => (
            <button key={m.id} type="button" className="nut nut-nho" aria-pressed={mac.includes(m.id)} onClick={() => bamMon(m.id)}>
              {m.ten}
            </button>
          ))}
        </div>
      </div>
      <div className="mau-tia" role="group" aria-labelledby="nhan-mau-tia">
        <span id="nhan-mau-tia">
          Màu của tia sáng
          <small className="ghi-chu-cai-dat">{MAU_TIA.find((m) => m.id === mauTia)!.ten}</small>
        </span>
        <div className="mau-tia-hang">
          {MAU_TIA.map((m) => (
            <button key={m.id} type="button" className={m.id === 'goc' ? 'vien-mau vien-goc' : 'vien-mau'} data-mau={m.id} aria-label={m.ten} title={m.ten} aria-pressed={m.id === mauTia} onClick={() => setMauTia(m.id)} />
          ))}
        </div>
      </div>
    </>
  )
}
