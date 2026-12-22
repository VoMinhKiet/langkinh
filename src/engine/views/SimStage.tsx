import type { AnySimDefinition } from '../models/types.ts'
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

/** Trang chạy một bài: canvas + điều khiển + tham số + số hiển thị + đồ thị + nội dung. Dùng `key={def.id}`. */
export function SimStage({ def, autoStart = true }: { def: AnySimDefinition; autoStart?: boolean }) {
  const runner = useSimRunner(def, autoStart)
  const haiHinh = useRunnerUi(runner).haiHinh && runner.hinhPhu() !== null
  const buoc = runner.buocDay()
  const hienSoLieu = !buoc || buoc.soLieu === true

  return (
    <div className="bai">
      <div className={haiHinh ? 'bai-luoi hai-hinh' : 'bai-luoi'}>
        <div className="o-canvas">
          <figure className="hinh">
            <ThanhBuoc runner={runner} />
            <LoiKe runner={runner} />
            <KhungHinh runner={runner} />
            <figcaption className="nhan-hinh">{def.title}</figcaption>
          </figure>
        </div>
        {def.mode === 'time' && (
          <div className="o-dieukhien">
            <ControlBar runner={runner} />
          </div>
        )}
        <aside className="o-bang">
          <Tutor def={def} runner={runner} />
          <ParamPanel runner={runner} />
          {hienSoLieu && <Readouts runner={runner} />}
        </aside>
        {hienSoLieu && def.graphs && def.graphs.length > 0 && (
          <div className="o-dothi">
            {def.graphs.map((g, i) => (
              <figure key={g.title} className="hinh">
                <TimeGraph runner={runner} index={i} />
                <figcaption className="nhan-hinh">{g.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <ContentView markdown={def.content} nhap={def.chuaDuyet} />
    </div>
  )
}
