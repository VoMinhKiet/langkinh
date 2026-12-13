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
          <SimCanvas runner={runner} />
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
              <TimeGraph key={g.title} runner={runner} index={i} />
            ))}
          </div>
        )}
      </div>
      <ContentView markdown={def.content} />
    </div>
  )
}
