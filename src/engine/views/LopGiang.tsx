import { useLopGiang, type CachVe } from '../viewmodels/useLopGiang.ts'
import { veCacNet, veLaser } from './veNet.ts'

const VE: CachVe = {
  net: (ctx, cac, w, h, muc, don) => veCacNet(ctx, cac, w, h, muc, don * 0.28),
  laser: (ctx, vet, muc, don) => veLaser(ctx, vet, muc['c-red'], muc.vien, don * 0.36),
}

/** Lớp phủ trên hình: nét bút vẽ, chấm laser hoặc đèn pin. Đặt trong `.khung-hinh`. */
export function LopGiang({ batDauVe }: { batDauVe?: () => void }) {
  const { lopRef, canvasRef, denRef, che } = useLopGiang(VE, batDauVe)
  return (
    <div ref={lopRef} className="lop-giang" data-che={che ?? undefined} aria-hidden="true">
      {che === 'denpin' && <div ref={denRef} className="den-pin" />}
      {(che === 'but' || che === 'laser') && <canvas key={che} ref={canvasRef} />}
    </div>
  )
}
