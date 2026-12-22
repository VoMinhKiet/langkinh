/** Pha hai màu CSS: `phan` phần trăm màu `a`, còn lại màu `b`. */
const pha = (a: string, phan: number, b: string) => `color-mix(in srgb, ${a} ${phan}%, ${b})`

/**
 * Hình trang trí trên ô chọn lớp: một cái cây lớn dần theo lớp, từ mầm trong chậu (lớp 6) tới cây phượng đội mũ tốt nghiệp (lớp 12).
 * Màu lấy từ biến CSS nên đổi theo giao diện. Trời và mặt đất do CSS vẽ (xem .o-lop-hinh trong trangchu.css);
 * hình cao bằng khung và tràn ra hai bên, nên cây luôn ở giữa dù ô rộng hay hẹp.
 */
export function HinhLop({ lop }: { lop: number }) {
  return (
    <span className="o-lop-hinh" aria-hidden="true">
      <svg viewBox="0 0 100 84" focusable="false">
        <Canh lop={lop} />
        <g stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {lop <= 9 ? <CayTrongChau lop={lop} /> : <CayTo lop={lop} />}
        </g>
      </svg>
    </span>
  )
}

/** Đồi xa, mây, mặt trời, khóm cỏ ở hai bên. Không có nét viền để cây nổi hẳn lên. */
function Canh({ lop }: { lop: number }) {
  const lech = (lop % 3) * 9 // mỗi ô lệch một chút cho đỡ giống hệt nhau
  return (
    <>
      <circle cx={118 - lech} cy="15" r="8" fill="var(--c-yellow)" />
      <path
        d={`M-220 76V62q40 -22 80 -6q30 -20 70 -2q34 -24 ${78 - lech} 0q40 -20 74 2q36 -20 76 0q40 -14 82 4V76z`}
        style={{ fill: pha('var(--ground)', 55, 'var(--sky)') }}
      />
      {[-34 + lech, 152 - lech].map((x, i) => (
        <g key={i} fill="var(--surface)">
          <ellipse cx={x} cy={i ? 30 : 20} rx="15" ry="5" />
          <circle cx={x - 4} cy={i ? 26 : 16} r="6" />
          <circle cx={x + 4} cy={i ? 27 : 17} r="4.5" />
        </g>
      ))}
      <g fill="none" strokeWidth="1.8" strokeLinecap="round" style={{ stroke: pha('var(--c-green)', 80, 'var(--ink)') }}>
        {[-62, -18, 106, 160].map((x) => (
          <path key={x} d={`M${x} 78q-1 -5 -4 -6M${x} 78v-7M${x} 78q1 -5 4 -6`} />
        ))}
      </g>
    </>
  )
}

const VANG_NAU = 'var(--mon-sinhhoc)'

