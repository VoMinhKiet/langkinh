import { useEffect, useLayoutEffect, useRef } from 'react'
import { tenNgan } from '../../models/phan-ung/moTa.ts'
import type { BanThiNghiem } from '../../viewmodels/phan-ung/useBanThiNghiem.ts'

/** Khung nhỏ hiện ngay trên lọ vừa bấm khi bàn đã đủ hai chất: thay chất nào? Bấm ra ngoài hoặc Esc thì thôi. */
export function HoiThay({ ban }: { ban: BanThiNghiem }) {
  const ref = useRef<HTMLDivElement>(null)
  const { thoiThay } = ban
  const veLo = () => ref.current?.parentElement?.querySelector<HTMLElement>('.lo-hoa-chat')?.focus({ preventScroll: true })
  // lọ ở mép tủ: đẩy khung vào trong, mũi nhọn vẫn chỉ vào lọ
  useLayoutEffect(() => {
    const h = ref.current, tu = h?.closest('.tu-tang')?.getBoundingClientRect()
    if (!h || !tu) return
    h.style.setProperty('--lech', '0px') // đo từ vị trí gốc, vì hiệu ứng có thể chạy lại
    const r = h.getBoundingClientRect()
    h.style.setProperty('--lech', `${Math.max(tu.left + 6 - r.left, 0) + Math.min(tu.right - 6 - r.right, 0)}px`)
    h.scrollIntoView({ block: 'nearest' })
    h.querySelector('button')?.focus({ preventScroll: true })
  }, [])
  const dong = useRef(thoiThay)
  useEffect(() => { dong.current = thoiThay })
  useEffect(() => {
    const ngoai = (e: PointerEvent) => {
      if (!ref.current?.parentElement?.contains(e.target as Node)) dong.current()
    }
    document.addEventListener('pointerdown', ngoai)
    return () => document.removeEventListener('pointerdown', ngoai)
  }, [])
  return (
    <div ref={ref} className="hoi-thay" role="group" aria-label="Thay chất nào?" onKeyDown={(e) => { if (e.key === 'Escape') { veLo(); thoiThay() } }}>
      <p>Thay chất nào?</p>
      {(['a', 'b'] as const).map((o, i) => ban[o] && (
        <button key={o} type="button" className="nut nut-nho" aria-label={`Thay ${ban[o].ten}`} onClick={() => { veLo(); ban.thay(o) }}>
          <span className="so-chat" aria-hidden="true">{i + 1}</span> {tenNgan(ban[o])}
        </button>
      ))}
    </div>
  )
}
