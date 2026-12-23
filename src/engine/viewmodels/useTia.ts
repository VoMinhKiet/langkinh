import { useState } from 'react'
import { cacTia, tiaKhiVaoBuoc, type Tia } from '../models/tia.ts'
import type { AnySimDefinition } from '../models/types.ts'

/** Tia đang mở của trang bài. Sang bước dạy khác thì tự chuyển tia cho hợp (xem models/tia.ts). `mo`: bảng nội dung đang mở hay đã thu lại. */
export function useTia(def: AnySimDefinition, buoc: number, moSan = true) {
  const [tia, setTia] = useState<Tia>(() => tiaKhiVaoBuoc('xem', def, buoc))
  const [mo, setMo] = useState(moSan)
  const [moSanCu, setMoSanCu] = useState(moSan)
  const [buocCu, setBuocCu] = useState(buoc)
  if (moSan !== moSanCu) { // bật máy chiếu giữa chừng: thu bảng cho hình rộng ra; tắt thì mở lại
    setMoSanCu(moSan)
    setMo(moSan)
  }
  if (buoc !== buocCu) {
    setBuocCu(buoc)
    setTia(tiaKhiVaoBuoc(tia, def, buoc))
  }
  return {
    cac: cacTia(def),
    tia,
    mo,
    chon: (t: Tia) => {
      setTia(t)
      setMo(true)
    },
    /** Bấm lại tia đang mở thì thu bảng để hình rộng thêm. Sân chơi thì không thu, vì bảng là hộp đồ. */
    bam: (t: Tia) => {
      setMo(t !== tia || !mo || t === 'tao')
      setTia(t)
    },
  }
}
export type DieuKhienTia = ReturnType<typeof useTia>
