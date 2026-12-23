// Sân viết Python tự do, dùng chung cho các bài Python: gõ chương trình, bấm Chạy, xem từng dòng làm gì.
import { type BaiPython, loiKePython, moBaiPython, NHIP_PYTHON } from '../models/python/baiPython.ts'
import type { SanChu } from '../models/sanChoi.ts'
import { dangVao, hetVet, tienThoiGian } from '../models/tungDong.ts'
import { defineSim, type SimDefinition } from '../models/types.ts'

/** Chương trình dài hơn ngần này dòng chạy thì dừng, để máy yếu không bị treo. */
const GIOI_HAN = 600
const NHIP = NHIP_PYTHON * 0.75

/** `draw` do bài đưa vào (veSanPython), vì viewmodel không gọi tới tầng vẽ. */
export function sanPython(loiMoi: string, mau: SanChu['mau'], draw: SimDefinition<BaiPython>['draw']): SanChu {
  return {
    ten: 'Viết Python tự do',
    loiMoi,
    ngonNgu: 'Chương trình của bạn',
    mau,
    dung: (chu) =>
      defineSim<BaiPython>({
        id: 'san-python', title: 'Viết Python tự do', mon: 'tin', lop: 10, chuDe: '', params: [], cauHoiGoiY: [], content: '',
        mode: 'time', fixedDt: 1 / 60, nhip: NHIP, nen: 'dongLenh',
        init: () => moBaiPython(chu.replace(/\t/g, '    ').replace(/\s+$/, ''), { gioiHan: GIOI_HAN }),
        step: (s, dt) => tienThoiGian(s, dt, NHIP),
        xong: hetVet, dangVao,
        loiKe: (s) => loiKePython(s),
        draw,
      }),
  }
}
