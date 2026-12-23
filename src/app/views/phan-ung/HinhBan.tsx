import { useCanvasRenderer } from '../../../engine/viewmodels/useCanvasRenderer.ts'
import type { BanRunner } from '../../viewmodels/phan-ung/BanRunner.ts'
import { veBan } from './veBan.ts'

/** Canvas của bàn thí nghiệm. */
export function HinhBan({ runner, dun, moTa }: { runner: BanRunner; dun: boolean; moTa: string }) {
  const ref = useCanvasRenderer(runner, (ctx, v) => veBan(ctx, v, { canh: runner.canh, pha: runner.pha, i: runner.i, them: runner.them, p: runner.p, t: runner.t, dun }))
  return <canvas ref={ref} className="canvas-sim hinh-ban" role="img" aria-label={moTa} />
}
