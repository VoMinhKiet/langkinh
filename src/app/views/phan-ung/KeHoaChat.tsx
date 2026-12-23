import { memo, useEffect, useRef } from 'react'
import type { Chat } from '../../models/phan-ung/chat.ts'
import { choNgat, congThucDep, taDu, tenNgan, tenQuen, TU, type Ngan } from '../../models/phan-ung/moTa.ts'
import type { BanThiNghiem } from '../../viewmodels/phan-ung/useBanThiNghiem.ts'
import { useTuHoaChat } from '../../viewmodels/phan-ung/useTuHoaChat.ts'
import { NocTu } from './DoVat.tsx'
import { HinhLo } from './HinhLo.tsx'
import { HinhNgan } from './HinhNgan.tsx'
import { HoiThay } from './HoiThay.tsx'

/** Một lọ trên kệ. Dùng memo: chọn chất nào thì chỉ lọ đó vẽ lại, cả ngăn mấy chục lọ còn lại đứng yên. */
const Lo = memo(function Lo({ c, so, chon }: { c: Chat; so: 1 | 2 | null; chon: (id: string) => void }) {
  return (
    <button type="button" className="lo-hoa-chat" title={taDu(c)} aria-label={`${congThucDep(c)}, ${taDu(c)}`} aria-pressed={so !== null} onClick={() => chon(c.id)}>
      <HinhLo chat={c} nhan />
      {so && <span className="so-chat" aria-hidden="true">{so}</span>}
      <span className="the-gia">
        <strong data-dai={congThucDep(c).length > 8 || undefined}>{choNgat(congThucDep(c))}</strong>
        <small>{tenQuen(c) || c.ten}</small>
      </span>
    </button>
  )
})

/** Các tầng kệ của một ngăn. */
function CacTang({ ngan, ban }: { ngan: Ngan; ban: BanThiNghiem }) {
  return ngan.tang.map((t) => (
    <section key={t.ten} className="tang-ke">
      <h3><span>{t.ten}</span></h3>
      <ul>
        {t.ds.map((c) => (
          <li key={c.id}>
            <Lo c={c} so={ban.a?.id === c.id ? 1 : ban.b?.id === c.id ? 2 : null} chon={ban.chonTuKe} />
            {ban.hoi === c.id && <HoiThay ban={ban} />}
          </li>
        ))}
      </ul>
    </section>
  ))
}

/** Tủ hóa chất: cột ngăn kéo mỗi loại chất một màu, bên cạnh là các tầng kệ. Bấm một lọ để đặt lên bàn, bấm lần nữa để bỏ. */
export function KeHoaChat({ ban, onTron }: { ban: BanThiNghiem; onTron: () => void }) {
  const { ngan, moNgan, phim } = useTuHoaChat(ban.a?.id ?? ban.b?.id ?? null)
  // trên điện thoại hàng ngăn kéo cuộn ngang: đưa ngăn đang mở vào giữa, không động tới vị trí cuộn của trang
  const hang = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = hang.current, n = h?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (h && n) h.scrollLeft = n.offsetLeft - h.offsetLeft - (h.clientWidth - n.offsetWidth) / 2
  }, [ngan.id])
  return (
    <section className="ke-hoa-chat" aria-label="Tủ hóa chất" data-ngan={ngan.id}>
      <div className="ke-dau">
        <h2>Tủ hóa chất</h2>
        <NocTu />
        <p>Bấm lọ để chọn, bấm lần nữa để bỏ</p>
      </div>
      <div className="tu">
        <div ref={hang} className="tu-ngan-keo" role="tablist" aria-label="Loại chất" aria-orientation="vertical">
          {TU.map((n) => (
            <button
              key={n.id}
              id={`ngan-${n.id}`}
              data-ngan={n.id}
              type="button"
              role="tab"
              aria-selected={n.id === ngan.id}
              aria-controls="cac-tang"
              tabIndex={n.id === ngan.id ? 0 : -1}
              onClick={() => moNgan(n.id)}
              onKeyDown={(e) => {
                const moi = phim(e.key)
                if (!moi) return
                e.preventDefault()
                document.getElementById(`ngan-${moi}`)?.focus()
              }}
            >
              <span><HinhNgan id={n.id} /><b>{n.ten}<small>{n.so} chất</small></b></span>
            </button>
          ))}
        </div>
        <div key={ngan.id} id="cac-tang" className="tu-tang" role="tabpanel" aria-labelledby={`ngan-${ngan.id}`}>
          <CacTang ngan={ngan} ban={ban} />
        </div>
      </div>
      {(ban.a || ban.b) && (
        <div className="ke-thanh">
          {(['a', 'b'] as const).map((o, i) => {
            const c = ban[o]
            return c ? (
              <button key={o} type="button" className="ke-chat" aria-label={`Bỏ ${c.ten}`} onClick={() => ban.chonChat(o, null)}>
                <span className="so-chat" aria-hidden="true">{i + 1}</span> {tenNgan(c)} <span aria-hidden="true">×</span>
              </button>
            ) : <span key={o} className="ke-chat" aria-hidden="true"><span className="so-chat">{i + 1}</span></span>
          })}
          <button type="button" className="nut nut-chinh" disabled={!ban.tronDuoc} onClick={onTron}>{ban.chiDun ? 'Đun' : 'Trộn'}</button>
        </div>
      )}
    </section>
  )
}
