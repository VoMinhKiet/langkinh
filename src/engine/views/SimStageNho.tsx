import { useState } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import type { KhoiKey } from '../models/content.ts'
import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import { useSimRunner } from '../viewmodels/useSimRunner.ts'
import { ContentView } from './ContentView.tsx'
import { ControlBar } from './ControlBar.tsx'
import { LoiKe } from './LoiKe.tsx'
import { KhungHinh } from './NutGocNhin.tsx'
import { ParamPanel } from './ParamPanel.tsx'
import { Readouts } from './Readouts.tsx'
import { ThanhBuoc } from './ThanhBuoc.tsx'
import { TimeGraph } from './TimeGraph.tsx'
import { Tutor } from './Tutor.tsx'

type The = 'thu' | 'ly-thuyet' | 'cau-hoi'

const CAC_THE: { id: The; ten: string; khoi: readonly KhoiKey[] }[] = [
  { id: 'thu', ten: 'Thử', khoi: ['huong-dan'] },
  { id: 'ly-thuyet', ten: 'Lý thuyết', khoi: ['ghi-nho', 'ly-thuyet'] },
  { id: 'cau-hoi', ten: 'Câu hỏi', khoi: ['cau-hoi', 'tu-kiem-tra'] },
]

/**
 * Trang bài trên điện thoại: hình ghim ở trên nên chỉnh số hay đọc lý thuyết vẫn thấy hình, bên dưới là ba thẻ,
 * nút chạy và "Bước sau" nằm ở đáy trong tầm ngón cái. Xoay ngang thì hình bên trái, phần còn lại bên phải (xem didong.css).
 * Mở hai hình cùng lúc thì không đủ chỗ để ghim: hai hình xếp chồng và cuộn theo trang.
 */
export function SimStageNho({ def, autoStart = true }: { def: AnySimDefinition; autoStart?: boolean }) {
  const runner = useSimRunner(def, autoStart)
  const { haiHinh, params } = useRunnerUi(runner)
  const [the, setThe] = useState<The>('thu')
  const mo = haiHinh && runner.hinhPhu() !== null
  const cacBuoc = def.cacBuoc
  const buoc = runner.buocDay()
  const hienSoLieu = !buoc || buoc.soLieu === true
  const chon = CAC_THE.find((t) => t.id === the)!

  return (
    <div className={mo ? 'bai bai-nho hai-hinh' : 'bai bai-nho'}>
      <div className="ghim">
        <ThanhBuoc runner={runner} gon />
        <div className="o-canvas">
          <figure className="hinh">
            <KhungHinh runner={runner} />
          </figure>
        </div>
        <LoiKe runner={runner} />
        <div className="cac-the" role="group" aria-label="Phần đang xem">
          {CAC_THE.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === the}
              onClick={() => {
                setThe(t.id)
                window.scrollTo(0, 0) // thẻ mới luôn bắt đầu từ đầu, ngay dưới hình
              }}
            >
              {t.ten}
            </button>
          ))}
        </div>
      </div>

      <div className="phan-the">
        {the === 'thu' && (
          <>
            <ParamPanel runner={runner} />
            <Tutor def={def} runner={runner} />
            {hienSoLieu && <Readouts runner={runner} />}
            {hienSoLieu &&
              def.graphs?.map((g, i) => (
                <figure key={g.title} className="hinh">
                  <TimeGraph runner={runner} index={i} />
                </figure>
              ))}
          </>
        )}
        <ContentView key={the} markdown={def.content} chi={chon.khoi} moSan={the === 'cau-hoi' ? 'cau-hoi' : undefined} nhap={def.chuaDuyet && the !== 'thu'} />
      </div>

      {(def.mode === 'time' || cacBuoc) && (
        <div className="thanh-day">
          {def.mode === 'time' && <ControlBar runner={runner} gon />}
          {cacBuoc && def.mode !== 'time' && (
            <button type="button" className="nut" disabled={params.buoc === 0} onClick={() => runner.setBuoc(params.buoc - 1)}>
              ‹ Bước trước
            </button>
          )}
          {cacBuoc && (
            <button type="button" className="nut nut-buoc-sau" disabled={params.buoc === cacBuoc.length - 1} onClick={() => runner.setBuoc(params.buoc + 1)}>
              Bước sau ›
            </button>
          )}
        </div>
      )}
    </div>
  )
}
