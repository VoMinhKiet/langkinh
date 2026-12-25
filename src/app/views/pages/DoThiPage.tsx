import { useCallback, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { useDoThi } from '../../viewmodels/do-thi/useDoThi.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { BangThongTin } from '../do-thi/chu.tsx'
import { KhungCongCu, NutCongCu } from '../do-thi/CongCu.tsx'
import { CongThuc, ThanhTruot } from '../do-thi/CongThuc.tsx'
import { HinhDoThi } from '../do-thi/HinhDoThi.tsx'
import { KhoPhuongTrinh } from '../do-thi/KhoPhuongTrinh.tsx'

const CHE = [{ che: '2', icon: 'truc2d', ten: 'Phẳng', chieu: '2D' }, { che: '3', icon: 'truc3d', ten: 'Không gian', chieu: '3D' }] as const

/** Công cụ vẽ đồ thị phẳng và hình không gian: chọn phương trình, đổi tham số, xem hình. Dùng chung cho mọi lớp. */
export default function DoThiPage() {
  useTieuDeTrang('Đồ thị')
  const dt = useDoThi()
  const bang = useRef<HTMLDivElement>(null)
  const khungCongCu = useRef<HTMLElement>(null)
  const chon = useCallback(
    (id: string) => {
      dt.chon(id)
      // Chọn Tự gõ trên máy có chuột thì đặt sẵn con trỏ vào ô; điện thoại thì không, vì bàn phím sẽ che mất hình.
      if (id === 'go' && matchMedia('(hover: hover)').matches)
        requestAnimationFrame(() => {
          const o = bang.current?.querySelector<HTMLInputElement>('.o-go')
          o?.focus()
          o?.select()
        })
    },
    [dt],
  )
  const cac = dt.cacHinh
  const bao = dt.loiGo || dt.hinh.t.bao
  return (
    <div className="do-thi">
      <div className="dt-dau">
        <Link to="/" className="nut nut-nho" aria-label="Về trang chủ"><Icon ten="trai" /> <span className="dt-ve-chu">Trang chủ</span></Link>
        <h1>Đồ thị</h1>
        <div className="nhom-nut dt-che" role="group" aria-label="Loại đồ thị">
          {CHE.map(({ che, icon, ten, chieu }) => (
            <button key={che} type="button" className="nut nut-nho" aria-label={`${ten} ${chieu}`} aria-pressed={dt.che === che} onClick={() => dt.doiChe(che)}>
              <Icon ten={icon} /> <span className="dt-che-ten">{ten}</span> {chieu}
            </button>
          ))}
        </div>
      </div>
      <div className="dt-than">
        <KhoPhuongTrinh che={dt.che} dang={dt.hinh.pt.id} chon={chon} />
        <HinhDoThi dt={dt}>
          <NutCongCu dt={dt} khungCongCu={khungCongCu} />
        </HinhDoThi>
        <div ref={bang} className="dt-bang">
          {cac.length > 1 && (
            <div className="dt-chip" role="group" aria-label="Các hình đang vẽ">
              {cac.map((d, i) => (
                <span key={d.q} className="chip-o">
                  <button type="button" className="chip" aria-pressed={d === dt.hinh} style={{ '--q': `var(--dt-${d.q + 1})` } as CSSProperties} onClick={() => dt.chonHinh(i)}>
                    <b>{i + 1}</b>{d.pt.viet(d.p)}
                  </button>
                  <button type="button" className="bo" aria-label={`Bỏ hình ${i + 1}`} onClick={() => dt.boHinh(i)}><Icon ten="dong" /></button>
                </span>
              ))}
            </div>
          )}
          <CongThuc key={`${dt.che}-${dt.hinh.q}-${dt.hinh.pt.id}`} dt={dt} />
          {bao && <p className="dt-bao" role="status">{bao}</p>}
          <ThanhTruot dt={dt} />
          <KhungCongCu dt={dt} ref={khungCongCu} />
          {(!dt.congCu || dt.congCu === 'cat') && <BangThongTin dong={dt.thongTin} />}
        </div>
      </div>
    </div>
  )
}
