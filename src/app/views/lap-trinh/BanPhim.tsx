import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { TenIcon } from '../../../engine/models/icon.ts'
import { chonGoiY, goiYPhim, HANG_DAU, LOP_CHU, LOP_SO } from '../../models/lap-trinh/goiY.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { dichConTro, go, thut, xoaLui, xuongDong } from '../../models/lap-trinh/soan.ts'
import type { SoanThao } from '../../viewmodels/lap-trinh/useSoan.ts'

const TEN: Record<string, string> = { '(': 'mở ngoặc', ')': 'đóng ngoặc', '"': 'nháy kép', "'": 'nháy đơn', '=': 'bằng', ':': 'hai chấm', ';': 'chấm phẩy', ',': 'phẩy', '.': 'chấm', '+': 'cộng', '-': 'trừ', '*': 'nhân', '/': 'chia', '%': 'phần trăm', '<': 'bé hơn', '>': 'lớn hơn', '{': 'mở ngoặc nhọn', '}': 'đóng ngoặc nhọn', '[': 'mở ngoặc vuông', ']': 'đóng ngoặc vuông', '!': 'chấm than', '&': 'và', '|': 'gạch đứng', _: 'gạch dưới', '#': 'thăng', '\\': 'gạch chéo ngược' }
const CHO_LAP = 380
const NHIP_LAP = 55
/** Vuốt ngần này điểm ảnh trên phím cách thì con trỏ dời một chữ. */
const BUOC_VUOT = 9

interface PhimProps {
  chu?: string
  icon?: TenIcon
  nhan: string
  lam: () => void
  lap?: boolean
  loai?: string
  bat?: boolean
}
/** Một phím: ăn ngay lúc ngón tay chạm xuống, và không làm ô soạn mất con trỏ. */
function Phim({ chu, icon, nhan, lam, lap, loai, bat }: PhimProps) {
  const goi = useRef(lam)
  const hen = useRef(0)
  useEffect(() => {
    goi.current = lam
  })
  useEffect(() => () => window.clearTimeout(hen.current), [])
  const tha = () => window.clearTimeout(hen.current)
  return (
    <button
      type="button"
      tabIndex={-1}
      className="phim"
      data-loai={loai}
      data-chu={chu && chu.length === 1 ? chu : undefined}
      aria-label={nhan}
      aria-pressed={bat}
      onPointerDown={(e) => {
        e.preventDefault()
        if (e.button) return
        goi.current()
        if (!lap) return
        const tiep = () => {
          goi.current()
          hen.current = window.setTimeout(tiep, NHIP_LAP)
        }
        hen.current = window.setTimeout(tiep, CHO_LAP)
      }}
      onMouseDown={(e) => e.preventDefault()}
      onPointerUp={tha}
      onPointerCancel={tha}
      onPointerLeave={tha}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => {
        if (!e.detail) goi.current() // trình đọc màn hình bấm hộ, không có pointerdown
      }}
    >
      {icon ? <Icon ten={icon} /> : chu}
    </button>
  )
}

/** Phím cách: chạm là chèn dấu cách, vuốt ngang là dời con trỏ. */
function PhimCach({ soan }: { soan: SoanThao }) {
  const giu = useRef<{ x: number; da: boolean } | null>(null)
  const { s } = soan
  return (
    <button
      type="button"
      tabIndex={-1}
      className="phim"
      data-loai="cach"
      aria-label="Dấu cách. Vuốt ngang để dời con trỏ"
      onPointerDown={(e) => {
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        giu.current = { x: e.clientX, da: false }
      }}
      onPointerMove={(e) => {
        const g = giu.current
        if (!g) return
        const n = Math.trunc((e.clientX - g.x) / BUOC_VUOT)
        if (!n) return
        g.x += n * BUOC_VUOT
        g.da = true
        const i = Math.min(s.chu.length, Math.max(0, s.b + n))
        soan.chon(i, i)
      }}
      onPointerUp={() => {
        if (giu.current && !giu.current.da) soan.sua(go(s, ' '), true)
        giu.current = null
      }}
      onPointerCancel={() => (giu.current = null)}
      onClick={(e) => {
        if (!e.detail) soan.sua(go(s, ' '), true)
      }}
    >
      <span className="phim-vuot"><Icon ten="trai" /> cách <Icon ten="phai" /></span>
    </button>
  )
}

