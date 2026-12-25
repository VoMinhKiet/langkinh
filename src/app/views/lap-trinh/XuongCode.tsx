import { useState, type CSSProperties, type ReactNode } from 'react'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import type { BanPhimCode } from '../../viewmodels/lap-trinh/useBanPhim.ts'
import { useKhungNhin } from '../../viewmodels/lap-trinh/useKhungNhin.ts'
import type { SoanThao } from '../../viewmodels/lap-trinh/useSoan.ts'
import { BanPhim, HangGoiY } from './BanPhim.tsx'
import { OSoan } from './OSoan.tsx'

interface Props {
  ngu: Ngu
  soan: SoanThao
  phim: BanPhimCode
  /** Nút quay ra ở góc trái. */
  ra?: ReactNode
  /** Đề bài hoặc tên trang. */
  de?: ReactNode
  /** Các nút phụ trên thanh. */
  phu?: ReactNode
  chinh: { nhan: string; lam: () => void }
  ketQua: ReactNode
  /** Có kết quả để xem chưa. */
  coKetQua: boolean
  loi?: number
  nhan: string
}

/**
 * Chỗ viết code. Máy tính: code bên trái, kết quả bên phải. Điện thoại: kín màn hình, code ở trên,
 * nửa dưới là bàn phím code hoặc kết quả, bấm Chạy thì đổi sang kết quả, chạm vào code thì bàn phím hiện lại.
 */
export function XuongCode({ ngu, soan, phim, ra, de, phu, chinh, ketQua, coKetQua, loi, nhan }: Props) {
  const nho = useManHinhNho() || phim.cham
  const [xemRa, datXemRa] = useState(false)
  const hienRa = xemRa && coKetQua
  // Bàn phím của máy đang lo việc gõ: gõ code khi đã đổi kiểu bàn phím, hoặc gõ dữ liệu cho chương trình.
  const phimMay = nho && (!phim.rieng || hienRa)
  const nhin = useKhungNhin(phimMay)
  const chay = () => {
    if (nho) {
      datXemRa(true)
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    }
    chinh.lam()
  }
  return (
    <div className="lt-xuong" data-nho={nho || undefined} data-ra={hienRa || undefined} data-may={phimMay || undefined} style={nhin ? ({ '--cao': `${nhin.cao}px`, '--tren': `${nhin.tren}px` } as CSSProperties) : undefined}>
      <div className="lt-xuong-thanh">
        {ra}
        <span className="lt-xuong-nut">
          <button type="button" className="nut lt-nut-o" aria-label="Hoàn tác" disabled={!soan.coLui} onMouseDown={(e) => e.preventDefault()} onClick={soan.lui}><Icon ten="hoanTac" /></button>
          <button type="button" className="nut lt-nut-o" aria-label="Làm lại" disabled={!soan.coToi} onMouseDown={(e) => e.preventDefault()} onClick={soan.toi}><Icon ten="hoanTac" className="lat" /></button>
          {phu}
        </span>
        <button type="button" className="nut nut-chinh lt-chay" onClick={chay}><Icon ten="chay" /> {chinh.nhan}</button>
      </div>
      {de && <div className="lt-xuong-de">{de}</div>}
      <OSoan soan={soan} ngu={ngu} nhan={nhan} khongPhimMay={nho && phim.rieng} loi={loi} chay={chay} tuVao={!nho} vao={() => datXemRa(false)} />
      {nho && !hienRa && (phim.rieng ? (
        <BanPhim soan={soan} ngu={ngu} sangMay={phim.doiKieu} />
      ) : (
        <div className="ban-phim" data-gon>
          <HangGoiY soan={soan} ngu={ngu} />
          {phim.cham && <button type="button" className="goi-y lt-doi-phim" onMouseDown={(e) => e.preventDefault()} onClick={phim.doiKieu}><Icon ten="phimTat" /> Bàn phím code</button>}
        </div>
      ))}
      {(!nho || hienRa) && (
        <div className="lt-xuong-ra">
          {nho && <button type="button" className="nut nut-nho lt-viet-tiep" onClick={() => datXemRa(false)}><Icon ten="banNhap" /> Viết tiếp</button>}
          {ketQua}
        </div>
      )}
    </div>
  )
}
