import { MatLang } from '../../../engine/views/MatLang.tsx'
import { MAU_TIA } from '../../models/dienMao.ts'
import { MUC_THICH, type MucThich } from '../../models/gopY.ts'
import { quatGopY } from './quatGopY.ts'

const BAY_MAU = MAU_TIA.filter((m) => m.id !== 'goc')
const NET = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Lăng với nét mặt của một mức thích, sau lưng là quạt tia sáng. Chỉ để trang trí, tên mức ghi bằng chữ ở dưới. */
export function MatGopY({ muc }: { muc: MucThich }) {
  const tia = MUC_THICH.find((m) => m.ten === muc)!.tia
  return (
    <span className="gy-lang" aria-hidden="true">
      <svg className="gy-quat" viewBox="0 0 200 200" focusable="false">
        {quatGopY(tia).map((t) => (
          <path key={t.mau} data-mau={BAY_MAU[t.mau].id} d={t.d} />
        ))}
      </svg>
      <svg viewBox="8 2 84 86" focusable="false">
        <path d="M50 8L84 84L16 84Z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M50 8L58 84L16 84Z" fill="var(--surface)" opacity="0.55" />
        <NetMat muc={muc} />
      </svg>
    </span>
  )
}

function NetMat({ muc }: { muc: MucThich }) {
  switch (muc) {
    case 'Chán': // mày cụp, miệng mếu, giọt nước mắt
      return (
        <>
          <path {...NET} d="M32 43.5L44 40.5M68 43.5L56 40.5M41 75Q50 65.5 59 75" />
          <HaiMat y={53} lech={1.6} />
          <path d="M30.5 59q-4.6 6.4 0 8.2q4.6-1.8 0-8.2z" fill="var(--c-blue)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
        </>
      )
    case 'Tạm': // mí mắt sụp, miệng ngang
      return (
        <>
          <HaiMat y={52} lech={1.2} />
          <path d="M33.6 51.6a6.4 6.4 0 0 1 12.8 0zM53.6 51.6a6.4 6.4 0 0 1 12.8 0z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
          <path {...NET} d="M43 71H57" />
        </>
      )
    case 'Được':
      return (
        <>
          <HaiMat y={52} lech={0} />
          <path {...NET} d="M41 68Q50 76 59 68" />
        </>
      )
    case 'Thích':
      return <MatLang mood="cuoi" />
    case 'Mê luôn': // mắt thành ngôi sao
      return (
        <>
          <g fill="var(--c-red)" opacity="0.45">
            <ellipse cx="32.5" cy="63" rx="5" ry="3.2" />
            <ellipse cx="67.5" cy="63" rx="5" ry="3.2" />
          </g>
          {[38.5, 61.5].map((x) => (
            <path key={x} transform={`translate(${x} 51) scale(0.86)`} d="M0-9.4l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L0 5.1-5.7 8.1l1.1-6.3-4.6-4.5 6.4-.9z" fill="var(--c-yellow)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
          ))}
          <path d="M38 64Q50 67 62 64Q61 81 50 81Q39 81 38 64Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M43 77Q50 70 57 77Q50 82 43 77Z" fill="var(--c-red)" />
        </>
      )
  }
}

/** Hai mắt tròn; `lech` là độ lệch của con ngươi xuống dưới. */
function HaiMat({ y, lech }: { y: number; lech: number }) {
  return [40, 60].map((x) => (
    <g key={x}>
      <circle cx={x} cy={y} r="6.4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx={x} cy={y + lech} r="2.8" fill="var(--ink)" />
    </g>
  ))
}
