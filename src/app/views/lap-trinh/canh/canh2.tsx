import { chu, so } from '../../../models/lap-trinh/chieu.ts'
import { Dat, Khung, Mat, Nguoi, T, type CanhProps } from './chung.tsx'
import { day, INK, tien, TREN } from './nho.ts'

export function ManhVuon({ c }: CanhProps) {
  const d = so(c.bien.dai) ?? 0
  const r = so(c.bien.rong) ?? 0
  const u = 21
  const x = 190 - (d * u) / 2 - 40
  const y = 100 - (r * u) / 2
  const cv = so(c.bien.chuvi)
  const cay = so(c.bien.socay)
  const rao = so(c.bien.tienrao)
  return (
    <Khung nhan={`Mảnh vườn ${d} nhân ${r} mét`}>
      <rect width="360" height="200" fill="var(--ground)" opacity=".45" />
      {d > 0 && r > 0 && (
        <g>
          <rect x={x} y={y} width={d * u} height={r * u} fill="var(--dat)" stroke={INK} strokeWidth="1.5" />
          {day(d * r).map((i) => { const cx = x + (i % d) * u + u / 2; const cy = y + Math.floor(i / d) * u + u / 2; return <g key={i}><rect x={cx - u / 2} y={cy - u / 2} width={u} height={u} fill="none" stroke={INK} strokeOpacity=".25" />{so(c.bien.dientich) !== null && <path d={`M${cx} ${cy + 6}V${cy - 1}M${cx} ${cy + 1}q-7 0-6-7q6 0 6 7q0-7 6-8q1 7-6 8`} fill="var(--c-green)" stroke={INK} strokeWidth="1.2" className="lt-hien" />}</g> })}
          {cv !== null && <rect x={x - 5} y={y - 5} width={d * u + 10} height={r * u + 10} fill="none" stroke="var(--go)" strokeWidth="6" strokeDasharray="4 3" />}
          <T x={x + (d * u) / 2} y={y - 12} co={14}>{d} m</T><T x={x - 24} y={y + (r * u) / 2 + 5} co={14}>{r} m</T>
        </g>
      )}
      <g><rect x="272" y="22" width="80" height="156" rx="10" fill="var(--surface)" stroke={INK} strokeWidth="2" />
        {([['Chu vi', cv, ' m'], ['Diện tích', so(c.bien.dientich), ' m²'], ['Tiền rào', rao, 'k'], ['Cây rau', cay, '']] as const).map(([a, b, dv], i) => <g key={a}><T x={312} y={42 + i * 38} co={12} dam={false}>{a}</T><T x={312} y={60 + i * 38} co={16}>{b === null ? '?' : `${tien(b)}${dv}`}</T></g>)}
      </g>
    </Khung>
  )
}

export function TuoiCay({ c, nut }: CanhProps) {
  const am = so(c.bien.doam) ?? +nut[0]
  const viec = chu(c.bien.viec) || null
  const kho = am < 40
  const ung = am > 80
  return (
    <Khung nhan={`Độ ẩm đất ${am} phần trăm, ${viec ?? 'đang đo'}`}>
      <rect width="360" height="200" fill="var(--sky)" opacity=".5" />
      <circle cx="316" cy="36" r="19" fill="var(--c-yellow)" stroke={INK} strokeWidth="2" />
      <path d="M0 140H360V200H0z" fill="var(--dat)" /><path d="M0 140H360V200H0z" fill="var(--c-blue)" opacity={am / 180} /><path d="M0 140H360" stroke={INK} strokeWidth="2" />
      {kho && <path d="M60 148l12 14-6 14M150 146l-10 16 8 12M262 148l10 12-8 18" fill="none" stroke={INK} strokeWidth="2" />}
      {ung && viec !== 'thoat nuoc' && <path d="M20 140q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v8H20z" fill="var(--c-blue)" opacity=".7" />}
      <g transform={`rotate(${kho && viec !== 'tuoi' ? 14 : 0} 180 140)`} className="lt-di" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M180 142V74" stroke="var(--c-green)" strokeWidth="7" /><path d="M180 118q-34 4-38-22q32-2 38 22zM180 104q34 4 38-22q-32-2-38 22z" fill="var(--c-green)" />
        {day(6).map((i) => <circle key={i} cx={180 + Math.cos((i * Math.PI) / 3) * 17} cy={58 + Math.sin((i * Math.PI) / 3) * 17} r="10" fill="var(--c-red)" />)}
        <circle cx="180" cy="58" r="14" fill="var(--c-yellow)" /><Mat mau={TREN} x={180} y={57} r={12} vui={viec === 'de yen' || viec === 'tuoi'} />
      </g>
      <path d="M0 26H72a14 14 0 0 1 14 14V54H66V46H0z" fill="var(--grid)" stroke={INK} strokeWidth="2.5" /><path d="M38 26V12M26 12H50" stroke="var(--c-red)" strokeWidth="6" strokeLinecap="round" />
      {viec === 'tuoi' && day(7).map((i) => <path key={i} className="lt-giot" style={{ animationDelay: `${i * 0.13}s` }} d={`M${70 + (i % 3) * 8 + i * 9} ${64 + i * 8}q-5 9 0 11t0-11z`} fill="var(--c-blue)" stroke={INK} strokeWidth="1.2" />)}
      {viec === 'thoat nuoc' && <g><path d="M282 140h40v22h38" fill="none" stroke={INK} strokeWidth="20" /><path d="M282 146h40v16h38" fill="none" stroke="var(--c-blue)" strokeWidth="13" /></g>}
      <rect x="240" y="66" width="104" height="54" rx="10" fill="var(--surface)" stroke={INK} strokeWidth="2.5" /><path d="M262 120V158" stroke={INK} strokeWidth="4" />
      <T x={292} y={88} co={17}>{am}%</T><T x={292} y={109} co={13}>{viec === 'tuoi' ? 'Đang tưới' : viec === 'thoat nuoc' ? 'Thoát nước' : viec === 'de yen' ? 'Vừa đủ' : 'Đang đo'}</T>
    </Khung>
  )
}