/** Lá có hai mảng sáng tối, gân giữa và vệt bóng; mọc từ (x, y) sang phải (`huong` 1) hoặc sang trái (-1). `xoay` dương là rủ xuống. */
function La({ x, y, huong, co = 1, xoay = 0 }: { x: number; y: number; huong: 1 | -1; co?: number; xoay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${huong * co} ${co}) rotate(${xoay})`}>
      <path d="M0 0C3 -12 14 -16 25 -12C22 -1 10 5 0 0z" fill="var(--c-green)" />
      <path d="M0 0Q12 -4 25 -12C22 -1 10 5 0 0z" stroke="none" style={{ fill: pha('var(--c-green)', 72, 'var(--ink)') }} />
      <path d="M0 0C3 -12 14 -16 25 -12C22 -1 10 5 0 0" fill="none" />
      <path d="M1.5 -0.6Q12 -4 20 -9.2" fill="none" strokeWidth="1.2" />
      <path d="M5.5 -7Q10 -11.5 16 -12" fill="none" strokeWidth="1.6" style={{ stroke: pha('var(--c-green)', 45, 'var(--surface)') }} />
    </g>
  )
}

/** Thân cây con: nét viền ngoài, ruột xanh, vệt sáng bên trái. */
function ThanNon({ ngon }: { ngon: number }) {
  return (
    <g fill="none">
      <path d={`M50 56V${ngon}`} strokeWidth="7" />
      <path d={`M50 56V${ngon}`} strokeWidth="3.4" style={{ stroke: pha('var(--c-green)', 80, 'var(--ink)') }} />
      <path d={`M49.2 54V${ngon + 1}`} strokeWidth="1" style={{ stroke: pha('var(--c-green)', 50, 'var(--surface)') }} />
    </g>
  )
}

/** Chậu đất nung: đất ở miệng chậu, bóng đổ dưới vành và bên phải, vệt sáng bên trái. `cuoi`: chậu có mặt cười. */
function Chau({ cuoi }: { cuoi: boolean }) {
  const toi = pha(VANG_NAU, 72, 'var(--ink)')
  const sang = pha(VANG_NAU, 55, 'var(--surface)')
  return (
    <>
      <path d="M32.5 57h35l-4 20q-.7 3 -4 3h-19q-3.3 0 -4 -3z" fill={VANG_NAU} />
      <g stroke="none">
        <path d="M61 57h6.5l-4 20q-.7 3 -4 3h-4.5q4.5 -9 6 -23z" style={{ fill: toi }} />
        <path d="M33 59h34l-.5 3.2h-33z" style={{ fill: toi }} />
      </g>
      <path d="M37.3 65.5l1.7 8.5" fill="none" strokeWidth="2" style={{ stroke: sang }} />
      <path d="M32.5 57h35l-4 20q-.7 3 -4 3h-19q-3.3 0 -4 -3z" fill="none" />
      <rect x="29.5" y="52.5" width="41" height="7.5" rx="3" fill={VANG_NAU} />
      <path d="M33.5 55.2h18" fill="none" strokeWidth="1.8" style={{ stroke: sang }} />
      {cuoi ? (
        <g transform="translate(50 67.5) scale(0.82)">
          <MatTo x={0} y={0} />
        </g>
      ) : (
        <path d="M37.2 69l4 3.6l4.2 -3.6l4.4 3.6l4.4 -3.6l4.2 3.6l3.6 -3.6" fill="none" strokeWidth="2" style={{ stroke: 'var(--surface)' }} />
      )}
    </>
  )
}

/** Mô đất ở miệng chậu, vẽ sau thân cây và trước chậu. */
function Dat() {
  return <path d="M34 54q4 -5 10 -4.4q6 -2 12 0q7 -.6 10 4.4z" strokeWidth="2" style={{ fill: pha(VANG_NAU, 38, 'var(--ink)') }} />
}

/** Bọ rùa đang bò, chân chạm đất ở (x, y). */
function BoRua({ x, y }: { x: number; y: number }) {
  return (
    <g strokeWidth="1.5" transform={`translate(${x} ${y})`}>
      <path d="M-4 0v1.6M0 0v1.6M4 0v1.6M9 -6.5q1 -3 3 -3" fill="none" />
      <circle cx="7.5" cy="-3.2" r="3.4" fill="var(--ink)" />
      <path d="M-8 0q0 -9.5 8 -9.5q8 0 8 9.5z" fill="var(--c-red)" />
      <path d="M-5 -4.5q1 -3 3.4 -3.6" fill="none" strokeWidth="1.3" style={{ stroke: pha('var(--c-red)', 45, 'var(--surface)') }} />
      <g fill="var(--ink)" stroke="none">
        <circle cx="-3.6" cy="-2.6" r="1.3" />
        <circle cx="0.6" cy="-6.2" r="1.3" />
        <circle cx="3.6" cy="-2.4" r="1.3" />
      </g>
      <circle cx="9" cy="-4" r="0.9" fill="var(--surface)" stroke="none" />
    </g>
  )
}

/** Ốc sên đang bò sang trái, bụng chạm đất ở (x, y). */
function OcSen({ x, y }: { x: number; y: number }) {
  return (
    <g strokeWidth="1.7" transform={`translate(${x} ${y})`}>
      <path d="M-9.5 -8l-2.6 -4.6M-7 -8.5l.4 -5" fill="none" />
      <path d="M10 0h-17q-5 0 -5 -5q0 -4 3.6 -4q3.6 0 3.6 4.4q9 0 14.8 4.6z" style={{ fill: pha('var(--c-yellow)', 55, 'var(--surface)') }} />
      <circle cx="1.5" cy="-7.8" r="6.8" fill="var(--c-purple)" />
      <path d="M1.5 -7.8q1.8 -1.6 2.4 .6q-.4 3 -3.4 2.4q-3.4 -1.6 -2 -5q2.4 -3 5.6 -1.2" fill="none" strokeWidth="1.3" style={{ stroke: pha('var(--c-purple)', 40, 'var(--surface)') }} />
      <circle cx="-9.4" cy="-5.6" r="1" fill="var(--ink)" stroke="none" />
      <circle cx="-12.4" cy="-13" r="1.1" fill="var(--ink)" stroke="none" />
      <circle cx="-6.5" cy="-14" r="1.1" fill="var(--ink)" stroke="none" />
    </g>
  )
}

/** Ong mật bay sang phải, tâm (x, y), kèm vệt bay. */
function Ong({ x, y }: { x: number; y: number }) {
  return (
    <g strokeWidth="1.5" transform={`translate(${x} ${y})`}>
      <path d="M-9 3q-4 5 -9 2.5" fill="none" strokeWidth="1.2" strokeDasharray="1.5 2.6" />
      <ellipse cx="-2.4" cy="-5.6" rx="2.8" ry="4.4" transform="rotate(-24 -2.4 -5.6)" fill="var(--surface)" />
      <ellipse cx="2" cy="-5.8" rx="2.8" ry="4.4" transform="rotate(16 2 -5.8)" fill="var(--surface)" />
      <ellipse cx="0" cy="0" rx="7.6" ry="5" fill="var(--c-yellow)" />
      <path d="M-3.4 -4.2v8.4M0.4 -4.8v9.6" fill="none" strokeWidth="2.2" />
      <circle cx="4.4" cy="-0.8" r="1.1" fill="var(--ink)" stroke="none" />
      <path d="M5.4 -3.8q1.4 -3 3.4 -2.6" fill="none" strokeWidth="1.2" />
    </g>
  )
}

/** Bướm nhỏ xòe hai cánh, tâm (x, y). */
function Buom({ x, y, mau }: { x: number; y: number; mau: string }) {
  return (
    <g strokeWidth="1.4" transform={`translate(${x} ${y}) rotate(-14)`}>
      <ellipse cx="-4" cy="-2" rx="4" ry="4.8" fill={mau} />
      <ellipse cx="4" cy="-2" rx="4" ry="4.8" fill={mau} />
      <path d="M0 -5v9M0 -5l-2 -3M0 -5l2 -3" fill="none" />
    </g>
  )
}

/** Cấp 2: cây con trong chậu, mỗi lớp cao thêm một chút và có một người bạn nhỏ. */
function CayTrongChau({ lop }: { lop: number }) {
  if (lop === 6) return <CayMam />
  if (lop === 7) return <CayLa />
  return lop === 8 ? <CayNu /> : <CayNo />
}

/** Lớp 6: mầm hai lá vừa được tưới, bọ rùa ghé thăm. */
function CayMam() {
  return (
    <>
      <ThanNon ngon={38} />
      <La x={50} y={38} huong={1} co={1.12} xoay={-6} />
      <La x={50} y={38} huong={-1} co={1.12} xoay={-6} />
      <Dat />
      <Chau cuoi />
      <g strokeWidth="1.5" fill="var(--c-blue)">
        <path d="M50 9q4.6 6 0 8.6q-4.6 -2.6 0 -8.6z" />
        <path d="M38 13q3.4 4.6 0 6.6q-3.4 -2 0 -6.6z" />
        <path d="M62 13q3.4 4.6 0 6.6q-3.4 -2 0 -6.6z" />
      </g>
      <BoRua x={82} y={78} />
    </>
  )
}

/** Lớp 7: cây cao hơn, ba tầng lá, ốc sên bò tới. */
function CayLa() {
  return (
    <>
      <ThanNon ngon={24} />
      <La x={50} y={49} huong={1} co={0.95} xoay={12} />
      <La x={50} y={46} huong={-1} co={0.95} xoay={12} />
      <La x={50} y={36} huong={1} co={0.85} />
      <La x={50} y={34} huong={-1} co={0.85} />
      <La x={50} y={24} huong={1} co={0.68} xoay={-24} />
      <La x={50} y={24} huong={-1} co={0.68} xoay={-24} />
      <Dat />
      <Chau cuoi />
      <OcSen x={83} y={79} />
    </>
  )
}

/** Lớp 8: nụ hoa sắp nở, ong bay tới đợi. */
function CayNu() {
  const nu = 'var(--c-red)'
  return (
    <>
      <ThanNon ngon={28} />
      <La x={50} y={49} huong={1} xoay={10} />
      <La x={50} y={46} huong={-1} xoay={10} />
      <La x={50} y={36} huong={1} co={0.7} xoay={-4} />
      <path d="M50 30C36 28 37 13 50 5C63 13 64 28 50 30z" fill={nu} />
      <path d="M50 5C63 13 64 28 50 30C57 23 57 13 50 5z" stroke="none" style={{ fill: pha(nu, 72, 'var(--ink)') }} />
      <path d="M50 5C43 13 43 23 50 30C57 23 57 13 50 5z" style={{ fill: pha(nu, 78, 'var(--surface)') }} strokeWidth="1.6" />
      <path d="M50 30C36 28 37 13 50 5C63 13 64 28 50 30z" fill="none" />
      <path d="M50 33C42 33 38 28 38.5 21.5Q43 24 45 27.5Q47 24 50 22Q53 24 55 27.5Q57 24 61.5 21.5C62 28 58 33 50 33z" fill="var(--c-green)" strokeWidth="2" />
      <Dat />
      <Chau cuoi />
      <Ong x={23} y={20} />
    </>
  )
}

/** Lớp 9: hoa nở to và biết cười, có ong và bướm. Từ đây trở đi mặt cười nằm trên cây. */
function CayNo() {
  const vong = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <>
      <ThanNon ngon={40} />
      <La x={50} y={51} huong={1} co={0.95} xoay={12} />
      <La x={50} y={51} huong={-1} co={0.95} xoay={12} />
      <g transform="translate(50 24) scale(0.86) translate(-50 -25)">
        <g strokeWidth="2.2">
          {vong.map((g) => (
            <ellipse key={g} cx="50" cy="9.5" rx="4.6" ry="7.6" transform={`rotate(${g + 15} 50 25)`} style={{ fill: pha('var(--c-yellow)', 78, VANG_NAU) }} />
          ))}
          {vong.map((g) => (
            <ellipse key={g} cx="50" cy="11" rx="4.4" ry="7" transform={`rotate(${g} 50 25)`} fill="var(--c-yellow)" />
          ))}
        </g>
        <circle cx="50" cy="25" r="12.4" style={{ fill: pha(VANG_NAU, 78, 'var(--ink)') }} />
        <circle cx="49.4" cy="24.2" r="10.8" stroke="none" style={{ fill: pha(VANG_NAU, 72, 'var(--surface)') }} />
        <g transform="translate(50 23.5) scale(0.72)">
          <MatTo x={0} y={0} />
        </g>
      </g>
      <Dat />
      <Chau cuoi={false} />
      <Ong x={17} y={22} />
      <Buom x={84} y={44} mau="var(--mon-tin)" />
    </>
  )
}

type Tron = readonly [x: number, y: number, r: number]

/**
 * Tán lá ghép từ nhiều hình tròn: lớp dưới tô viền chung, lớp giữa là mảng tối, lớp trên lệch lên là mảng sáng,
 * nên nhìn như một khối bồng bềnh có bóng đổ.
 */
function Tan({ cum, mau }: { cum: readonly Tron[]; mau: string }) {
  return (
    <>
      <g strokeWidth="5" fill="var(--ink)">
        {cum.map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g stroke="none" style={{ fill: pha(mau, 74, 'var(--ink)') }}>
        {cum.map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g stroke="none" style={{ fill: mau }}>
        {cum.map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x - 0.8} cy={y - 2.6} r={r - 1.6} />
        ))}
      </g>
      <g stroke="none" style={{ fill: pha(mau, 62, 'var(--surface)') }}>
        {cum.slice(0, 3).map(([x, y, r]) => (
          <ellipse key={`${x} ${y}`} cx={x - r * 0.3} cy={y - r * 0.55} rx={r * 0.38} ry={r * 0.2} transform={`rotate(-24 ${x - r * 0.3} ${y - r * 0.55})`} />
        ))}
      </g>
    </>
  )
}

/** Thân cây có rễ xòe và hai cành; `rong` là nửa bề ngang thân. */
function Than({ rong, ngon }: { rong: number; ngon: number }) {
  const [t, p] = [50 - rong, 50 + rong]
  return (
    <>
      <path
        d={`M${t - 7} 79q6 -1 7 -9L${t + 0.5} ${ngon + 10}L${t - 8} ${ngon}h5L50 ${ngon + 7}L${p + 3} ${ngon}h5L${p - 0.5} ${ngon + 10}L${p} 70q1 8 7 9q-7 1.5 -${rong + 7} 0q-${rong} 1.5 -${rong + 7} 0z`}
        style={{ fill: pha('var(--mon-sinhhoc)', 68, 'var(--ink)') }}
      />
      <path d={`M${50 - rong * 0.3} ${ngon + 14}v8M${50 + rong * 0.4} ${ngon + 18}v7`} fill="none" strokeWidth="1.4" opacity="0.6" />
    </>
  )
}

/** Mặt cười to hơn, có má hồng, cho cây lớn. */
function MatTo({ x, y }: { x: number; y: number }) {
  return (
    <>
      <g stroke="none">
        <ellipse cx={x - 7} cy={y} rx="2.1" ry="2.7" fill="var(--ink)" />
        <ellipse cx={x + 7} cy={y} rx="2.1" ry="2.7" fill="var(--ink)" />
        <circle cx={x - 6.3} cy={y - 1} r="0.8" fill="var(--surface)" />
        <circle cx={x + 7.7} cy={y - 1} r="0.8" fill="var(--surface)" />
        <ellipse cx={x - 12} cy={y + 4} rx="2.8" ry="1.7" fill="var(--mon-tin)" opacity="0.55" />
        <ellipse cx={x + 12} cy={y + 4} rx="2.8" ry="1.7" fill="var(--mon-tin)" opacity="0.55" />
      </g>
      <path d={`M${x - 3.5} ${y + 3}q3.5 4 7 0`} fill="none" strokeWidth="2" />
    </>
  )
}

/** Bông hoa năm cánh nhỏ, viền mảnh. */
function Hoa({ x, y, r, canh, nhuy }: { x: number; y: number; r: number; canh: string; nhuy: string }) {
  return (
    <g strokeWidth="1">
      {[0, 72, 144, 216, 288].map((g) => (
        <ellipse key={g} cx={x} cy={y - r * 0.62} rx={r * 0.42} ry={r * 0.52} transform={`rotate(${g} ${x} ${y})`} fill={canh} />
      ))}
      <circle cx={x} cy={y} r={r * 0.32} fill={nhuy} stroke="none" />
    </g>
  )
}

function CayTo({ lop }: { lop: number }) {
  if (lop === 10) return <CayNon />
  return lop === 11 ? <CayHoa /> : <CayPhuong />
}

/** Lớp 10: cây non xanh mướt, có chú chim đậu và chú bướm. */
function CayNon() {
  return (
    <>
      <Than rong={3.5} ngon={46} />
      <Tan mau="var(--c-green)" cum={[[50, 20, 14], [36, 32, 12], [64, 32, 12], [50, 38, 14]]} />
      <MatTo x={50} y={31} />
      <path d="M71 19L60 13l2 6.5z" fill="var(--c-blue)" strokeWidth="2" />
      <path d="M85 10.5l6 2.2l-6 2.3z" fill="var(--c-yellow)" strokeWidth="1.6" />
      <path d="M69 18c1-5 6-6 9-7c2-5 9-4 9 2c0 7-4 12-10 12c-5 0-8-3-8-7z" fill="var(--c-blue)" strokeWidth="2" />
      <path d="M71 18.5c3-2 7-1.5 8 .5c-1.5 3-5.5 3.5-8-.5z" style={{ fill: pha('var(--c-blue)', 60, 'var(--surface)') }} strokeWidth="1.4" />
      <circle cx="83" cy="12.5" r="1.3" fill="var(--ink)" stroke="none" />
      <Buom x={17} y={46} mau="var(--c-yellow)" />
    </>
  )
}

/** Lớp 11: tán hoa hồng nở rộ, cánh hoa bay xuống. */
function CayHoa() {
  return (
    <>
      <Than rong={4.5} ngon={48} />
      <Tan
        mau={pha('var(--mon-tin)', 58, 'var(--surface)')}
        cum={[[50, 19, 14], [30, 27, 13], [70, 27, 13], [21, 40, 10], [79, 40, 10], [40, 42, 13], [60, 42, 13], [50, 33, 14]]}
      />
      {([[34, 16], [67, 16], [18, 32], [82, 33], [29, 46], [71, 46], [50, 11]] as const).map(([x, y]) => (
        <Hoa key={x} x={x} y={y} r={5} canh="var(--surface)" nhuy="var(--c-yellow)" />
      ))}
      <MatTo x={50} y={31} />
      <g strokeWidth="1" fill="var(--mon-tin)">
        {([[12, 57, 20], [27, 66, -30], [74, 62, 40], [90, 54, -15], [84, 72, 10]] as const).map(([x, y, g]) => (
          <ellipse key={x} cx={x} cy={y} rx="2.8" ry="1.7" transform={`rotate(${g} ${x} ${y})`} />
        ))}
      </g>
    </>
  )
}

/** Lớp 12: cây phượng nở đỏ rực trên nền lá xanh, đội mũ tốt nghiệp. */
function CayPhuong() {
  return (
    <>
      <Than rong={5.5} ngon={50} />
      <Tan mau="var(--c-green)" cum={[[24, 43, 10], [76, 43, 10], [50, 46, 11], [9, 43, 7], [91, 43, 7], [37, 46, 9], [63, 46, 9]]} />
      <Tan mau="var(--c-red)" cum={[[50, 28, 15], [30, 31, 12], [70, 31, 12], [15, 36, 8.5], [85, 36, 8.5]]} />
      {([[24, 31], [76, 31], [13, 37], [87, 37], [33, 42], [67, 42]] as const).map(([x, y]) => (
        <Hoa key={x} x={x} y={y} r={4.4} canh={pha('var(--c-red)', 45, 'var(--c-yellow)')} nhuy="var(--surface)" />
      ))}
      <MatTo x={50} y={33} />
      <path d="M39 15v6.5q11 5 22 0V15z" style={{ fill: pha('var(--c-purple)', 70, 'var(--ink)') }} />
      <path d="M50 4L74 12.5L50 21L26 12.5z" fill="var(--c-purple)" />
      <path d="M50 12.2L68 15.2V23" fill="none" stroke="var(--c-yellow)" strokeWidth="2" />
      <path d="M68 22l-2.4 6h4.8z" fill="var(--c-yellow)" strokeWidth="1.4" />
      <g strokeWidth="1" fill="var(--c-red)">
        {([[16, 62, 20], [30, 70, -30], [73, 66, 40], [88, 60, -15]] as const).map(([x, y, g]) => (
          <ellipse key={x} cx={x} cy={y} rx="2.6" ry="1.6" transform={`rotate(${g} ${x} ${y})`} />
        ))}
      </g>
    </>
  )
}
