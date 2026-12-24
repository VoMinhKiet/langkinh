import type { ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { ManhCT } from '../../models/do-thi/kieu.ts'
import { so } from '../../models/do-thi/so.ts'
import type { DoThi } from '../../viewmodels/do-thi/DoThi.ts'
import { ChuCongThuc } from './chu.tsx'
import { ONhapSo } from './ONhapSo.tsx'

/** Phím kí hiệu khó gõ: chữ trên phím và chữ chèn vào ô. */
const PHIM = [['x²', '²'], ['√', '√('], ['|x|', '|'], ['π', 'π'], ['sin', 'sin('], ['cos', 'cos(']] as const

function OThamSo({ dt, k }: { dt: DoThi; k: string }) {
  return (
    <ONhapSo
      chu={so(dt.hinh.p[k], 4)}
      nhan={`Tham số ${dt.thamSo(k)?.ten ?? k}`}
      dang={dt.dangK === k}
      dat={(x) => dt.datThamSo(k, x)}
      nhich={(dau) => dt.nhich(k, dau)}
      onFocus={() => {
        dt.nho()
        dt.chonThamSo(k)
      }}
    />
  )
}

/** Ô gõ phương trình, kèm các phím kí hiệu và ô số của những chữ được dùng làm tham số. */
function TuGo({ dt }: { dt: DoThi }) {
  const { pt } = dt.hinh
  const chen = (o: HTMLInputElement | null | undefined, s: string) => {
    if (!o) return
    const [a, z] = [o.selectionStart ?? o.value.length, o.selectionEnd ?? o.value.length]
    if (document.activeElement !== o) dt.nho()
    dt.docGo(o.value.slice(0, a) + s + o.value.slice(z))
    requestAnimationFrame(() => {
      if (document.activeElement === o || matchMedia('(hover: hover)').matches) o.focus()
      o.setSelectionRange(a + s.length, a + s.length)
    })
  }
  return (
    <div className="dt-ct go">
      <label className="go-dong">
        <span><i>{dt.che === '2' ? 'y' : 'z'}</i> =</span>
        <input
          className="o-go"
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="done"
          aria-label="Phương trình tự gõ"
          aria-invalid={!!dt.loiGo || undefined}
          value={dt.chuGo ?? pt.go}
          onFocus={dt.nho}
          onChange={(e) => dt.docGo(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
      </label>
      <div className="go-phim" role="group" aria-label="Phím kí hiệu">
        {PHIM.map(([ten, s]) => (
          <button key={ten} type="button" onPointerDown={(e) => e.preventDefault()} onClick={(e) => chen(e.currentTarget.closest('.dt-ct')?.querySelector('input'), s)}>
            {ten}
          </button>
        ))}
      </div>
      {pt.ts.length > 0 && (
        <div className="go-ts">
          {pt.ts.map(({ k }) => (
            <span key={k}><i>{k}</i> = <OThamSo dt={dt} k={k} /></span>
          ))}
        </div>
      )}
    </div>
  )
}

/** Công thức có ô điền số ngay tại chỗ của từng tham số. */
export function CongThuc({ dt }: { dt: DoThi }) {
  const { pt } = dt.hinh
  if (pt.go !== undefined) return <TuGo dt={dt} />
  const manh = (ds: readonly ManhCT[]): ReactNode =>
    ds.map((x, i) => {
      if (typeof x === 'string') return <ChuCongThuc key={i} s={x} />
      if ('mu' in x) return <sup key={i}><ChuCongThuc s={x.mu} /></sup>
      if ('tu' in x) return <span key={i} className="ps"><span>{manh(x.tu)}</span><span>{manh(x.mau)}</span></span>
      const o = <OThamSo key={x.o} dt={dt} k={x.o} />
      return x.duoi ? <sub key={i}>{o}</sub> : o
    })
  return <div className={pt.gon ? 'dt-ct gon' : 'dt-ct'}>{manh(pt.ct)}</div>
}

/** Thanh trượt cho từng tham số, và một câu cho biết tham số đang chỉnh làm gì. */
export function ThanhTruot({ dt }: { dt: DoThi }) {
  const { pt, p, khoang } = dt.hinh
  if (!pt.ts.length) return null
  /** Đang kéo thì đồ thị cũ mờ ở phía sau; thả ở đâu cũng tính là thôi kéo. */
  const batDau = () => {
    const het = new AbortController()
    const thoi = () => {
      het.abort()
      dt.thoiTruot()
    }
    addEventListener('pointerup', thoi, { signal: het.signal })
    addEventListener('pointercancel', thoi, { signal: het.signal })
    dt.batDauTruot()
  }
  return (
    <div className="dt-truot">
      {pt.ts.map(({ k, ten = k, buoc }) => (
        <div key={k} className="dt-ts" data-dang={dt.dangK === k || undefined}>
          <span className="dt-ts-ten" aria-hidden="true">{ten}</span>
          <button type="button" aria-label={`Giảm ${ten}`} onClick={() => dt.nhich(k, -1)}><Icon ten="bot" /></button>
          <input
            type="range"
            aria-label={ten}
            aria-valuetext={so(p[k], 4)}
            min={khoang[k][0]}
            max={khoang[k][1]}
            step={buoc / 100}
            value={p[k]}
            onPointerDown={batDau}
            onFocus={() => dt.chonThamSo(k)}
            onChange={(e) => dt.truot(k, e.target.valueAsNumber)}
            onKeyDown={(e) => {
              const dau = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key] as 1 | -1 | undefined
              if (!dau) return
              e.preventDefault()
              dt.nhich(k, dau)
            }}
          />
          <button type="button" aria-label={`Tăng ${ten}`} onClick={() => dt.nhich(k, 1)}><Icon ten="them" /></button>
        </div>
      ))}
      {dt.loiThamSo && <p className="dt-nghia" role="status">{dt.loiThamSo}</p>}
    </div>
  )
}
