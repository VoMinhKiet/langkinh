import { useMemo, useState } from 'react'
import type { Chat } from '../../models/phan-ung/chat.ts'
import { congThucDep } from '../../models/phan-ung/moTa.ts'
import { timChat } from '../../models/phan-ung/timChat.ts'

/** State của một ô gõ tìm chất: chữ đang gõ, danh sách gợi ý, dòng đang trỏ bằng bàn phím. */
export function useTimChat(chat: Chat | null, chon: (id: string | null) => void) {
  const [go, setGo] = useState<string | null>(null)
  const [mo, setMo] = useState(false)
  const [tro, setTro] = useState(0)
  /** Chất đang mở phần tả thêm. */
  const [ta, setTa] = useState<string | null>(null)
  const kq = useMemo(() => timChat(go ?? ''), [go])
  const lay = (c: Chat | undefined) => {
    if (!c) return
    chon(c.id)
    setGo(null)
    setMo(false)
  }
  return {
    /** Chữ trong ô: đang gõ thì là chữ gõ, không thì là chất đã chọn. */
    chu: go ?? (chat ? congThucDep(chat) : ''),
    mo,
    tro,
    ds: kq.ds,
    ghiChu: kq.ghiChu,
    lay,
    moTa: chat !== null && ta === chat.id,
    doiMoTa: () => setTa(chat && ta !== chat.id ? chat.id : null),
    moRa: () => {
      setMo(true)
      setTro(0)
    },
    dong: () => {
      setMo(false)
      setGo(null)
    },
    doiChu: (s: string) => {
      setGo(s)
      setMo(true)
      setTro(0)
    },
    xoa: () => {
      chon(null)
      setGo(null)
    },
    /** Trả về true nếu đã xử lí phím. */
    phim: (k: string): boolean => {
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        if (!mo) setMo(true)
        else setTro((t) => (kq.ds.length ? (t + (k === 'ArrowDown' ? 1 : kq.ds.length - 1)) % kq.ds.length : 0))
        return true
      }
      if (k === 'Enter' && mo) {
        lay(kq.ds[tro])
        return true
      }
      if (k === 'Escape' && mo) {
        setMo(false)
        setGo(null)
        return true
      }
      return false
    },
  }
}