/** Hàng gợi ý theo chỗ con trỏ đang đứng, và hàng dấu. Dùng chung cho cả bàn phím của app lẫn bàn phím của máy. */
export function HangGoiY({ soan, ngu }: { soan: SoanThao; ngu: Ngu }) {
  const { s } = soan
  const goiY = useMemo(() => goiYPhim(s, ngu), [s, ngu])
  const hang = useRef<HTMLDivElement>(null)
  const khoa = goiY.map((g) => g.hien).join()
  useEffect(() => {
    if (hang.current) hang.current.scrollLeft = 0
  }, [khoa])
  /** Hàng này cuộn ngang được, nên chỉ nhận khi ngón tay chạm rồi nhấc tại chỗ. */
  return (
    <div ref={hang} className="goi-y-hang" role="group" aria-label="Gợi ý">
      {goiY.map((g) => (
        <button key={g.hien} type="button" tabIndex={-1} className="goi-y" data-loai={g.loai} onPointerDown={(e) => { if (e.pointerType === 'mouse') e.preventDefault() }} onMouseDown={(e) => e.preventDefault()} onClick={() => soan.sua(chonGoiY(s, g))}>
          {g.hien}
        </button>
      ))}
    </div>
  )
}

export function BanPhim({ soan, ngu, sangMay }: { soan: SoanThao; ngu: Ngu; sangMay: () => void }) {
  const { s } = soan
  const [hoa, datHoa] = useState(false)
  const [so, datSo] = useState(false)
  const bam = (c: string) => {
    soan.sua(go(s, c), true)
    if (hoa) datHoa(false)
  }
  const phimDau = (c: string, loai = 'dau') => <Phim key={c} chu={c} nhan={TEN[c] ?? c} loai={loai} lam={() => bam(c)} />
  const xoa = <Phim key="xoa" icon="xoaLui" nhan="Xóa lùi" loai="phu" lap lam={() => soan.sua(xoaLui(s), true)} />

  return (
    <div className="ban-phim" role="group" aria-label="Bàn phím code">
      <HangGoiY soan={soan} ngu={ngu} />
      <div className="hang">{HANG_DAU[ngu].map((c) => phimDau(c))}</div>
      {so ? (
        <>
          <div className="hang">{LOP_SO[0].map((c) => phimDau(c, 'so'))}</div>
          <div className="hang">{LOP_SO[1].map((c) => phimDau(c))}</div>
          <div className="hang">{LOP_SO[2].map((c) => phimDau(c))}{xoa}</div>
        </>
      ) : (
        <>
          <div className="hang">{LOP_CHU[0].map((c) => <Phim key={c} chu={hoa ? c.toUpperCase() : c} nhan={c} lam={() => bam(hoa ? c.toUpperCase() : c)} />)}</div>
          <div className="hang" data-thut>{LOP_CHU[1].map((c) => <Phim key={c} chu={hoa ? c.toUpperCase() : c} nhan={c} lam={() => bam(hoa ? c.toUpperCase() : c)} />)}</div>
          <div className="hang">
            <Phim icon="chuHoa" nhan="Chữ hoa" loai="phu" bat={hoa} lam={() => datHoa(!hoa)} />
            {LOP_CHU[2].map((c) => <Phim key={c} chu={hoa ? c.toUpperCase() : c} nhan={c} lam={() => bam(hoa ? c.toUpperCase() : c)} />)}
            {xoa}
          </div>
        </>
      )}
      <div className="hang">
        <Phim chu={so ? 'abc' : '123'} nhan={so ? 'Phím chữ' : 'Phím số'} loai="phu" lam={() => datSo(!so)} />
        <Phim icon="phimTat" nhan="Dùng bàn phím của máy" loai="phu" lam={sangMay} />
        <Phim icon="thutVao" nhan="Thụt vào" loai="phu" lam={() => soan.sua(thut(s, true))} />
        <PhimCach soan={soan} />
        <Phim chu="." nhan="chấm" loai="dau" lam={() => bam('.')} />
        <Phim icon="muiLen" nhan="Lên một dòng" loai="phu" lap lam={() => { const x = dichConTro(s, 'len'); soan.chon(x.a, x.b) }} />
        <Phim icon="muiXuong" nhan="Xuống một dòng" loai="phu" lap lam={() => { const x = dichConTro(s, 'xuong'); soan.chon(x.a, x.b) }} />
        <Phim icon="xuongHang" nhan="Xuống hàng" loai="enter" lam={() => soan.sua(xuongDong(s, ngu))} />
      </div>
    </div>
  )
}
