import { useCanvasRenderer } from '../viewmodels/useCanvasRenderer.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

export function SimCanvas({ runner }: { runner: SimRunner }) {
  const canvasRef = useCanvasRenderer(runner, (ctx, view) => {
    runner.def.draw(ctx, runner.state, runner.ui.params, view)
  })
  return (
    <canvas
      ref={canvasRef}
      className="canvas-sim"
      role="img"
      aria-label={`Mô phỏng: ${runner.def.title}`}
    />
  )
}
