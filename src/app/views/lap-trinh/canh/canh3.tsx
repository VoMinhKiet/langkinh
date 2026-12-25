import type { GiaTriXem } from '../../../models/lap-trinh/may/coSo.ts'
import { chu, daySo, so } from '../../../models/lap-trinh/chieu.ts'
import { Dat, Khung, Mat, Nguoi, T, type CanhProps } from './chung.tsx'
import { day, INK, TREN } from './nho.ts'

const Qua = ({ x, y, tao }: { x: number; y: number; tao?: boolean }) => <g className="lt-hien" stroke={INK} strokeWidth="2"><circle cx={x} cy={y} r="10" fill={tao ? 'var(--c-red)' : 'var(--cam-qua)'} /><path d={`M${x} ${y - 9}q0-6 6-7`} fill="none" strokeLinecap="round" /></g>
function Ly({ x, ml, mau, ten }: { x: number; ml: number | null; mau: string; ten: string }) {
  const h = ((ml ?? 0) / 400) * 62
  return (
    <g>
      <path d={`M${x - 24} 104h48l-5 68h-38z`} fill="var(--surface)" />
      <path className="lt-cao" d={`M${x - 19 - h * 0.073} ${172 - h}h${38 + h * 0.146}L${x + 19} 172h-38z`} fill={mau} />
      <path d={`M${x - 24} 104h48l-5 68h-38z`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <T x={x} y={96} co={15}>{ml === null ? '?' : `${ml} ml`}</T><T x={x} y={190} co={13}>{ten}</T>
    </g>
  )
}
export function MayEp({ c }: CanhProps) {
  const cam = so(c.bien.cam) ?? 0
  const tao = so(c.bien.tao) ?? 0
  const lc = so(c.bien.lycam)
  const lt = so(c.bien.lytao)
  const trong = (c.buoc?.khung.length ?? 1) > 1 && c.buoc?.loai !== 'gan' ? true : (c.buoc?.khung.length ?? 1) > 1
  const vao = c.buoc?.khung[c.buoc.khung.length - 1]?.bien.find((b) => /^so_?qua$/i.test(b.ten))
  return (
    <Khung nhan={`Máy ép nước. Cam ${lc ?? '?'} mililit, táo ${lt ?? '?'} mililit`}>
      <Dat y={174} mau="var(--go)" />
      {day(lc === null ? cam : 0).map((i) => <Qua key={i} x={22 + i * 22} y={30} />)}
      {day(lt === null ? tao : 0).map((i) => <Qua key={i} x={22 + i * 22} y={62} tao />)}
      <g className={trong ? 'lt-rung' : undefined}>
        <path d="M136 30h70l-14 34h-42z" fill="var(--sky)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="126" y="64" width="90" height="82" rx="14" fill="var(--c-green)" stroke={INK} strokeWidth="3" />
        <T x={171} y={96} co={18} mau={TREN}>ep( )</T><Mat mau={TREN} x={171} y={118} r={15} ngac={trong} />
        <path d="M150 146v28M192 146v28" stroke={INK} strokeWidth="6" /><path d="M216 122h16v14" fill="none" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      </g>
      {trong && vao && <T x={171} y={22} co={14}>nhận {so(vao.gt)} quả</T>}
      <Ly x={262} ml={lc} mau="var(--cam-qua)" ten="cam" /><Ly x={324} ml={lt} mau="var(--c-red)" ten="táo" />
    </Khung>
  )
}

export function BupBe({ c, nut }: CanhProps) {
  const n = so(c.bien.n) ?? +nut[0]
  const viec = c.ra.trim().split('\n').filter(Boolean).map((d) => d.split(' '))
  const mo = new Set<string>()
  const dong = new Set<string>()
  for (const [v, k] of viec) (v === 'Mo' ? mo : dong).add(k)
  const cuoi = viec[viec.length - 1]
  const cac = day(n).map((i) => n - i)
  const rong = cac.map((k) => 30 + k * 7)
  const tong = rong.reduce((a, b) => a + b, 0)
  const trai = (360 - tong) / 2
  return (
    <Khung nhan={cuoi ? `${cuoi[0] === 'Mo' ? 'Mở' : 'Đóng'} búp bê ${cuoi[1]}` : `${n} lớp búp bê`}>
      <Dat y={176} mau="var(--go)" />
      {cac.map((k, i) => {
        const w = rong[i] - 5
        const h = w * 1.55
        const cx = trai + rong.slice(0, i).reduce((a, b) => a + b, 0) + rong[i] / 2
        const thay = k === n || mo.has(String(k)) || mo.has(String(k + 1))
        const dangMo = mo.has(String(k)) && !dong.has(String(k))
        const noi = cuoi?.[1] === String(k)
        const g = 176 - h * 0.5
        return thay ? (
          <g key={k} className="lt-hien" stroke={INK} strokeWidth={noi ? 3.5 : 2} strokeLinejoin="round">
            <path d={`M${cx - w / 2} ${g}h${w}q3 ${h * 0.5} ${-w * 0.22} ${h * 0.5}h${-w * 0.56}q${-w * 0.25} 0 ${-w * 0.22} ${-h * 0.5}z`} fill={k % 2 ? 'var(--c-red)' : 'var(--c-purple)'} />
            <path d={`M${cx} ${g + h * 0.2}l${w * 0.1} ${w * 0.1}-${w * 0.1} ${w * 0.1}-${w * 0.1}-${w * 0.1}z`} fill="var(--c-yellow)" strokeWidth="1.5" />
            <g className="lt-di" style={{ transform: `translateY(${dangMo ? -26 : 0}px) rotate(${dangMo ? -7 : 0}deg)`, transformOrigin: `${cx}px ${g}px` }}>
              <path d={`M${cx - w / 2} ${g}q0 ${-h * 0.5} ${w / 2} ${-h * 0.5}t${w / 2} ${h * 0.5}z`} fill={k % 2 ? 'var(--c-red)' : 'var(--c-purple)'} />
              <circle cx={cx} cy={g - h * 0.22} r={w * 0.26} fill="var(--da-nguoi)" /><Mat x={cx} y={g - h * 0.21} r={w * 0.24} />
            </g>
            <text x={cx} y={193} fontSize="14" fontWeight="800" textAnchor="middle" fill={INK} stroke="none">{k}</text>
          </g>
        ) : <text key={k} x={cx} y={193} fontSize="14" fontWeight="800" textAnchor="middle" fill={INK} opacity=".3">{k}</text>
      })}
      <T x={180} y={24} co={18}>{cuoi ? (cuoi[0] === 'Mo' ? `Mở búp bê ${cuoi[1]}` : `Đóng búp bê ${cuoi[1]}`) : 'Bắt đầu'}</T>
      <T x={180} y={42} co={13} dam={false}>{`Số lần gọi đang chờ: ${mo.size - dong.size}`}</T>
    </Khung>
  )
}

export function DoanTau({ c }: CanhProps) {
  const toa = daySo(c.bien.toa) ?? []
  const s = so(c.bien.so)
  const dong = so(c.bien.dong)
  const i = so(c.bien.i)
  return (
    <Khung nhan={`Đoàn tàu năm toa, số khách: ${toa.join(', ')}`}>
      <Dat y={164} /><path d="M0 164H360M0 172H360" stroke={INK} strokeWidth="3" />{day(19).map((k) => <path key={k} d={`M${k * 20 + 4} 160v16`} stroke="var(--go)" strokeWidth="5" />)}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round"><path d="M6 150V100h14V84h16v16h20v50z" fill="var(--c-red)" /><path d="M22 84q-6-14 4-20" fill="none" strokeDasharray="1 7" strokeLinecap="round" strokeWidth="7" opacity=".5" /><Mat mau={TREN} x={34} y={122} r={13} />{[18, 44].map((x) => <circle key={x} cx={x} cy="154" r="9" fill="var(--surface)" />)}</g>
      {toa.map((n, k) => {
        const x = 64 + k * 58
        const max = dong === k && c.xong
        return (
          <g key={k} stroke={INK} strokeWidth="2.5">
            <path d={`M${x - 8} 146h10`} strokeWidth="4" />
            <rect x={x} y="92" width="52" height="56" rx="7" fill={max ? 'var(--c-yellow)' : 'var(--c-blue)'} strokeWidth={k === s || max ? 4 : 2.5} />
            <rect x={x + 6} y="98" width="40" height="18" rx="4" fill="var(--sky)" />
            {day(Math.min(4, Math.ceil(n / 15))).map((g) => <circle key={g} cx={x + 12 + g * 9.5} cy="110" r="4.5" fill="var(--da-nguoi)" strokeWidth="1.5" />)}
            <text x={x + 26} y="139" fontSize="19" fontWeight="800" textAnchor="middle" fill={max ? TREN : 'var(--on-accent-canh)'} stroke="none">{n}</text>
            <circle cx={x + 13} cy="154" r="8" fill="var(--surface)" /><circle cx={x + 39} cy="154" r="8" fill="var(--surface)" />
            <text x={x + 26} y="192" fontSize="15" fontWeight="800" textAnchor="middle" fill={INK} stroke="none">{k}</text>
            {i === k && !c.xong && <path d={`M${x + 26} 86l-7-11h14z`} fill="var(--c-green)" />}
            {max && <path d={`M${x + 12} 86l-2-17 9 7 7-12 7 12 9-7-2 17z`} fill="var(--c-yellow)" strokeWidth="2" />}
          </g>
        )
      })}
      <T x={190} y={24} co={16}>{c.xong && dong !== null ? `Toa ${dong} đông nhất: ${toa[dong]} người` : i !== null ? `Đang xem toa i = ${i}` : s !== null ? `Khách lên toa ${s}` : 'Năm toa tàu'}</T>
      {i === null && s !== null && toa.length > 0 && <Nguoi x={90 + s * 58} y={86} cao={44} ao="var(--c-green)" />}
    </Khung>
  )
}

export function TranhDiem({ c }: CanhProps) {
  const b = c.bien.tranh
  const hang = b?.k === 'mang' ? b.o.map((h) => daySo(h.gt) ?? []) : []
  const h = so(c.bien.hang)
  const t = so(c.bien.cot)
  const i = so(c.bien.i)
  const j = so(c.bien.j)
  const u = 33
  return (
    <Khung nhan="Tranh điểm ảnh năm nhân năm">
      <rect x="22" y="8" width={u * 5 + 20} height={u * 5 + 20} rx="8" fill="var(--go)" stroke={INK} strokeWidth="2.5" />
      {hang.map((d, y) => d.map((v, x) => <rect key={`${y}${x}`} x={32 + x * u} y={18 + y * u} width={u} height={u} fill={v ? 'var(--c-red)' : 'var(--surface)'} stroke={INK} strokeWidth="1.5" />))}
      {hang.map((d, y) => d.map((v, x) => <text key={`c${y}${x}`} x={32 + x * u + u / 2} y={18 + y * u + u / 2 + 5} fontSize="14" fontWeight="700" textAnchor="middle" fill={v ? 'var(--on-accent-canh)' : INK} opacity={v ? 1 : 0.5}>{v}</text>))}
      {h !== null && t !== null && <rect x={32 + t * u} y={18 + h * u} width={u} height={u} fill="none" stroke="var(--c-blue)" strokeWidth="5" />}
      {!c.xong && i !== null && j !== null && i < 5 && j < 5 && <rect x={35 + j * u} y={21 + i * u} width={u - 6} height={u - 6} fill="none" stroke="var(--c-yellow)" strokeWidth="4" />}
      <T x={286} y={56} co={15} dam={false}>Lật ô</T><T x={286} y={80} co={18}>{h === null ? '?' : `[${h}][${t ?? '?'}]`}</T>
      <T x={286} y={120} co={15} dam={false}>Số ô đã tô</T><T x={286} y={154} co={32}>{so(c.bien.dem) ?? '?'}</T>
    </Khung>
  )
}

/** Python và Java để mỗi phòng là một mảng một phần tử, C++ để thẳng số. */
const thuTrong = (g: GiaTriXem | undefined): number[] => (g?.k === 'mang' ? g.o.map((o) => (o.gt.k === 'mang' ? so(o.gt.o[0]?.gt) : so(o.gt)) ?? 0) : [])
export function PhongTro({ c }: CanhProps) {
  const phong = thuTrong(c.bien.phong)
  const s = so(c.bien.so)
  const coP = c.bien.p !== undefined && s !== null
  const x = (k: number) => 64 + k * 116
  return (
    <Khung nhan={`Ba phòng có ${phong.join(', ')} lá thư`}>
      <Dat y={150} />
      {phong.map((n, k) => (
        <g key={k} stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <path d={`M${x(k) - 46} 74L${x(k)} 34L${x(k) + 46} 74z`} fill={coP && s === k ? 'var(--c-yellow)' : 'var(--c-red)'} /><rect x={x(k) - 38} y="74" width="76" height="76" fill="var(--surface)" />
          <rect x={x(k) - 28} y="104" width="22" height="46" rx="3" fill="var(--go)" /><rect x={x(k) + 4} y="104" width="28" height="22" rx="3" fill="var(--c-blue)" />
          <text x={x(k) + 18} y="121" fontSize="16" fontWeight="800" textAnchor="middle" fill="var(--on-accent-canh)" stroke="none">{n}</text>
          <text x={x(k)} y="94" fontSize="14" fontWeight="800" textAnchor="middle" fill={INK} stroke="none">phòng {k}</text>
          <text x={x(k) + 18} y="140" fontSize="12" fontWeight="600" textAnchor="middle" fill={INK} stroke="none">thư</text>
        </g>
      ))}
      <g className="lt-di" style={{ transform: `translateX(${coP ? x(s) - 30 : 20}px)` }}>
        <Nguoi x={0} y={196} cao={58} ao="var(--c-green)" />
        <rect x="16" y="160" width="42" height="26" rx="4" fill="var(--surface)" stroke={INK} strokeWidth="2" /><T x={37} y={178} co={15}>{coP ? `p: ${s}` : 'p'}</T>
        {coP && <path d="M30 158V152" stroke={INK} strokeWidth="3" />}
      </g>
      <T x={180} y={20} co={15}>{c.xong ? 'Thư đã vào đúng phòng' : coP ? `p chỉ tới phòng ${s}` : 'Mảnh giấy p chưa ghi địa chỉ'}</T>
    </Khung>
  )
}

const truong = (g: GiaTriXem | undefined, ten: string): number | null => (g?.k === 'ban-ghi' ? so(g.o.find((o) => o.ten === ten)?.gt) : null)
export function TheNhanVat({ c }: CanhProps) {
  // Lúc thẻ đang được điền trong hàm tạo thì chưa có tên biến ngoài, nhìn vào chính thẻ đó.
  const dien = c.bien.self ?? c.bien.this
  const tenThe = dien?.k === 'ban-ghi' ? (chu(dien.o.find((o) => o.ten === 'ten')?.gt) || (chu(c.bien.ten) ?? '')) : ''
  const rong = c.bien.rong ?? (/^R/.test(tenThe) ? dien : undefined)
  const hs = c.bien.hiepsi ?? (/^H/.test(tenThe) ? dien : undefined)
  const mau = truong(rong, 'mau')
  const danh = /^\s*rong\.mau (đổi|-)/.test((c.buoc?.loi ?? '').replace(/`/g, '')) && c.buoc?.loai === 'gan' && (c.buoc.tinh?.[0] ?? '').includes('-')
  const the = (x: number, ten: string, m: number | null, day_: number, suc: number | null) => (
    <g><rect x={x} y="6" width="146" height="62" rx="10" fill="var(--surface)" stroke={INK} strokeWidth="2.5" /><T x={x + 73} y={24} co={15}>{ten}</T>
      <rect x={x + 10} y="31" width="126" height="13" rx="6" fill="var(--bg)" stroke={INK} strokeWidth="1.5" /><rect className="lt-cao" x={x + 11} y="32" width={(Math.max(0, m ?? 0) / day_) * 124} height="11" rx="5" fill="var(--c-red)" />
      <T x={x + 73} y={60} co={13} dam={false}>{m === null ? 'chưa có thẻ' : `máu ${m}, sức ${suc ?? '?'}`}</T></g>
  )
  const chet = mau !== null && mau <= 0
  return (
    <Khung nhan={`Hiệp sĩ đánh rồng, máu của rồng còn ${mau ?? '?'}`}>
      <Dat y={178} />
      {the(10, 'Hiệp sĩ', truong(hs, 'mau'), 50, truong(hs, 'suc'))}{the(204, 'Rồng', mau, 100, truong(rong, 'suc'))}
      <g className="lt-di" opacity={hs ? 1 : 0.25} style={{ transform: `translateX(${danh ? 52 : 0}px)` }}>
        <Nguoi x={92} y={184} cao={82} ao="var(--grid)" /><path d="M76 118a17 17 0 0 1 33 0l-4 2q-12-6-25 0z" fill="var(--grid)" stroke={INK} strokeWidth="2" /><path d="M92 101q8-14 18-4" fill="none" stroke="var(--c-red)" strokeWidth="5" strokeLinecap="round" />
        <g className="lt-di" style={{ transform: `rotate(${danh ? 38 : 0}deg)`, transformOrigin: '112px 152px' }}><path d="M112 152L142 108" stroke={INK} strokeWidth="8" strokeLinecap="round" /><path d="M116 146L141 110" stroke="var(--surface)" strokeWidth="4" strokeLinecap="round" /><path d="M108 140l16 12" stroke="var(--go)" strokeWidth="6" strokeLinecap="round" /></g>
      </g>
      <g opacity={rong ? 1 : 0.25} className={danh ? 'lt-rung' : undefined} style={{ transform: chet ? 'rotate(80deg)' : undefined, transformOrigin: '270px 176px' }} stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M318 172q36 2 30-30q-6 16-26 12z" fill="var(--c-green)" /><path d="M286 124q34-40 52-16q-22 4-30 32z" fill="var(--c-purple)" />
        <path d="M232 178q-6-48 26-52q-24-2-26-24q22-22 48-8q12 8 8 28q42 12 36 56z" fill="var(--c-green)" /><path d="M250 178q-4-36 18-40q22 6 24 40z" fill="var(--c-yellow)" />
        <path d="M262 92l2-14 9 13M278 96l8-11 3 16" fill="var(--c-yellow)" /><Mat mau={TREN} x={256} y={106} r={15} vui={!danh && !chet} ngac={chet} />
      </g>
      {danh && <T x={214} y={96} co={20} mau="var(--c-red)">{`-${truong(hs, 'suc') ?? ''}`}</T>}
      {chet && c.xong && <T x={164} y={96} co={18}>Thắng rồi!</T>}
    </Khung>
  )
}
