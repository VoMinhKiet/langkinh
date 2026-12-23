import { useState } from 'react'
import { nganCua, TU } from '../../models/phan-ung/moTa.ts'

/** Ngăn tủ đang mở. Lúc vào trang thì mở ngăn chứa chất đã chọn, sau đó chỉ đổi khi người dùng bấm ngăn khác. */
export function useTuHoaChat(chatDau: string | null) {
  const [id, setMo] = useState(() => (chatDau ? nganCua(chatDau) : TU[0].id))
  const i = TU.findIndex((n) => n.id === id)
  return {
    ngan: TU[i],
    moNgan: setMo,
    /** Phím mũi tên trên dãy ngăn; trả về mã ngăn mới để đưa focus tới. */
    phim: (k: string): string | null => {
      const buoc = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[k]
      const j = k === 'Home' ? 0 : k === 'End' ? TU.length - 1 : buoc ? (i + buoc + TU.length) % TU.length : -1
      if (j < 0) return null
      setMo(TU[j].id)
      return TU[j].id
    },
  }
}
