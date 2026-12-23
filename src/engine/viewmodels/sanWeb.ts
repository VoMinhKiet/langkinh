// Sân viết trang web tự do, dùng chung cho các bài HTML và CSS: gõ mã, bấm Chạy, trang hiện ra bên cạnh.
import type { SanChu } from '../models/sanChoi.ts'
import { type TrangTuDo, xemTrang } from '../models/trangTuDo.ts'
import { defineSim, type SimDefinition } from '../models/types.ts'

export function sanWeb(loiMoi: string, mau: SanChu['mau'], draw: SimDefinition<TrangTuDo>['draw']): SanChu {
  return {
    ten: 'Viết trang web tự do',
    loiMoi,
    ngonNgu: 'Mã trang web của bạn',
    mau,
    dung: (chu) =>
      defineSim<TrangTuDo>({
        id: 'san-web', title: 'Viết trang web tự do', mon: 'tin', lop: 12, chuDe: '', params: [], cauHoiGoiY: [], content: '',
        mode: 'static', nen: 'phanMem',
        init: () => xemTrang(chu),
        step: () => undefined,
        loiKe: (s) => ({ nhan: s.nhan, chu: s.chu }),
        draw,
      }),
  }
}
