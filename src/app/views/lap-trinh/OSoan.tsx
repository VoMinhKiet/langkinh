import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { go, thut, xoaLui, xuongDong } from '../../models/lap-trinh/soan.ts'
import { toMau } from '../../models/lap-trinh/toMau.ts'
import type { SoanThao } from '../../viewmodels/lap-trinh/useSoan.ts'
import { DongCode } from './Code.tsx'

interface Props {
  soan: SoanThao
  ngu: Ngu
  nhan: string
  /** Bàn phím code của app đang lo việc gõ: không gọi bàn phím của máy lên. */
  khongPhimMay?: boolean
  loi?: number
  chay?: () => void
  tuVao?: boolean
  vao?: () => void
}

/** Ô soạn code: lớp chữ tô màu nằm dưới, ô gõ trong suốt nằm đè lên. */
export function OSoan({ soan, ngu, nhan, khongPhimMay, loi, chay, tuVao, vao }: Props) {
  const { s } = soan
  const o = useRef<HTMLTextAreaElement>(null)
  const khung = useRef<HTMLDivElement>(null)
  /** Bấm Esc xong thì Tab đi ra khỏi ô, để người dùng bàn phím không bị kẹt. */
  const thoat = useRef(false)
  const dong = useMemo(() => toMau(s.chu, ngu), [s.chu, ngu])
  const dongCo = s.chu.slice(0, s.b).split('\n').length

  useLayoutEffect(() => {
    const e = o.current
    if (e && (e.selectionStart !== s.a || e.selectionEnd !== s.b)) e.setSelectionRange(s.a, s.b)
  }, [s])

  useEffect(() => {
    if (tuVao) o.current?.focus({ preventScroll: true })
  }, [tuVao])

  // Giữ dòng đang gõ trong tầm nhìn của khung.
  useEffect(() => {
    const k = khung.current
    const d = k?.querySelector<HTMLElement>(`[data-n="${dongCo}"]`)
    if (!k || !d) return
    const tren = d.offsetTop
    const duoi = tren + d.offsetHeight
    if (tren < k.scrollTop + 4) k.scrollTop = Math.max(0, tren - 8)
    else if (duoi > k.scrollTop + k.clientHeight - 12) k.scrollTop = duoi - k.clientHeight + 24
  }, [dongCo, s.chu])

  const phim = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return
    const lenh = e.ctrlKey || e.metaKey
    const lam = (viec: () => void) => {
      e.preventDefault()
      viec()
    }
    if (e.key === 'Escape') {
      thoat.current = true
      return
    }
    if (e.key === 'Tab' && !thoat.current && !lenh) return lam(() => soan.sua(thut(s, !e.shiftKey)))
    thoat.current = false
    if (lenh) {
      if (e.key === 'Enter' && chay) return lam(chay)
      if (e.altKey) return
      const k = e.key.toLowerCase()
      if (k === 'z') return lam(e.shiftKey ? soan.toi : soan.lui)
      if (k === 'y') return lam(soan.toi)
      return
    }
    if (e.key === 'Enter') return lam(() => soan.sua(xuongDong(s, ngu)))
    if (e.key === 'Backspace') {
      const x = xoaLui(s)
      // Xóa một chữ bình thường thì để trình duyệt tự làm: bộ gõ tiếng Việt dựa vào phím này.
      if (s.a === s.b && s.chu.length - x.chu.length > 1) lam(() => soan.sua(x, true))
      return
    }
    if (/^[()[\]{}"']$/.test(e.key)) lam(() => soan.sua(go(s, e.key), true))
  }

  return (
    <div ref={khung} className="lt-soan" onPointerDown={(e) => { if (e.target === khung.current) { e.preventDefault(); o.current?.focus() } }}>
      <div className="lt-soan-ruot">
        <pre className="lt-code" data-so aria-hidden="true">
          {dong.map((m, i) => (
            <span key={i} className="lt-dong" data-n={i + 1} data-loi={loi === i + 1 || undefined} data-co={dongCo === i + 1 || undefined}>
              <DongCode manh={m} />
              {'\u200b'}
            </span>
          ))}
        </pre>
        <textarea
          ref={o}
          value={s.chu}
          aria-label={nhan}
          inputMode={khongPhimMay ? 'none' : 'text'}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          data-gramm="false"
          onChange={(e) => soan.sua({ chu: e.target.value, a: e.target.selectionStart, b: e.target.selectionEnd }, true)}
          onSelect={(e) => soan.chon(e.currentTarget.selectionStart, e.currentTarget.selectionEnd)}
          onKeyDown={phim}
          onFocus={vao}
        />
      </div>
    </div>
  )
}
