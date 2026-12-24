import { useEffect, useRef } from 'react'
import { TEN_THE, type Chat } from '../../models/phan-ung/chat.ts'
import { chiSoDuoi } from '../../models/phan-ung/congThuc.ts'
import { TEN_MAU } from '../../models/phan-ung/mau.ts'
import { choNgat, congThucDep, taChat, tenQuen } from '../../models/phan-ung/moTa.ts'
import { mauVat, nguyHai, TEN_DANG, TEN_NGUY_HAI, dangVat } from '../../models/phan-ung/vat.ts'
import { useTimChat } from '../../viewmodels/phan-ung/useTimChat.ts'
import { ChamMau } from './ChamMau.tsx'
import { BieuTuongNguy, HinhLo } from './HinhLo.tsx'

interface Props {
  id: string
  so: 1 | 2
  ten: string
  goiY: string
  chat: Chat | null
  chon: (id: string | null) => void
  /** Bấm Enter khi danh sách gợi ý đã đóng. */
  onEnter: () => void
}

/** Thẻ của một chất: ô gõ để tìm, hình, công thức và tên. Thể, màu, cảnh báo nằm trong phần mở ra khi bấm vào hình. */
export function OChonChat({ id, so, ten, goiY, chat, chon, onEnter }: Props) {
  const t = useTimChat(chat, chon)
  const ds = useRef<HTMLUListElement>(null)
  useEffect(() => {
    if (t.mo) ds.current?.children[t.tro]?.scrollIntoView({ block: 'nearest' })
  }, [t.mo, t.tro])

  return (
    <div
      className="the-chat"
      data-trong={!chat || undefined}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) t.dong()
      }}
    >
      <div className="the-chat-tim">
      <label htmlFor={id} aria-label={ten}><span className="so-chat" aria-hidden="true">{so}</span></label>
      <div className="o-chat-go">
        <input
          id={id}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={t.mo}
          aria-controls={`${id}-ds`}
          aria-activedescendant={t.mo && t.ds[t.tro] ? `${id}-${t.tro}` : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="done"
          placeholder={goiY}
          value={t.chu}
          onFocus={(e) => {
            e.currentTarget.select()
            t.moRa()
          }}
          onClick={() => !t.mo && t.moRa()}
          onChange={(e) => t.doiChu(e.target.value)}
          onKeyDown={(e) => {
            if (t.phim(e.key)) e.preventDefault()
            else if (e.key === 'Enter') onEnter()
          }}
        />
        {chat && (
          <button type="button" className="nut-xoa-chat" aria-label={`Bỏ ${chat.ten}`} onClick={t.xoa}>
            ×
          </button>
        )}
      </div>
      </div>
      {t.mo && (
        <div className="goi-y-chat">
          {t.ghiChu && <p className="goi-y-ghi-chu" role="status">{t.ghiChu}</p>}
          <ul id={`${id}-ds`} ref={ds} role="listbox" aria-label={`Gợi ý cho ${ten.toLowerCase()}`}>
            {t.ds.map((c, i) => (
              <li
                key={c.id}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === t.tro}
                // mousedown làm ô mất focus trước khi click kịp chạy, nên chặn lại
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => t.lay(c)}
              >
                <ChamMau chat={c} />
                <strong>{chiSoDuoi(c.ct)}</strong>
                <span>
                  {c.ten}{tenQuen(c) && <small> ({tenQuen(c)})</small>}
                  <small className="goi-y-the">{taChat(c)}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {chat ? (
        <>
          <button type="button" className="the-chat-hinh" aria-expanded={t.moTa} aria-label={`Tả thêm về ${chat.ten}`} onClick={t.doiMoTa}>
            <HinhLo key={chat.id} chat={chat} nhan />
            <span className="dau-i" aria-hidden="true">i</span>
          </button>
          <div className="the-chat-chu">
            <p className="the-chat-ct" data-dai={chat.ct.length > 9 || undefined}>{choNgat(congThucDep(chat))}</p>
            <p className="the-chat-ten">{chat.ten}</p>
          </div>
          {t.moTa && (
            <div className="the-chat-ta">
              {tenQuen(chat) && <p>Tên quen: {tenQuen(chat)}</p>}
              {chat.cauTao && <p>{chiSoDuoi(chat.cauTao)}</p>}
              <ul className="the-chat-dac-diem">
                <li>{TEN_THE[chat.the]}, {TEN_DANG[dangVat(chat)]}</li>
                <li><ChamMau chat={chat} /> {TEN_MAU[mauVat(chat)]}</li>
                {nguyHai(chat).map((n) => <li key={n} className="nhan-nguy" data-loai={n}><BieuTuongNguy loai={n} /> {TEN_NGUY_HAI[n]}</li>)}
              </ul>
              {chat.ta && <p>{chat.ta[0].toUpperCase() + chat.ta.slice(1)}.</p>}
            </div>
          )}
        </>
      ) : (
        <>
          <span className="the-chat-hinh" aria-hidden="true">
            <svg className="hinh-lo lo-trong" viewBox="0 0 64 80">
              <path d="M14 22v3c0 2-5 3-5 8v39a6 6 0 0 0 6 6h34a6 6 0 0 0 6-6V33c0-5-5-6-5-8v-3ZM11.5 10h41v12h-41Z" /><text x="32" y="60">?</text>
            </svg>
          </span>
          <p className="the-chat-chu the-chat-moi">Gõ tên hoặc công thức, hay bấm một lọ trong tủ.</p>
        </>
      )}
    </div>
  )
}
