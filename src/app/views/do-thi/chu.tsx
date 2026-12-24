import { Fragment, type ReactNode } from 'react'
import type { Dong } from '../../models/do-thi/kieu.ts'

/** Tách `s` theo `mau` (có đúng một nhóm bắt); mảnh khớp thì đưa qua `lam`. */
const tach = (s: string, mau: RegExp, lam: (m: string) => ReactNode): ReactNode[] => s.split(mau).map((m, i) => <Fragment key={i}>{i % 2 ? lam(m) : m}</Fragment>)

/** Chữ trong công thức: x, y, z viết nghiêng như SGK. */
export const ChuCongThuc = ({ s }: { s: string }) => tach(s, /([xyz])/, (m) => <i>{m}</i>)
/** Chữ trong dòng thông tin: {n} là vectơ có mũi tên, tọa độ không bị ngắt giữa chừng. */
const ChuThongTin = ({ s }: { s: string }) => tach(s, /(\{\w\}|\([^()]*;[^()]*\))/, (m) => (m.startsWith('{') ? <span className="vec">{m[1]}</span> : <span className="lien">{m}</span>))

export function BangThongTin({ dong }: { dong: readonly Dong[] }) {
  if (!dong.length) return null
  return (
    <dl className="dt-dong">
      {dong.map(([ten, chu], i) => (
        <div key={i}>
          <dt>{ten}</dt>
          <dd><ChuThongTin s={chu} /></dd>
        </div>
      ))}
    </dl>
  )
}
