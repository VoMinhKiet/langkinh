import type { AnySimDefinition } from '../models/types.ts'
import { useSimRunner } from '../viewmodels/useSimRunner.ts'
import { ContentView } from './ContentView.tsx'
import { ControlBar } from './ControlBar.tsx'
import { ParamPanel } from './ParamPanel.tsx'
import { Readouts } from './Readouts.tsx'
import { SimCanvas } from './SimCanvas.tsx'
import { TimeGraph } from './TimeGraph.tsx'
import { Tutor } from './Tutor.tsx'

/** Trang chạy một bài: canvas + điều khiển + tham số + số hiển thị + đồ thị + nội dung. Dùng `key={def.id}`. */
export function SimStage({ def, autoStart = true }: { def: AnySimDefinition; autoStart?: boolean }) {
  const runner = useSimRunner(def, autoStart)

  return (
    <div className="bai">
      <div className="bai-luoi">
        <div className="o-canvas">
          <figure className="hinh">
            <SimCanvas runner={runner} />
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
          <Readouts runner={runner} />
        </aside>
        {def.graphs && def.graphs.length > 0 && (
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
      <ContentView markdown={def.content} />
    </div>
  )
}
