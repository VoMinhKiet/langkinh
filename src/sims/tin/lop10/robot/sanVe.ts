// Hình của "Sa bàn tự vẽ", dùng lại sa bàn và robot của bài.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import { nenPhang } from '../../../../engine/views/veTin.ts'
import { khungBan } from './model.ts'
import { luat, type SaBanTuVe } from './san.ts'
import { veHopCan, veQuet, veRobotXe, veSaBan, veVet } from './view.ts'

export const san = taoSan<SaBanTuVe>({
  ...luat,
  draw(ctx, s, view) {
    nenPhang(ctx, view)
    const c = view.palette
    const b = khungBan(view.width, view.height)
    veSaBan(ctx, b, s, c)
    veVet(ctx, b, s.vet, c)
    if (s.chay) veQuet(ctx, b, s.xe, s.xe.kc < 9, c)
    const sau = s.hop.filter((o) => o.y + o.h / 2 > s.xe.y)
    s.hop.forEach((o, i) => { if (!sau.includes(o)) veHopCan(ctx, b, o, i, c) })
    veRobotXe(ctx, b, s.xe, s.t * s.xe.vT, s.t * s.xe.vP, true, c)
    s.hop.forEach((o, i) => { if (sau.includes(o)) veHopCan(ctx, b, o, i, c) })
  },
})