const MON = [['1', 'Suối', 'var(--c-blue)'], ['2', 'Chanh', 'var(--c-yellow)'], ['3', 'Sữa', 'var(--surface)']] as const
const Chai = ({ x, y, mau }: { x: number; y: number; mau: string }) => <path d={`M${x - 5} ${y - 38}h10v7q7 4 7 11v20h-24v-20q0-7 7-11z`} fill={mau} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
export function MayBanNuoc({ c }: CanhProps) {
  const phim = so(c.bien.phim)
  const gia = so(c.bien.gia)
  const mon = chu(c.bien.mon) || null
  const co = phim !== null && phim <= 3
  const ra = mon !== null && gia !== null
  return (
    <Khung nhan={ra ? `Máy bán nước đưa ra: ${mon}, giá ${gia} nghìn` : 'Máy bán nước'}>
      <Dat />
      <rect x="72" y="8" width="216" height="170" rx="12" fill="var(--c-red)" stroke={INK} strokeWidth="3" />
      <rect x="86" y="20" width="128" height="96" rx="6" fill="var(--sky)" stroke={INK} strokeWidth="2.5" />
      {MON.map(([k, ten, mau], i) => <g key={k} opacity={phim !== null && String(phim) !== k ? 0.45 : 1}><Chai x={108 + i * 42} y={78} mau={mau} /><T x={108 + i * 42} y={94} co={14}>{k}</T><T x={108 + i * 42} y={109} co={11.5}>{ten}</T></g>)}
      <rect x="224" y="20" width="52" height="30" rx="5" fill="var(--bong-toi)" stroke={INK} strokeWidth="2" /><T x={250} y={41} co={16} mau="var(--c-yellow)">{gia === null ? '-' : gia ? `${gia}k` : 'TRẢ'}</T>
      {day(4).map((i) => <g key={i}><rect x={226 + (i % 2) * 26} y={58 + Math.floor(i / 2) * 26} width="22" height="22" rx="5" fill={phim === i + 1 ? 'var(--c-yellow)' : 'var(--surface)'} stroke={INK} strokeWidth="2" /><T x={237 + (i % 2) * 26} y={74 + Math.floor(i / 2) * 26} co={14}>{i + 1}</T></g>)}
      <rect x="92" y="128" width="116" height="40" rx="6" fill="var(--bong-toi)" stroke={INK} strokeWidth="2.5" />
      {ra && co && <g className="lt-roi" transform="rotate(90 150 148)"><Chai x={150} y={167} mau={MON[phim - 1][2]} /></g>}
      <rect x="228" y="124" width="44" height="26" rx="5" fill="var(--bong-toi)" stroke={INK} strokeWidth="2" />
      {ra && !co && <g className="lt-roi">{day(3).map((i) => <circle key={i} cx={239 + i * 11} cy="140" r="8" fill="var(--c-yellow)" stroke={INK} strokeWidth="2" />)}</g>}
      <Nguoi x={326} y={188} cao={84} ao="var(--c-green)" vui={!ra || co} ngac={ra && !co} />
      {ra && <T x={38} y={70} co={12.5}>{co ? 'Có nước!' : 'Hết món'}</T>}
    </Khung>
  )
}

