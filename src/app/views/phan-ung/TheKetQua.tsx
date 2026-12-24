import { Icon } from '../../../engine/views/Icon.tsx'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { congThucDep, GHI_CHU_HINH, GHI_SO_DO, taChat } from '../../models/phan-ung/moTa.ts'
import { TEN_KIEU } from '../../models/phan-ung/phanUng.ts'
import type { BanThiNghiem } from '../../viewmodels/phan-ung/useBanThiNghiem.ts'
import { HinhLo } from './HinhLo.tsx'
import { PhuongTrinh, PhuongTrinhIon } from './PhuongTrinh.tsx'

/** Kết quả của một lần trộn: có phản ứng không, hiện tượng, phương trình, thu được chất gì và vì sao. */
export function TheKetQua({ ban }: { ban: BanThiNghiem }) {
  const { ketQua: k, tieuDe, phanUng } = ban
  if (!k || !tieuDe)
    return (
      <div className="ket-qua-cho">
        <Mascot mood={ban.doanThu ? 'nghi' : 'vui'} size={64} />
        <p>{ban.doanThu ?? ban.loiMoi}</p>
      </div>
    )
  return (
    <div className="ket-qua" data-loai={k.loai}>
      {ban.vuaKhamPha && <p className="dau-moc"><Icon ten="khamPha" /> Khám phá mới</p>}
      <h2 aria-live="polite">
        <span className="ket-qua-dau"><Icon ten={tieuDe.dau} /></span> {tieuDe.chu}
      </h2>
      {k.loai !== 'co' && <p>{k.lyDo}</p>}
      {k.loai === 'can-dun' && (
        <button type="button" className="nut nut-chinh" onClick={ban.dunRoiTron}>
          Đun nóng rồi trộn lại
        </button>
      )}
      {phanUng.map(({ p, hienTuong, ion, dangDien }, i) => (
        <section key={i} className="mot-phan-ung" data-dien={dangDien || undefined}>
          {phanUng.length > 1 && <h3>Phản ứng {i + 1}</h3>}
          <PhuongTrinh p={p} />
          {p.soDo && <p className="ghi-so-do">{GHI_SO_DO}</p>}
          <dl>
            <dt>Hiện tượng</dt>
            <dd>{hienTuong}</dd>
            <dt>Thu được</dt>
            <dd>
              <ul className="san-pham">
                {p.phai.map((m) => (
                  <li key={m.chat.id}>
                    <HinhLo chat={m.chat} the={m.the} className="san-pham-hinh" />
                    <span>
                      <strong>{congThucDep(m.chat)}</strong> {m.chat.ten}
                      <small>{taChat(m.chat, m.the)}{m.dau === '↓' ? ', kết tủa' : m.dau === '↑' ? ', bay lên' : ''}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
            <dt>Vì sao</dt>
            <dd>{p.viSao}</dd>
            <dt>Loại phản ứng</dt>
            <dd>{TEN_KIEU[p.kieu]}{ion && <PhuongTrinhIon {...ion} />}</dd>
          </dl>
          {p.luuY && <p className="an-toan"><strong><Icon ten="canhBao" /> An toàn:</strong> {p.luuY}</p>}
        </section>
      ))}
      {ban.tiep && (
        <button type="button" className="nut nut-chinh" onClick={ban.lamTiep}>
          {ban.tiep} <Icon ten="phai" />
        </button>
      )}
      {phanUng.length > 0 && <p className="ghi-chu-hinh">{GHI_CHU_HINH}</p>}
    </div>
  )
}
