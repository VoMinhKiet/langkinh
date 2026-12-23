import { useMemo } from 'react'
import type { HinhPhu } from '../models/types.ts'
import { KhungTrung } from '../viewmodels/khungTrung.ts'
import { useCanvasDrag } from '../viewmodels/useCanvasDrag.ts'
import { useCanvasRenderer } from '../viewmodels/useCanvasRenderer.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

/** Khung vẽ của bài. Có `phu` thì vẽ hình thứ hai đó thay vì hình chính. */
export function SimCanvas({ runner, phu }: { runner: SimRunner; phu?: HinhPhu<unknown> }) {
  const { def } = runner
  const hinh = phu ?? def
  const trung = useMemo(() => new KhungTrung(runner, phu !== undefined), [runner, phu])
  const canvasRef = useCanvasRenderer(runner, (ctx, view) => {
    view.haiHinh = runner.ui.haiHinh && runner.hinhPhu() !== null
    hinh.draw(ctx, runner.state, runner.ui.params, view)
  }, () => (typeof hinh.nen === 'function' ? hinh.nen(runner.ui.params) : hinh.nen), {
    khoa: () => runner.khoaNhip,
    *cac() {
      for (const s of runner.cacNhipToi()) yield (ctx, view) => hinh.draw(ctx, s, runner.ui.params, view)
    },
  }, trung)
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
