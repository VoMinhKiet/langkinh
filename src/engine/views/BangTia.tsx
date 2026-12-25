import type { ReactNode } from 'react'
import { buocDeThu, coChinhSo } from '../models/tia.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import type { DieuKhienTia } from '../viewmodels/useTia.ts'
import { ContentView } from './ContentView.tsx'
import { ParamPanel } from './ParamPanel.tsx'
import { Readouts } from './Readouts.tsx'
import { TimeGraph } from './TimeGraph.tsx'
import { Tutor } from './Tutor.tsx'

/** Nội dung của tia đang mở, dùng chung cho bảng bên phải (máy tính) và phần dưới hình (điện thoại). `cuoiKiemTra`: phần app đặt thêm ở cuối tia Kiểm tra. */
export function BangTia({ runner, dk, cuoiKiemTra }: { runner: SimRunner; dk: DieuKhienTia; cuoiKiemTra?: ReactNode }) {
  const { def } = runner
  const soBuoc = useRunnerChon(runner, (ui) => ui.params.buoc)
  const { tia } = dk
  const khoi = dk.cac.find((t) => t.id === tia)!.khoi
  const buoc = runner.buocDay()
  const hienSoLieu = !buoc || buoc.soLieu === true
  const deThu = buocDeThu(def)
  const noiDung = <ContentView key={tia} markdown={def.content} chi={khoi} moSan={tia === 'thu' ? undefined : khoi} nhap={def.chuaDuyet && tia !== 'thu'} />

  if (tia === 'xem') {
    return (
      <>
        <Tutor def={def} runner={runner} />
        <ParamPanel runner={runner} />
        {noiDung}
      </>
    )
  }
  if (tia === 'thu') {
    return (
      <>
        {!coChinhSo(def, soBuoc) && deThu >= 0 && (
          <div className="moi-thu">
            <p>Bước này chỉ để xem. Muốn tự chỉnh số thì sang bước "{def.cacBuoc![deThu].ten}".</p>
            <button type="button" className="nut" onClick={() => runner.setBuoc(deThu)}>
              Sang bước {deThu + 1}
            </button>
          </div>
        )}
        <ParamPanel runner={runner} />
        {hienSoLieu && <Readouts runner={runner} />}
        {hienSoLieu &&
          def.graphs?.map((g, i) => (
            <figure key={g.title} className="hinh">
              <TimeGraph runner={runner} index={i} />
              <figcaption className="nhan-hinh">{g.title}</figcaption>
            </figure>
          ))}
        <Tutor def={def} runner={runner} />
        {noiDung}
      </>
    )
  }
  return (
    <>
      {noiDung}
      {tia === 'kiemTra' && cuoiKiemTra}
    </>
  )
}
