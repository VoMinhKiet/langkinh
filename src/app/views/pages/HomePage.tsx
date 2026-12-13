import { Link } from 'react-router'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { TEN_MON, THU_TU_MON } from '../../models/mon.ts'
import type { SimMeta } from '../../models/registry.ts'
import { useTrangChu } from '../../viewmodels/useTrangChu.ts'
import { HinhBai } from '../components/HinhBai.tsx'
import { LapLanh } from '../components/LapLanh.tsx'
import { MonIcon } from '../components/MonIcon.tsx'

const SAO_HERO = [
  { x: '6%', y: '14%', s: '1.1rem', d: '0s' },
  { x: '24%', y: '70%', s: '0.8rem', d: '0.9s' },
  { x: '70%', y: '18%', s: '0.9rem', d: '1.6s' },
  { x: '93%', y: '62%', s: '1.2rem', d: '0.5s' },
]

/** Thẻ một bài: hình minh họa lớn, nhãn (lớp, chủ đề, bản nháp), tên, tóm tắt, nút chạy. */
function TheBai({ meta: s, hienChuDe }: { meta: SimMeta; hienChuDe: boolean }) {
  return (
    <Link to={`/bai/${s.id}`} className="the-bai">
      <HinhBai meta={s} />
      <span className="the-bai-noi">
        <span className="the-bai-nhan">
          <span className="nhan-lop">Lớp {s.lop}</span>
          {hienChuDe && <span className="nhan-chu-de">{s.chuDe}</span>}
          {s.chuaDuyet && (
            <span className="nhan-nhap" title="Nội dung đang chờ đối chiếu với SGK">
              Bản nháp
            </span>
          )}
        </span>
        <strong>{s.title}</strong>
        {s.tomTat && <span className="chi-tiet-phu">{s.tomTat}</span>}
        <span className="the-bai-chay">Chạy mô phỏng ▶</span>
      </span>
    </Link>
  )
}

export function HomePage() {
  const { mon, chonMon, lop, cacLop, chonLop, tuKhoa, setTuKhoa, nhom, soBai, coBaiNao, dangLoc, xoaBoLoc } =
    useTrangChu()

  let stt = 0 // thứ tự để các thẻ hiện lần lượt

  return (
    <>
      <section className="hero hien-len">
        <LapLanh sao={SAO_HERO} />
        <span className="mascot-troi">
          <Mascot size={72} />
        </span>
        <div className="hero-noi">
          <h1>Chào em! Cùng khám phá khoa học nhé</h1>
          <p className="chi-tiet-phu">Mô phỏng sinh động cho học sinh lớp 6–12, theo chương trình GDPT 2018.</p>
          {coBaiNao && (
            <input
              type="search"
              className="o-tim"
              aria-label="Tìm bài"
              placeholder="Tìm bài: tên, chủ đề..."
              autoComplete="off"
              value={tuKhoa}
              onChange={(e) => setTuKhoa(e.target.value)}
            />
          )}
        </div>
      </section>

      <div className="thanh-loc">
      <div className="the-mon-hang" role="group" aria-label="Chọn môn học">
        {THU_TU_MON.map((m, i) => {
          const n = soBai(m)
          return (
            <button
              key={m}
              type="button"
              className="the-mon hien-len"
              style={{ '--mau-mon': `var(--mon-${m})`, '--i': i + 1 } as React.CSSProperties}
              aria-pressed={mon === m}
              disabled={n === 0}
              onClick={() => chonMon(m)}
            >
              <MonIcon mon={m} size={22} />
              <strong>{TEN_MON[m]}</strong>
              <span className="chi-tiet-phu">{n > 0 ? `${n} bài` : 'Sắp có'}</span>
            </button>
          )
        })}
      </div>

      {coBaiNao && (
        <div className="nhom-nut bo-loc" role="group" aria-label="Chọn lớp">
          <button type="button" className="nut nut-nho" aria-pressed={lop === null} onClick={() => chonLop(null)}>
            Tất cả lớp
          </button>
          {cacLop.map((l) => (
            <button key={l} type="button" className="nut nut-nho" aria-pressed={lop === l} onClick={() => chonLop(l)}>
              Lớp {l}
            </button>
          ))}
        </div>
      )}
      </div>

      {!coBaiNao ? (
        <p className="rong">Chưa có bài nào.</p>
      ) : nhom.length === 0 ? (
        <div className="rong" role="status">
          <p>Không tìm thấy bài nào phù hợp.</p>
          {dangLoc && (
            <button type="button" className="nut nut-nho" onClick={xoaBoLoc}>
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        nhom.map((m) => (
          <section key={m.mon} className="khoi" style={{ '--mau-mon': `var(--mon-${m.mon})` } as React.CSSProperties}>
            <h2 className="tieu-de-mon">
              <MonIcon mon={m.mon} size={28} /> {m.ten}
            </h2>
            {m.lops.map((l) => {
              // Lớp có từ 2 chủ đề trở lên thì chia nhỏ theo chủ đề (tiêu đề nhỏ), khỏi lặp nhãn chủ đề trên thẻ.
              const chiaChuDe = l.chuDes.length > 1
              const theBai = (s: SimMeta) => (
                <li key={s.id} className="hien-len" style={{ '--i': 6 + stt++ } as React.CSSProperties}>
                  <TheBai meta={s} hienChuDe={!chiaChuDe} />
                </li>
              )
              return (
                <div key={l.lop}>
                  <h3>Lớp {l.lop}</h3>
                  {chiaChuDe ? (
                    l.chuDes.map((cd) => (
                      <div key={cd.chuDe} className="nhom-chu-de">
                        <h4>{cd.chuDe}</h4>
                        <ul className="luoi-bai">{cd.sims.map(theBai)}</ul>
                      </div>
                    ))
                  ) : (
                    <ul className="luoi-bai">{l.sims.map(theBai)}</ul>
                  )}
                </div>
              )
            })}
          </section>
        ))
      )}
    </>
  )
}
