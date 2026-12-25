import { chu, dungSai, so } from '../../../models/lap-trinh/chieu.ts'
import { Dat, Khung, Nguoi, Noi, T, type CanhProps } from './chung.tsx'
import { day, INK, tien, TREN } from './nho.ts'

const LyTraSua = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="2" strokeLinejoin="round" className="lt-hien">
    <path d="M3 -42L7 -26" stroke="var(--c-red)" strokeWidth="4" strokeLinecap="round" />
    <path d="M-10 -28H12L9 0H-7z" fill="var(--tra-sua)" /><path d="M-12 -28q13 -10 26 0z" fill="var(--surface)" />
    <path d="M-4 -5v.01M1 -4v.01M6 -5v.01M-1 -10v.01M4 -10v.01" strokeWidth="4" strokeLinecap="round" />
  </g>
)

export function QuayNuoc({ c }: CanhProps) {
  const n = so(c.bien.soly) ?? 0
  const dong = c.ra.trim().split('\n').filter(Boolean)
  return (
    <Khung nhan={`Quầy trà sữa, ${n} ly trên quầy`}>
      <Dat />
      <rect x="30" y="46" width="190" height="126" fill="var(--sky)" stroke={INK} strokeWidth="2" />
      <Nguoi x={78} y={168} cao={92} ao="var(--c-green)" toc={1} />
      <rect x="22" y="126" width="206" height="46" rx="4" fill="var(--go)" stroke={INK} strokeWidth="2" />
      {day(n).map((i) => <LyTraSua key={i} x={118 + i * 25} y={126} />)}
      {day(7).map((i) => <path key={i} d={`M${20 + i * 30} 30h30v18a15 12 0 0 1-30 0z`} fill={i % 2 ? 'var(--surface)' : 'var(--c-red)'} stroke={INK} strokeWidth="2" />)}
      <T x={125} y={155} co={17} mau="var(--chu-go)">TRÀ SỮA</T>
      <Nguoi x={318} y={186} cao={70} ao="var(--c-purple)" />
      {chu(c.bien.ten) !== null && <T x={318} y={108} co={13}>{chu(c.bien.ten)}</T>}
      {dong.length > 0 && <Noi x={196} y={6} w={158} h={18 + dong.length * 20} duoi="trai">{dong.map((d, i) => <T key={i} x={275} y={26 + i * 20} co={13.5}>{d}</T>)}</Noi>}
    </Khung>
  )
}

export function TheHocSinh({ c }: CanhProps) {
  const cao = so(c.bien.cao)
  const doan = dungSai(c.bien.doanvien)
  const o = (y: number, ten: string, gt: string, kieu: string) => (
    <g key={ten}><T x={146} y={y} co={12.5} giua={false} dam={false}>{ten}</T><rect x="206" y={y - 16} width="96" height="23" rx="6" fill="var(--c-yellow)" fillOpacity=".35" stroke={INK} strokeWidth="1.5" /><T x={254} y={y} co={15}>{gt}</T><T x={307} y={y} co={12} giua={false} dam={false}>{kieu}</T></g>
  )
  return (
    <Khung nhan="Thẻ học sinh">
      <rect x="12" y="10" width="336" height="180" rx="14" fill="var(--surface)" stroke={INK} strokeWidth="3" />
      <path d="M12 42V24a14 14 0 0 1 14-14H334a14 14 0 0 1 14 14V42z" fill="var(--c-blue)" stroke={INK} strokeWidth="3" />
      <T x={180} y={32} co={16} mau="var(--surface)">THẺ HỌC SINH</T>
      <rect x="30" y="56" width="98" height="118" rx="8" fill="var(--sky)" stroke={INK} strokeWidth="2" />
      <path d="M38 64V168M38 64h7M38 90h5M38 116h7M38 142h5M38 168h7" stroke={INK} strokeWidth="1.5" />
      <Nguoi x={84} y={168} cao={cao === null ? 62 : 30 + (cao - 1.2) * 95} ao="var(--c-red)" toc={0} style={{ transition: 'all .3s' }} />
      {[['Tên', chu(c.bien.ten) ?? '', 'chữ'], ['Tuổi', String(so(c.bien.tuoi) ?? ''), 'số'], ['Cao', cao === null ? '' : `${String(cao).replace('.', ',')} m`, 'số']].map(([a, b, k], i) => o(76 + i * 28, a, b, k))}
      <g>
        <T x={146} y={163} co={12.5} giua={false} dam={false}>Đủ 16 tuổi?</T>
        <rect x="228" y="144" width="74" height="28" rx="14" fill={doan === null ? 'var(--surface)' : doan ? 'var(--c-green)' : 'var(--c-red)'} stroke={INK} strokeWidth="2" />
        <T x={265} y={163} co={15} mau={doan === null ? INK : 'var(--bg)'}>{doan === null ? '?' : doan ? 'Đúng' : 'Sai'}</T>
      </g>
    </Khung>
  )
}

