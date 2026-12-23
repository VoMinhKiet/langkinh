import type { Chat, The } from '../../models/phan-ung/chat.ts'
import { dangVat, mauVat, nguyHai, type DangVat, type NguyHai } from '../../models/phan-ung/vat.ts'

// Hình một chất như trên kệ phòng thí nghiệm, vẽ bằng SVG trong khung 64 × 80, đáy đứng ở y = 78.
// Màu chất lấy từ biến --mau-chat, đồ đựng từ các lớp hl-* trong hoachat.css.

/** Kí hiệu cảnh báo vẽ trong khung 20 × 20: ngọn lửa, đầu lâu, giọt ăn mòn, lửa trên vòng tròn. */
const VE_NGUY: Record<NguyHai, React.ReactNode> = {
  'de-chay': <path className="ng-dac" d="M10 2.5c.6 3 4.6 4.6 4.6 9a4.6 4.6 0 0 1-9.2 0c0-2 1-3.2 1.9-4.2.2 1.2.8 1.9 1.5 2.1C8.3 6.8 8.8 4.3 10 2.5Z" />,
  doc: (
    <>
      <path className="ng-dac" d="M10 3a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" />
      <circle className="ng-ho" cx="8" cy="8.2" r="1.3" /><circle className="ng-ho" cx="12" cy="8.2" r="1.3" />
      <path className="ng-net" d="M5.5 17 14.5 14.8M5.5 14.8 14.5 17" />
    </>
  ),
  'an-mon': (
    <>
      <path className="ng-dac" d="M7 3.5c1.7 2.3 2.3 3.3 2.3 4.3a2.3 2.3 0 0 1-4.6 0c0-1 .6-2 2.3-4.3ZM13.5 6c1.3 1.8 1.8 2.6 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.8.5-1.6 1.8-3.4Z" />
      <path className="ng-net" d="M3.5 15h3l1-1.8 2 2.6 2-2.6 1 1.8h4" />
    </>
  ),
  'oxi-hoa': (
    <>
      <path className="ng-dac" d="M10 1.8c.4 2 3 3 3 5.9a3 3 0 0 1-6 0c0-1.3.6-2 1.2-2.7.2.8.5 1.1.9 1.2C8.9 4.7 9.2 3 10 1.8Z" />
      <circle className="ng-net" cx="10" cy="13.7" r="3.2" /><path className="ng-net" d="M5 18h10" />
    </>
  ),
}
export function BieuTuongNguy({ loai }: { loai: NguyHai }) {
  return <svg className="bieu-tuong-nguy" viewBox="0 0 20 20" aria-hidden="true">{VE_NGUY[loai]}</svg>
}

/** Vỏ thủy tinh: tô nền trong mờ ở sau chất, vẽ viền ở trước. */
const CHAI = 'M26 15v9c0 3-14 5-14 13v35a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V37c0-8-14-10-14-13v-9Z'
const LO = 'M14 22v3c0 2-5 3-5 8v39a6 6 0 0 0 6 6h34a6 6 0 0 0 6-6V33c0-5-5-6-5-8v-3Z'
const KHI = 'M26.5 17v12.5a24 24 0 1 0 11 0V17Z'
const Nen = ({ d }: { d: string }) => <path className="hl-kinh-nen" d={d} />
const Khay = () => <><ellipse className="hl-khay" cx="32" cy="73" rx="27" ry="5" /><path className="hl-khay" d="M5 73c0 3 10 5 27 5s27-2 27-5" /></>
const Bong = ({ d }: { d: string }) => <path className="hl-bong" d={d} />

