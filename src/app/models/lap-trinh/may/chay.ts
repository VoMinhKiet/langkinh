// Model: cửa vào của bộ chạy code. Đưa code và dữ liệu nhập vào, nhận lại màn hình, lỗi và vết từng bước. Thuần TS.
import { DichC } from './chayC.ts'
import { CanNhap, LoiMa, May, type KetQuaChay, type Ngu } from './coSo.ts'
import { phanTichC } from './phanTichC.ts'
import { chuanHoa } from './tachTu.ts'
import { DichPy } from './chayPy.ts'
import { phanTichPy } from './phanTichPy.ts'

export interface TuyChon {
  /** Dữ liệu gõ từ bàn phím, mỗi dòng một lần Enter. */
  vao?: string
  /** Hết dữ liệu thì dừng lại chờ gõ thêm, thay vì báo lỗi. */
  tuongTac?: boolean
  /** Ghi lại từng bước để mô phỏng. */
  vet?: boolean
}

/** Chạy một chương trình. Chờ gõ thêm thì `canNhap` là true: nối thêm dữ liệu rồi chạy lại từ đầu, kết quả phần trước không đổi. */
export function chayMa(maGoc: string, ngu: Ngu, { vao = '', tuongTac = false, vet = false }: TuyChon = {}): KetQuaChay {
  const may = new May(vao, tuongTac, vet)
  const ghi = may.vet
  const ma = chuanHoa(maGoc)
  let loi: LoiMa | null = null
  let canNhap = false
  try {
    if (!ma.trim()) throw new LoiMa('Chưa có dòng code nào.', 1)
    if (ngu === 'py') new DichPy(phanTichPy(ma), ma, may).chay()
    else new DichC(phanTichC(ma, ngu), ma, may, ngu).chay()
  } catch (l) {
    if (l instanceof CanNhap) canNhap = true
    else if (l instanceof LoiMa) loi = l
    else if (l instanceof RangeError) loi = may.quaSau(may.K.dong)
    else throw l
  }
  return { man: may.man, ra: may.ra, loi, canNhap, canhBao: may.canhBao, vet: ghi ?? [], vetDay: may.vetDay }
}
