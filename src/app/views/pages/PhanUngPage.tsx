import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { layChat } from '../../models/phan-ung/chat.ts'
import { nganCua, tenNgan, VI_DU } from '../../models/phan-ung/moTa.ts'
import { useBanThiNghiem } from '../../viewmodels/phan-ung/useBanThiNghiem.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { HinhCoc, HinhDen, HinhLoBiAn, HinhSo } from '../phan-ung/DoVat.tsx'
import { HinhBan } from '../phan-ung/HinhBan.tsx'
import { HinhLo } from '../phan-ung/HinhLo.tsx'
import { KeHoaChat } from '../phan-ung/KeHoaChat.tsx'
import { OChonChat } from '../phan-ung/OChonChat.tsx'
import { SoKhamPha } from '../phan-ung/SoKhamPha.tsx'
import { TheKetQua } from '../phan-ung/TheKetQua.tsx'

/** Phòng thí nghiệm hóa học: chọn hai chất, trộn, xem hiện tượng và phương trình. Dùng chung cho mọi lớp. */
export default function PhanUngPage() {
  useTieuDeTrang('Phản ứng hóa học')
  const ban = useBanThiNghiem()
  const { a, b, runner } = ban
  const hinh = useRef<HTMLDivElement>(null)
  const chon = useRef<HTMLDivElement>(null)
  const [moSo, setMoSo] = useState(false)
  /** Cuộn tới hình trước khi diễn, vì trên điện thoại nút bấm có thể nằm xa hình. */
  const tron = () => {
    if (!ban.tronDuoc) return
    hinh.current?.scrollIntoView({ block: 'nearest' })
    ban.tron()
  }
  /** Đặt sẵn một cặp rồi đưa mắt người xem về hai thẻ chất. */
  const bay = (lam: () => void) => {
    lam()
    chon.current?.scrollIntoView({ block: 'nearest' })
  }
  const soTrang = ban.so.reduce((s, t) => s + t.ds.length, 0)
  const the = (o: 'a' | 'b', so: 1 | 2, ten: string) => (
    <div className="khung-chat" data-ngan={ban[o] ? nganCua(ban[o].id) : undefined}>
      <OChonChat id={`chat-${o}`} so={so} ten={ten} goiY="Gõ tên, công thức" chat={ban[o]} chon={(id) => ban.chonChat(o, id)} onEnter={tron} />
    </div>
  )
  return (
    <div className="phong-tn" data-chay={runner.pha === 'dang-chay' || undefined} data-san={(ban.tronDuoc && !ban.ketQua) || undefined}>
      <div className="phong-tn-dau">
        <Link to="/" className="nut nut-nho" aria-label="Về trang chủ"><Icon ten="trai" /> Trang chủ</Link>
        <h1>Phản ứng hóa học</h1>
        <button type="button" className="do-vat" data-vat="bi-an" onClick={() => bay(ban.rutBiAn)}>
          <HinhLoBiAn /><span><b>Lọ bí ẩn</b><small>Rút thử hai chất</small></span>
        </button>
        <button type="button" className="do-vat" onClick={() => setMoSo(true)}>
          <HinhSo /><span><b>Sổ khám phá</b><small>{soTrang ? `${soTrang} phản ứng` : 'Còn trống'}</small></span>
        </button>
      </div>

      <div ref={chon} className="thanh-chon-chat" role="group" aria-label="Chọn chất và nhiệt độ">
        {the('a', 1, 'Chất thứ nhất')}
        <div className="giua-hai-chat">
          <button type="button" className="nut nut-chinh nut-tron" disabled={!ban.tronDuoc} onClick={tron}><HinhCoc />{ban.chiDun ? 'Đun' : 'Trộn'}</button>
          <button type="button" className="bep" role="switch" aria-checked={ban.dun} aria-label="Đun nóng" onClick={() => ban.setDun(!ban.dun)}>
            <HinhDen /><span>Đun nóng<small>{ban.dun ? 'đang bật' : 'đang tắt'}</small></span>
          </button>
        </div>
        {the('b', 2, 'Chất thứ hai')}
      </div>

      <div className="phong-tn-chinh">
        <div className="phong-tn-hinh">
          <div ref={hinh} className="khung-ban">
            <HinhBan runner={runner} dun={ban.dun} moTa={ban.phanUng.length ? ban.phanUng.map((x) => x.hienTuong).join(' ') : a || b ? `Bàn thí nghiệm có ${[a, b].filter((c) => c !== null).map((c) => c.ten).join(' và ')}` : 'Bàn thí nghiệm trống'} />
            {ban.loiBiAn && <p className="loi-bi-an" role="status">{ban.loiBiAn}</p>}
          </div>
          <div className="vi-du-tn">
            <h2>Thử nhanh</h2>
            <ul>
              {VI_DU.map((v) => (
                <li key={v.chu}>
                  <button type="button" className="nut nut-nho" onClick={() => bay(() => ban.datSan(v))}>
                    <span className="cap-lo"><HinhLo chat={layChat(v.a)} />{v.b && <HinhLo chat={layChat(v.b)} />}</span>
                    <strong>{tenNgan(layChat(v.a))}{v.b && ` + ${tenNgan(layChat(v.b))}`}{v.dun && ', đun'}</strong>
                    <small>{v.chu}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <TheKetQua ban={ban} />
      </div>
      <KeHoaChat ban={ban} onTron={tron} />
      {moSo && <SoKhamPha so={ban.so} dong={() => setMoSo(false)} dat={(c) => bay(() => ban.datSan(c))} />}
    </div>
  )
}