export function HoaDon({ c }: CanhProps) {
  const n = so(c.bien.soly)
  const gia = so(c.bien.gia)
  const phi = so(c.bien.phigiao)
  const tong = so(c.bien.tien)
  return (
    <Khung nhan={`Hóa đơn ${n ?? 0} ly trà sữa, tổng ${tien(tong)} đồng`}>
      <Dat y={176} mau="var(--go)" />
      {day(n ?? 0).map((i) => <LyTraSua key={i} x={40 + (i % 3) * 38} y={i < 3 ? 176 : 122} s={1.12} />)}
      {(n ?? 0) > 3 && <path d="M18 124H146" stroke={INK} strokeWidth="4" />}
      <path d="M176 8H344V186l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8z" fill="var(--surface)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <T x={260} y={32} co={16}>HÓA ĐƠN</T>
      <path d="M190 42H330M190 118H330" stroke={INK} strokeWidth="1.5" strokeDasharray="4 4" />
      {[['Giá 1 ly', tien(gia)], ['Số ly', n === null ? '?' : `× ${n}`], ['Phí giao', `+ ${tien(phi)}`]].map(([a, b], i) => <g key={a}><T x={190} y={62 + i * 23} co={14} giua={false} dam={false}>{a}</T><text x="330" y={62 + i * 23} fontSize="14" fontWeight="800" textAnchor="end" fill={INK}>{b}</text></g>)}
      <T x={190} y={144} co={15} giua={false}>Tổng</T>
      <text x="330" y="146" fontSize="20" fontWeight="800" textAnchor="end" fill="var(--c-tong)">{tien(tong)} đ</text>
    </Khung>
  )
}

const MAU_KEO = ['var(--c-red)', 'var(--c-yellow)', 'var(--c-green)', 'var(--c-blue)', 'var(--c-purple)']
const Keo = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <g className="lt-di" style={{ transform: `translate(${x}px, ${y}px)` }} stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
    <path d="M-6 0l-6-4v8zM6 0l6-4v8z" fill="var(--surface)" /><circle r="6.5" fill={MAU_KEO[i % 5]} />
  </g>
)
export function ChiaKeo({ c }: CanhProps) {
  const keo = so(c.bien.keo) ?? 0
  const ban = so(c.bien.ban) ?? 0
  const moi = so(c.bien.moiban)
  const thua = so(c.bien.thua)
  const rong = ban ? 270 / ban : 270
  const chia = moi !== null
  const cot = Math.max(1, Math.min(4, Math.floor(rong / 26)))
  return (
    <Khung nhan={chia ? `Mỗi bạn ${moi} cái kẹo, thừa ${thua ?? '?'} cái` : `${keo} cái kẹo`}>
      <Dat y={186} />
      {day(ban).map((i) => <Nguoi key={i} x={14 + rong * (i + 0.5)} y={190} cao={58} ao={MAU_KEO[(i + 3) % 5]} toc={i} vui={!chia || moi > 0} />)}
      <g><path d="M288 150h62l-8 34h-46z" fill="var(--sky)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /><T x={319} y={172} co={13}>{chia ? `thừa ${thua ?? '?'}` : 'túi kẹo'}</T></g>
      {day(keo).map((i) => {
        if (!chia || !ban) return <Keo key={i} i={i} x={40 + (i % 12) * 25.5} y={40 + Math.floor(i / 12) * 24} />
        const nguoi = Math.floor(i / Math.max(1, moi))
        if (moi > 0 && nguoi < ban && i < moi * ban) {
          const k = i % moi
          return <Keo key={i} i={i} x={14 + rong * (nguoi + 0.5) + ((k % cot) - (Math.min(cot, moi) - 1) / 2) * 26} y={118 - Math.floor(k / cot) * 17} />
        }
        const k = i - moi * ban
        return <Keo key={i} i={i} x={305 + (k % 2) * 27} y={138 - Math.floor(k / 2) * 17} />
      })}
      {chia && <T x={148} y={16} co={15}>{`${keo} : ${ban} = ${moi}${thua === null ? '' : `, dư ${thua}`}`}</T>}
    </Khung>
  )
}

