// Các thí nghiệm nhỏ trong bong bóng môn học ở màn hình cuối của intro (trang trí, ẩn với trình đọc màn hình).
// Mọi màu lấy từ biến CSS (xem intro.css). Trạng thái gốc là trạng thái cuối, chuyển động nằm trong intro.css.
import type { CSSProperties } from 'react'
import type { BuocSapXep } from '../../models/sapXep.ts'

const SVG_CHUNG = { viewBox: '0 0 100 100', className: 'hinh-sim', focusable: false as const }

/** Vật lý: quả bóng rơi tự do, mũi tên vận tốc dài ra khi rơi nhanh dần. */
export function HinhVatLy() {
  return (
    <svg {...SVG_CHUNG}>
      <rect className="vl-dat" x="0" y="78" width="100" height="22" />
      <ellipse className="vl-bong-do" cx="44" cy="78" rx="9" ry="2.2" />
      <g className="vl-roi">
        <line className="vl-v" x1="62" y1="26" x2="62" y2="40" />
        <path className="vl-v-dau" d="M57.5 38.5 L62 46 L66.5 38.5 Z" />
        <circle className="vl-bong" cx="44" cy="26" r="8" />
      </g>
      <text x="50" y="19">v = g·t</text>
    </svg>
  )
}

/** Hóa học: 2H₂ + O₂ → 2H₂O, các phân tử bên trái kết hợp thành hai phân tử nước bên phải. */
export function HinhHoaHoc() {
  const phanTuH2 = (cy: number) => (
    <>
      <circle className="hh-h" cx="17" cy={cy} r="4.4" />
      <circle className="hh-h" cx="25.6" cy={cy} r="4.4" />
    </>
  )
  const nuoc = (cx: number, cy: number) => (
    <>
      <circle className="hh-h" cx={cx - 5.6} cy={cy + 5.2} r="3.6" />
      <circle className="hh-h" cx={cx + 5.6} cy={cy + 5.2} r="3.6" />
      <circle className="hh-o" cx={cx} cy={cy} r="6" />
    </>
  )
  return (
    <svg {...SVG_CHUNG}>
      <text x="50" y="23">2H₂ + O₂ → 2H₂O</text>
      <g className="hh-chat">
        {phanTuH2(51)}
        {phanTuH2(66)}
        <circle className="hh-o" cx="36.5" cy="53" r="6" />
        <circle className="hh-o" cx="36.5" cy="65.5" r="6" />
      </g>
      <g className="hh-mui-ten">
        <line x1="45" y1="59" x2="55" y2="59" />
        <path d="M54 55 L60 59 L54 63 Z" />
      </g>
      <g className="hh-sp">
        {nuoc(72, 50)}
        {nuoc(80, 68)}
      </g>
    </svg>
  )
}

/** Sinh học: AaBb × AaBb cho F₂ phân li 9 : 3 : 3 : 1 (bảng Punnett 4×4, mỗi ô tính theo giao tử AB, Ab, aB, ab). */
const GIAO_TU = ['AB', 'Ab', 'aB', 'ab'] as const

interface OPunnett {
  lop: 'ab-hai-troi' | 'a-troi' | 'b-troi' | 'lan'
  chu: string
}

function oPunnett(i: number, j: number): OPunnett {
  const coA = GIAO_TU[i][0] === 'A' || GIAO_TU[j][0] === 'A'
  const coB = GIAO_TU[i][1] === 'B' || GIAO_TU[j][1] === 'B'
  if (coA && coB) return { lop: 'ab-hai-troi', chu: 'AB' }
  if (coA) return { lop: 'a-troi', chu: 'Ab' }
  if (coB) return { lop: 'b-troi', chu: 'aB' }
  return { lop: 'lan', chu: 'ab' }
}

export function HinhSinhHoc() {
  const o = 12 // cạnh một ô
  return (
    <svg {...SVG_CHUNG}>
      <text x="50" y="20">AaBb × AaBb</text>
      {GIAO_TU.flatMap((_, i) =>
        GIAO_TU.map((__, j) => {
          const c = oPunnett(i, j)
          const k = i * 4 + j
          return (
            <g key={k} className={`sh-o sh-${c.lop}`} style={{ '--k': k } as CSSProperties}>
              <rect x={26 + j * o} y={26 + i * o} width={o} height={o} />
              <text x={26 + j * o + o / 2} y={26 + i * o + o / 2 + 1.6}>{c.chu}</text>
            </g>
          )
        }),
      )}
      <text className="sh-ti-le" x="50" y="87">9 : 3 : 3 : 1</text>
    </svg>
  )
}

/** Toán: giải phương trình x² − 2x − 3 = 0 bằng đồ thị y = x² − 2x − 3, cắt trục hoành tại x = −1 và x = 3. */
const X0 = 39 // toạ độ SVG của x = 0
const Y0 = 62.4 // toạ độ SVG của y = 0
const DX = 10 // 1 đơn vị x
const DY = 3.2 // 1 đơn vị y

function duongParabol(): string {
  const diem: string[] = []
  for (let x = -2.5; x <= 4.5001; x += 0.25) {
    const y = x * x - 2 * x - 3
    diem.push(`${(X0 + x * DX).toFixed(1)} ${(Y0 - y * DY).toFixed(1)}`)
  }
  return `M${diem.join(' L')}`
}

const PARABOL = duongParabol()

export function HinhToan() {
  return (
    <svg {...SVG_CHUNG}>
      <text x="50" y="20">x² − 2x − 3 = 0</text>
      <line className="t-truc" x1="12" y1={Y0} x2="88" y2={Y0} />
      <line className="t-truc" x1={X0} y1="30" x2={X0} y2="78" />
      <path className="t-do-thi" d={PARABOL} pathLength="1" />
      <circle className="t-nghiem" cx={X0 - DX} cy={Y0} r="2.6" />
      <circle className="t-nghiem n2" cx={X0 + 3 * DX} cy={Y0} r="2.6" />
      <text className="t-kq" x="50" y="87">x = −1 ; x = 3</text>
    </svg>
  )
}

/** Tin học: dãy cột đang được sắp xếp nổi bọt. Mỗi cột có số và màu riêng; hai cột vừa đổi chỗ được làm nổi bật. */
export function HinhTin({ buoc }: { buoc: BuocSapXep }) {
  return (
    <div className="hinh-sim tin">
      <span className="tin-ten">
        <b>Sắp xếp</b>
      </span>
      {[1, 2, 3, 4, 5].map((v) => {
        const vt = buoc.mang.indexOf(v)
        const dangDoi = buoc.doi !== null && (buoc.doi[0] === vt || buoc.doi[1] === vt)
        return (
          <span
            key={v}
            className={`tin-cot c${v}${dangDoi ? ' dang-doi' : ''}`}
            style={{ '--vt': vt, '--v': v } as CSSProperties}
          >
            <b>{v}</b>
          </span>
        )
      })}
    </div>
  )
}