export function SacPin({ c }: CanhProps) {
  const pin = so(c.bien.pin) ?? 0
  const phut = so(c.bien.phut) ?? 0
  const day_ = pin >= 100
  const cao = (Math.min(100, pin) / 100) * 118
  return (
    <Khung nhan={`Pin ${pin} phần trăm sau ${phut} phút`}>
      <Dat y={182} mau="var(--go)" />
      <rect x="20" y="52" width="58" height="70" rx="8" fill="var(--surface)" stroke={INK} strokeWidth="2.5" /><path d="M40 74v10M58 74v10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M49 94q0 80 60 78t44-2" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="126" y="10" width="92" height="164" rx="14" fill="var(--bong-toi)" stroke={INK} strokeWidth="3" />
      <rect x="138" y="28" width="68" height="126" rx="6" fill="var(--surface)" stroke={INK} strokeWidth="2" />
      <rect x="142" y={150 - cao} width="60" height={cao} rx="4" fill={pin < 30 ? 'var(--c-red)' : pin < 70 ? 'var(--c-yellow)' : 'var(--c-green)'} className="lt-cao" />
      <T x={172} y={98} co={22} mau={pin > 45 ? TREN : undefined}>{pin}%</T>
      {!day_ && <path d="M176 38l-14 22h10l-4 16 16-22h-11z" fill="var(--c-yellow)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />}
      {day_ && <Mat mau={TREN} x={172} y={122} r={15} />}
      <circle cx="288" cy="72" r="46" fill="var(--surface)" stroke={INK} strokeWidth="3" />
      <path d="M288 32v6M288 106v6M248 72h6M322 72h6" stroke={INK} strokeWidth="3" /><path d="M288 72V42" stroke="var(--c-red)" strokeWidth="4" strokeLinecap="round" className="lt-kim" style={{ transform: `rotate(${phut * 6}deg)`, transformOrigin: '288px 72px' }} />
      <circle cx="288" cy="72" r="4" fill={INK} /><T x={288} y={142} co={20}>{phut} phút</T><T x={288} y={162} co={13} dam={false}>{day_ ? 'Đầy rồi, rút sạc' : 'Đang sạc'}</T>
    </Khung>
  )
}

export function XauHat({ c }: CanhProps) {
  const hat = c.ra.split('\n').filter((d) => /^(Do|Vang)$/.test(d.trim())).map((d) => d.trim())
  const n = so(c.bien.sohat) ?? 0
  const i = so(c.bien.i)
  const cho = (k: number) => { const g = -Math.PI / 2 + ((k + 0.5) / Math.max(n, 1)) * Math.PI * 2; return [180 + Math.cos(g) * 128, 100 + Math.sin(g) * 76] }
  return (
    <Khung nhan={`Vòng tay đã xâu ${hat.length} trên ${n} hạt`}>
      <ellipse cx="180" cy="100" rx="128" ry="76" fill="none" stroke={INK} strokeWidth="3" />
      {day(n).map((k) => { const [x, y] = cho(k); return hat[k] ? <g key={k} className="lt-hien"><circle cx={x} cy={y} r="14" fill={hat[k] === 'Do' ? 'var(--c-red)' : 'var(--c-yellow)'} stroke={INK} strokeWidth="2.5" />{hat[k] === 'Do' && <path d={`M${x} ${y - 7}l2 5h5l-4 3.5 1.5 5-4.5-3-4.5 3 1.5-5-4-3.500h5z`} fill="var(--c-yellow)" stroke={INK} strokeWidth=".8" />}</g> : <circle key={k} cx={x} cy={y} r="12" fill="var(--surface)" stroke={INK} strokeDasharray="4 4" strokeWidth="1.5" /> })}
      <T x={180} y={88} co={15} dam={false}>{c.xong ? 'Xâu xong' : i !== null && i <= n ? `Hạt thứ i = ${i}` : 'Chuẩn bị'}</T>
      <T x={180} y={116} co={22}>{so(c.bien.do) ?? so(c.bien.hatdo) ?? 0} hạt đỏ</T>
    </Khung>
  )
}

export function GheRap({ c }: CanhProps) {
  const hang = so(c.bien.hang) ?? 0
  const cot = so(c.bien.cot) ?? 0
  const da = c.ra.split('\n')
  const w = 34
  const x0 = 180 - (cot * w) / 2
  return (
    <Khung nhan={`Rạp ${hang} hàng, mỗi hàng ${cot} ghế`}>
      <rect width="360" height="200" fill="var(--c-purple)" opacity=".18" />
      <path d="M70 12Q180 2 290 12L280 34Q180 26 80 34z" fill="var(--surface)" stroke={INK} strokeWidth="2.5" /><T x={180} y={26} co={12}>màn ảnh</T>
      {day(hang).map((h) => (
        <g key={h}>
          <T x={x0 - 20} y={66 + h * 31} co={13}>{h + 1}</T>
          {day(cot).map((g) => {
            const x = x0 + g * w + 3
            const y = 46 + h * 31
            const k = da[h]?.[g]
            return k ? <g key={g} className="lt-hien" stroke={INK} strokeWidth="2" strokeLinejoin="round"><path d={`M${x + 3} ${y + 18}V${y + 5}q0-5 5-5h12q5 0 5 5v13z`} fill={k === 'D' ? 'var(--c-red)' : 'var(--c-blue)'} /><path d={`M${x} ${y + 13}h28v11h-28z`} fill={k === 'D' ? 'var(--c-red)' : 'var(--c-blue)'} />{k === 'D' && <path d={`M${x + 14} ${y + 13}c-7-5-4-9 0-6c4-3 7 1 0 6z`} fill="var(--c-yellow)" strokeWidth="1" />}</g> : <rect key={g} x={x + 1} y={y + 2} width="26" height="21" rx="5" fill="none" stroke={INK} strokeOpacity=".35" strokeDasharray="4 4" />
          })}
        </g>
      ))}
    </Khung>
  )
}
