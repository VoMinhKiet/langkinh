import { useEffect, useState, type ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { quayPhim, type Phim } from '../../models/lap-trinh/chieu.ts'
import { maDep } from '../../models/lap-trinh/khoaHoc.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { apSua } from '../../models/lap-trinh/soan.ts'
import { useBanPhim } from '../../viewmodels/lap-trinh/useBanPhim.ts'
import { useChep } from '../../viewmodels/lap-trinh/useChep.ts'
import { useChay } from '../../viewmodels/lap-trinh/useChay.ts'
import { useSoan } from '../../viewmodels/lap-trinh/useSoan.ts'
import { BoChieu } from './BoChieu.tsx'
import { Chu } from './Code.tsx'
import { LopPhu } from './LopPhu.tsx'
import { ManHinh, TheLoi } from './ManHinh.tsx'
import { XuongCode } from './XuongCode.tsx'

interface Props {
  ngu: Ngu
  dau: string
  ra?: ReactNode
  de?: ReactNode
  /** Báo mỗi lần nội dung đổi, để nơi gọi nhớ lại bài viết dở. */
  khiDoi?: (chu: string) => void
  /** Có thì hiện nút đưa code về ban đầu. */
  goc?: string
}

/** Viết code và chạy: màn hình chương trình cho gõ dữ liệu ngay tại chỗ, chạy xong xem lại được từng bước. */
export function XuongThu({ ngu, dau, ra, de, khiDoi, goc }: Props) {
  const soan = useSoan(dau)
  const phim = useBanPhim()
  const may = useChay(ngu)
  const [chieu, datChieu] = useState<Phim | null>(null)
  const { luc, chep } = useChep()
  const { c } = may
  const chu = soan.s.chu
  useEffect(() => khiDoi?.(chu), [chu, khiDoi])
  const kq = c.luc === 'xong' ? c.kq : null

  return (
    <>
      <XuongCode ngu={ngu} soan={soan} phim={phim} ra={ra} de={de} nhan="Ô viết code" chinh={{ nhan: 'Chạy', lam: () => may.chay(chu) }} coKetQua={c.luc !== 'chua'} loi={kq?.loi ? kq.dongLoi : undefined}
        phu={goc !== undefined && <button type="button" className="nut lt-nut-o" aria-label="Đưa code về ban đầu" title="Đưa code về ban đầu" disabled={chu === goc} onClick={() => { soan.moi(goc); may.xoa() }}><Icon ten="datLai" /></button>}
        ketQua={
          <>
            <ManHinh man={kq?.man ?? []} go={kq?.canNhap ? may.go : undefined} tuVao trong={c.luc === 'dang' ? 'Đang chạy...' : c.luc === 'chua' ? 'Bấm Chạy, kết quả sẽ hiện ở đây.' : kq?.canNhap || kq?.loi ? undefined : 'Chương trình chạy xong mà chưa in gì.'} />
            {kq?.loi && <TheLoi cau={kq.loi.cau} goiY={kq.loi.goiY ?? undefined} dong={kq.dongLoi} sua={kq.sua} suaGiup={(s) => { soan.sua(apSua(chu, s)); may.xoa() }} />}
            {kq?.nhac.map((n, i) => <p key={i} className="lt-nhac"><Icon ten="den" /> <span><Chu>{`Dòng ${n.dong}: ${n.loi}`}</Chu></span></p>)}
            {kq && !kq.canNhap && (
              <div className="lt-hang-nut">
                <button type="button" className="nut nut-nho" onClick={() => datChieu(quayPhim(chu.trimEnd(), ngu, may.daGo()))}><Icon ten="tungBuoc" /> Xem từng bước</button>
                <button type="button" className="nut nut-nho" aria-live="polite" onClick={() => void chep(maDep(chu, ngu))}><Icon ten={luc === 'da' ? 'dung' : 'chepLai'} /> {luc === 'da' ? 'Đã chép' : luc === 'hong' ? 'Máy không cho chép' : 'Chép code'}</button>
              </div>
            )}
          </>
        } />
      {chieu && (
        <LopPhu nhan="Xem từng bước" dong={() => datChieu(null)} className="lt-phu-chieu">
          <div className="lt-dau"><button type="button" className="nut lt-nut-o" aria-label="Đóng" onClick={() => datChieu(null)}><Icon ten="dong" /></button><h2>Từng bước</h2></div>
          <BoChieu phim={chieu} ngu={ngu} />
        </LopPhu>
      )}
    </>
  )
}