export function HeoDat({ c }: CanhProps) {
  const heo = so(c.bien.heo) ?? 0
  const dong = c.buoc?.tinh?.[0] ?? ''
  const viec = dong.includes('*') ? 'Mẹ thưởng gấp đôi' : dong.includes('+') ? 'Bỏ thêm vào' : dong.includes('-') ? 'Mua sổ' : c.xong ? 'Còn lại trong heo' : 'Có sẵn'
  const cao = Math.min(1, heo / 300) * 86
  return (
    <Khung nhan={`Ống heo có ${heo} nghìn`}>
      <Dat />
      <defs><clipPath id="lt-heo"><ellipse cx="176" cy="112" rx="84" ry="56" /></clipPath></defs>
      <path d="M118 150v24h20v-14M212 160v14h20v-26" fill="var(--heo)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="176" cy="112" rx="84" ry="56" fill="var(--heo)" />
      <rect x="90" y={168 - cao} width="172" height={cao} fill="var(--c-yellow)" clipPath="url(#lt-heo)" className="lt-cao" />
      <ellipse cx="176" cy="112" rx="84" ry="56" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M222 66q8-22 24-22q2 18-8 32z" fill="var(--heo)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="264" cy="112" rx="16" ry="20" fill="var(--heo)" stroke={INK} strokeWidth="3" /><path d="M260 106v10M268 106v10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="234" cy="96" r="4.5" fill={INK} /><path d="M92 104q-22-6-14-20t16 2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M158 62h36" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <T x={170} y={126} co={30} mau={TREN}>{heo}</T><T x={170} y={146} co={13} mau={TREN}>nghìn đồng</T>
      {dong.includes('+') && <g className="lt-roi"><circle cx="176" cy="34" r="15" fill="var(--c-yellow)" stroke={INK} strokeWidth="2.5" /><T x={176} y={39}>+</T></g>}
      <T x={176} y={16} co={15}>{viec}</T>
    </Khung>
  )
}

export function RapPhim({ c }: CanhProps) {
  const tuoi = so(c.bien.tuoi)
  const giay = dungSai(c.bien.vegiay)
  const dien = dungSai(c.bien.vedientu)
  const vao = dungSai(c.bien.duocvao)
  const den = (y: number, ten: string, v: boolean | null) => <g key={ten}><circle cx="24" cy={y - 5} r="9" fill={v === null ? 'var(--surface)' : v ? 'var(--c-green)' : 'var(--c-red)'} stroke={INK} strokeWidth="2" />{v !== null && <path d={v ? `M19.5 ${y - 5}l3.5 3.5 6-7` : `M20 ${y - 9}l8 8M28 ${y - 9}l-8 8`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />}<T x={40} y={y} co={13} giua={false}>{ten}</T></g>
  return (
    <Khung nhan={vao === null ? 'Cửa rạp phim' : vao ? 'Cửa mở, được vào' : 'Cửa đóng, không được vào'}>
      <Dat mau="var(--c-purple)" />
      <rect x="196" y="14" width="150" height="158" fill="var(--go)" stroke={INK} strokeWidth="3" />
      <rect x="214" y="50" width="114" height="122" fill="var(--bong-toi)" stroke={INK} strokeWidth="2" />
      {vao && <path d="M271 62L330 172H214z" fill="var(--c-yellow)" opacity=".55" />}
      <g className="lt-cua" style={{ transform: `translateX(${vao ? -44 : 0}px)` }}><rect x="214" y="50" width="57" height="122" fill="var(--c-red)" stroke={INK} strokeWidth="2.5" /><circle cx="262" cy="114" r="4" fill="var(--c-yellow)" stroke={INK} /></g>
      <g className="lt-cua" style={{ transform: `translateX(${vao ? 44 : 0}px)` }}><rect x="271" y="50" width="57" height="122" fill="var(--c-red)" stroke={INK} strokeWidth="2.5" /><circle cx="280" cy="114" r="4" fill="var(--c-yellow)" stroke={INK} /></g>
      <T x={258} y={38} co={17} mau="var(--chu-go)">RẠP 3</T><rect x="296" y="20" width="40" height="24" rx="5" fill="var(--c-yellow)" stroke={INK} strokeWidth="2" /><T x={316} y={37} co={14} mau={TREN}>T13</T>
      <Nguoi x={138} y={186} cao={48 + ((tuoi ?? 13) - 8) * 4} ao="var(--c-blue)" vui={vao !== false} toc={1} />
      {tuoi !== null && <T x={138} y={124 - (tuoi - 8) * 4} co={13}>{tuoi} tuổi</T>}
      {den(36, 'Từ 13 tuổi', tuoi === null ? null : tuoi >= 13)}{den(64, 'Vé giấy', giay)}{den(92, 'Vé điện tử', dien)}
      {vao !== null && <T x={56} y={126} co={17} mau={vao ? 'var(--c-tong)' : 'var(--c-red)'}>{vao ? 'Mời vào!' : 'Chưa được'}</T>}
    </Khung>
  )
}
