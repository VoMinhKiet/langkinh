import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { CachSua, DoanMan } from '../../models/lap-trinh/may/coSo.ts'
import { Chu } from './Code.tsx'

interface Props {
  man: readonly DoanMan[]
  /** Chương trình đang chờ gõ: có hàm này thì hiện ô gõ. */
  go?: (dong: string) => void
  tuVao?: boolean
  trong?: string
  duoi?: ReactNode
}
/** Màn hình của chương trình. Chữ người dùng gõ vào có màu khác chữ máy in ra. */
export function ManHinh({ man, go, tuVao, trong, duoi }: Props) {
  const [chu, dat] = useState('')
  const o = useRef<HTMLInputElement>(null)
  const khung = useRef<HTMLDivElement>(null)
  const cho = Boolean(go)
  useEffect(() => {
    if (cho && tuVao) o.current?.focus({ preventScroll: true })
    const k = khung.current
    if (k) k.scrollTop = k.scrollHeight
  }, [cho, tuVao, man])
  const gui = () => {
    if (!go) return
    dat('')
    go(chu)
  }
  return (
    <div ref={khung} className="lt-man" role="log" aria-label="Màn hình chương trình">
      {man.length === 0 && trong && <span className="lt-man-trong">{trong}</span>}
      {man.map((d, i) => (d.k === 'vao' ? <b key={i}>{d.t}</b> : <span key={i}>{d.t}</span>))}
      {go && (
        <span className="lt-man-go">
          <input
            ref={o}
            value={chu}
            aria-label="Gõ dữ liệu cho chương trình"
            placeholder="gõ rồi Enter"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="send"
            onChange={(e) => dat(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
              e.preventDefault()
              gui()
            }}
          />
          <button type="button" className="lt-man-gui" aria-label="Gửi" onMouseDown={(e) => e.preventDefault()} onClick={gui}><Icon ten="xuongHang" /></button>
        </span>
      )}
      {duoi}
    </div>
  )
}

/** Thẻ báo lỗi: sai gì, ở dòng nào, nên làm gì, và nút sửa một chạm nếu máy biết chắc cách sửa. */
export function TheLoi({ cau, goiY, dong, sua, suaGiup, toiDong }: { cau: string; goiY?: string; dong: number; sua?: CachSua | null; suaGiup?: (s: CachSua) => void; toiDong?: (n: number) => void }) {
  return (
    <div className="lt-loi" role="alert">
      <Icon ten="canhBao" />
      <div>
        <p><strong>{toiDong ? <button type="button" className="lt-toi-dong" onClick={() => toiDong(dong)}>Dòng {dong}</button> : `Dòng ${dong}`}</strong> <Chu>{cau}</Chu></p>
        {goiY && <p className="lt-phu"><Chu>{goiY}</Chu></p>}
        {sua && suaGiup && <button type="button" className="nut nut-nho" onClick={() => suaGiup(sua)}><Icon ten="dung" /> {sua.ten}</button>}
      </div>
    </div>
  )
}
