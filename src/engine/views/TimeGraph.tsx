import { useCanvasRenderer } from '../viewmodels/useCanvasRenderer.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { drawGraph } from './drawGraph.ts'

export function TimeGraph({ runner, index }: { runner: SimRunner; index: number }) {
  const graph = runner.def.graphs![index]
  const canvasRef = useCanvasRenderer(runner, (ctx, view) => {
    drawGraph(ctx, view, graph, runner.histories[index])
  })
  return <canvas ref={canvasRef} className="canvas-dothi" role="img" aria-label={`Đồ thị: ${graph.title}`} />
}