function Lo({ dang, khongMau }: { dang: DangVat; khongMau: boolean }) {
  switch (dang) {
    case 'chai':
      return (
        <>
          <Nen d={CHAI} />
          <path className="hl-chat" d="M12.5 45v27a5 5 0 0 0 5 5h29a5 5 0 0 0 5-5V45Z" />
          <ellipse className="hl-mat" cx="32" cy="45" rx="19.5" ry="3" />
          <path className="hl-kinh" d={CHAI} />
          <path className="hl-nut" d="M26.5 15h11l-1.5-4h-8Z" /><ellipse className="hl-nut" cx="32" cy="7.5" rx="7" ry="4.5" />
          <path className="hl-mieng" d="M24 15h16v3H24Z" />
          <Bong d="M17 38v32" />
        </>
      )
    case 'lo-bot':
    case 'lo-tinh-the':
      return (
        <>
          <Nen d={LO} />
          {dang === 'lo-bot' ? <path className="hl-chat" d="M10.5 53c6-7 14-9 21-9s16 3 22 10v18a5 5 0 0 1-5 5h-33a5 5 0 0 1-5-5Z" /> : (
            <g className="hl-tinh-the">
              <path d="M11 77V63l7-6 7 5v15Z" /><path d="M22 77l2-17 8-9 7 8 1 18Z" /><path d="M38 77l1-13 7-5 7 6v12Z" /><path d="M14 62l4-9 6 3 1 8Z" /><path d="M37 60l6-8 6 5-1 7Z" />
            </g>
          )}
          <path className="hl-kinh" d={LO} />
          <rect className="hl-nap" x="11.5" y="10" width="41" height="13" rx="2.5" /><path className="hl-khia" d="M18 11.5v10M25 11.5v10M32 11.5v10M39 11.5v10M46 11.5v10" />
          <Bong d="M14.5 35v34" />
        </>
      )
    case 'lo-dau':
      return (
        <>
          <Nen d={LO} />
          <path className="hl-dau" d="M10.5 40v32a5 5 0 0 0 5 5h33a5 5 0 0 0 5-5V40Z" />
          <path className="hl-chat hl-vien-dam" d="M17 74V62l9-4 9 3v13Z" /><path className="hl-chat hl-vien-dam" d="M34 74l1-10 8-3 6 4v9Z" />
          <path className="hl-sang" d="M17 62l9 3 9-4M26 65v9M35 64l7 3 7-2" />
          <path className="hl-kinh" d={LO} />
          <rect className="hl-nap" x="11.5" y="10" width="41" height="13" rx="2.5" /><path className="hl-khia" d="M18 11.5v10M25 11.5v10M32 11.5v10M39 11.5v10M46 11.5v10" />
          <Bong d="M14.5 35v34" />
        </>
      )
    case 'binh-khi':
      return (
        <>
          <Nen d={KHI} />
          <circle className="hl-khi" cx="32" cy="53" r="22.5" />
          {khongMau ? <path className="hl-xoay" d="M20 58c4-7 9 3 13-3s-3-10-7-6M35 63c4-1 8-4 9-9M30 40c4-2 9-1 11 2" /> : <g className="hl-may"><circle cx="24" cy="58" r="7" /><circle cx="35" cy="50" r="9" /><circle cx="41" cy="60" r="6" /></g>}
          <path className="hl-kinh" d={KHI} />
          <path className="hl-mieng" d="M24.5 15h15v4h-15Z" /><path className="hl-nut-cao-su" d="M26.5 15 25 5h14l-1.5 10Z" />
          <Bong d="M15.5 47a17 17 0 0 1 5-8" />
          <path className="hl-de" d="M18 77.5h28" />
        </>
      )
    case 'thoi':
      return <><Khay /><path className="hl-chat hl-vien-dam" d="M9 66 15 52h34l6 14v6H9Z" /><path className="hl-mat-tren" d="M15 52h34l-4 9H19Z" /><path className="hl-sang" d="M9 66l10-5h26l10 5M19 61v11M45 61v11" /></>
    case 'day':
      return (
        <>
          <Khay />
          <g className="hl-day">{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={32} cy={68 - i * 5} rx={19} ry={6} />)}<path d="M51 48c5-3 6-9 2-13" /></g>
          <g className="hl-day-sang">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M17 ${70 - i * 5}c4 3 10 4 16 4`} />)}</g>
        </>
      )
    case 'bang':
      return <><Khay /><path className="hl-bang" d="M12 69c0-22 38-24 38-5 0 13-27 13-27 1 0-9 17-10 17-1 0 5-9 5-9 1M12 69c-2-14 4-29 16-37" /><path className="hl-bang-sang" d="M12 69c0-22 38-24 38-5M12 69c-2-14 4-29 16-37" /></>
    case 'la':
      return <><Khay /><path className="hl-chat hl-vien-dam" d="M8 68 20 40l36 4-9 28Z" /><path className="hl-mat-tren" d="M20 40l36 4-8 7-15-5-6 6Z" /><path className="hl-sang" d="M8 68l19-16 6-6 15 5M27 52l6 14 15-15M33 66l14 6" /></>
    case 'dinh':
      return (
        <>
          <Khay />
          {[[10, 70, -22], [14, 71, -48], [12, 74, -4]].map(([x, y, g]) => <g key={g} transform={`rotate(${g} ${x} ${y}) translate(${x} ${y})`}><path className="hl-chat hl-vien-dam" d="M0-2.2h38l6 2.2-6 2.2H0Z" /><rect className="hl-chat hl-vien-dam" x="-3" y="-5" width="4" height="10" rx="1.2" /><path className="hl-sang" d="M2-.8h34" /></g>)}
        </>
      )
    case 'vien':
      return <><Khay />{[[16, 69], [27, 71], [38, 71], [48, 69], [21, 61], [32, 62], [43, 61], [27, 53], [37, 53], [32, 45]].map(([x, y]) => <g key={`${x}-${y}`}><circle className="hl-chat hl-vien-dam" cx={x} cy={y} r="6" /><circle className="hl-cham-sang" cx={x - 2} cy={y - 2.2} r="1.5" /></g>)}</>
    case 'cuc':
      return (
        <>
          <Khay />
          <path className="hl-chat hl-vien-dam" d="M30 73l3-17 11-6 12 9 1 11-8 4Z" /><path className="hl-chat hl-vien-dam" d="M7 72l2-15 12-12 13 5 6 14-5 10Z" />
          <path className="hl-mat-tren" d="M9 57l12-12 13 5-9 9Z" /><path className="hl-sang" d="M9 57l16 2 9-9M25 59l4 14M44 50l-3 11M41 61l16 2" />
        </>
      )
  }
}

/** Hình đồ đựng và chất. Chỉ để nhìn, tên và tính chất luôn có chữ ở bên cạnh. */
export function HinhLo({ chat, the = chat.the, nhan = false, className = '' }: { chat: Chat; the?: The; /** Dán nhãn cảnh báo lên lọ. */ nhan?: boolean; className?: string }) {
  const dang = dangVat(chat, the), mau = mauVat(chat, the), nguy = nhan ? nguyHai(chat)[0] : undefined, coNhan = nguy && ['chai', 'lo-bot', 'lo-tinh-the', 'lo-dau', 'binh-khi'].includes(dang)
  return (
    <svg className={`hinh-lo ${className}`} viewBox="0 0 64 80" data-khong-mau={mau === 'khong-mau' || undefined} style={{ '--mau-chat': `var(--hc-${mau})` } as React.CSSProperties} aria-hidden="true">
      <Lo dang={dang} khongMau={mau === 'khong-mau'} />
      {coNhan && <svg className="hl-nhan" x="23" y={dang === 'binh-khi' ? 46 : 52} width="18" height="18" viewBox="0 0 20 20"><path className="hl-nhan-nen" d="M10 .8 19.2 10 10 19.2.8 10Z" /><g transform="translate(3.6 3.4) scale(.64)">{VE_NGUY[nguy]}</g></svg>}
    </svg>
  )
}
