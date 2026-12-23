import { dongDang } from '../../../../engine/models/python/baiPython.ts'
import { vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { chieu, mauSang } from '../../../../engine/views/khoi3d.ts'
import type { NetMat } from '../../../../engine/views/nhanVat.ts'
import { choHangKhoi, RONG_O, veHangKhoi, veTheSo } from '../../../../engine/views/veDayKhoi.ts'
import { chuaNut, coChu, khungPhu, nenPhang, veChuongTrinh, veDayBien } from '../../../../engine/views/veTin.ts'
import { canhDang, canhTruoc, conTro, danhSachA, theBien, theSo, type TrangThai } from './model.ts'

/** Hình chính: các bạn khối 3D đứng trên bệ đánh số, mũi tên i, j chỉ ô, dưới cùng là danh sách A và các biến trong máy. */
export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const n = s.cao.length
  const co = coChu(view, 24)
  const [tren, day] = [chuaNut(view), h - co * 2.6]
  const cu = canhTruoc(s)
  const cd = canhDang(s)
  const u = vaoBuoc(s)
  const [thap, caoN] = [Math.min(...s.cao), Math.max(...s.cao)]
  const cao = (v: number) => (caoN === thap ? 1.7 : 1.2 + (1.35 * (v - thap)) / (caoN - thap))
  const NANG = 0.75
  const giu = (b: number) => (b === cu.giu ? 1 : 0) + ((b === cd.giu ? 1 : 0) - (b === cu.giu ? 1 : 0)) * u
  const mau = { i: c.red, j: c.blue, iMin: c.green } as Record<string, string>
  const mauAo = [c.blue, c.particle2, c.red, c.yellow]
  const cho = (b: number) => cu.cho[b] + (cd.cho[b] - cu.cho[b]) * u
  const khoi = s.cao.map((v, b) => {
    const di = cd.cho[b] - cu.cho[b]
    const cong = Math.sin(Math.PI * u) * Math.min(1, Math.abs(di))
    const so = cd.so.includes(b)
    const xong = cd.dungCho[cd.cho[b]]
    // Khối đi sang phải vòng ra trước, khối đi sang trái vòng ra sau. Đang chờ thì đứng trên bậc ở phía trước.
    const lui = b === cd.giu || b === cu.giu ? 0 : Math.sign(di) * cong * 1.05
    const net: NetMat = so ? 'ngac' : xong ? 'cuoi' : 'vui'
    return {
      o: cho(b), truoc: lui + giu(b) * 0.55, nang: giu(b) * NANG + (di < 0 && b !== cd.giu ? cong * 0.35 : 0),
      cao: cao(v), mau: xong ? c.green : phaMau(ctx, mauAo[b % 4], mauSang(ctx, c), 0.18), chu: String(v), net, sang: so ? c.yellow : undefined,
    }
  })
  const nho = cd.thapNhat
  const chinh = cd.giu >= 0 ? cd.giu : cu.giu
  const cho3D = choHangKhoi(view, tren, day - co * 0.6, co)
  const m = veHangKhoi(ctx, view, cho3D.k, {
    lun: cho3D.lun,
    so: s.cao.map((_, i) => String(i)),
    khoi,
    be: cd.dungCho.map((d) => (d ? c.green : undefined)),
    mui: conTro(s).filter((k) => k.ten !== 'iMin').map((k) => ({ o: k.i, ten: k.ten, mau: mau[k.ten] })),
    chop: nho >= 0 ? { o: cho(nho), tren: cao(s.cao[nho]) + 0.05, mau: c.green } : null,
    bac: chinh >= 0 && giu(chinh) > 0.03 ? { o: cho(chinh), truoc: giu(chinh) * 0.55, cao: NANG * giu(chinh), mau: c.yellow } : null,
    tran: 2.55 + (s.kieu === 2 ? NANG : 0.55),
  }, p.goc ?? 0)
  const t = theSo(s)
  if (t && cd.so.length === 2) {
    const o = (cd.cho[cd.so[0]] + cd.cho[cd.so[1]]) / 2
    const [x] = chieu(m, (o - (n - 1) / 2) * RONG_O, 2.6, 0)
    if (cho3D.hep) veTheSo(ctx, w * 0.15, h * 0.42, t, c, co)
    else veTheSo(ctx, Math.max(w * 0.17, Math.min(w * 0.83, x)), tren + co * 1.3, t, c, co * 1.05)
  }
  veDayBien(ctx, { x: co * 0.6, y: day + co * 0.35, w: w - co * 1.2, h: co * 1.9 }, [...(danhSachA(s).length ? [{ ten: 'A', giaTri: `[${danhSachA(s).join(', ')}]`, noi: cd.doiCho > cu.doiCho }] : []), ...theBien(s)], c, co)
}

export function drawMa(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  nenPhang(ctx, view)
  veChuongTrinh(ctx, khungPhu(view), { dong: s.dong, dang: dongDang(s) }, view.palette, coChu(view, 24) * 1.1)
}
