import type { HinhPhu } from '../models/types.ts'
import { useCanvasDrag } from '../viewmodels/useCanvasDrag.ts'
import { useCanvasRenderer } from '../viewmodels/useCanvasRenderer.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

/** Khung vẽ của bài. Có `phu` thì vẽ hình thứ hai đó thay vì hình chính. */
export function SimCanvas({ runner, phu }: { runner: SimRunner; phu?: HinhPhu<unknown> }) {
  const { def } = runner
  const hinh = phu ?? def
  const canvasRef = useCanvasRenderer(runner, (ctx, view) => {
    view.haiHinh = runner.ui.haiHinh && runner.hinhPhu() !== null
    hinh.draw(ctx, runner.state, runner.ui.params, view)
  })
  useCanvasDrag(runner, canvasRef, hinh.keo)
  return (
    <canvas
      ref={canvasRef}
      className="canvas-sim"
      role="img"
      aria-label={`Mô phỏng: ${def.title}${phu ? `, ${phu.ten.toLowerCase()}` : ''}`}
    />
  )
}
