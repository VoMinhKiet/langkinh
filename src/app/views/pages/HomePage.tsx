import { useState } from 'react'
import { Link } from 'react-router'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { TEN_MON, type MonHoc } from '../../models/registry.ts'
import { useRegistry } from '../../viewmodels/useRegistry.ts'
import { LapLanh } from '../components/LapLanh.tsx'
import { MonIcon } from '../components/MonIcon.tsx'

const THU_TU_MON: MonHoc[] = ['vatly', 'hoahoc', 'sinhhoc', 'toan', 'tin']

const SAO_HERO = [
  { x: '6%', y: '14%', s: '1.1rem', d: '0s' },
  { x: '24%', y: '70%', s: '0.8rem', d: '0.9s' },
  { x: '70%', y: '18%', s: '0.9rem', d: '1.6s' },
  { x: '93%', y: '62%', s: '1.2rem', d: '0.5s' },
]

export function HomePage() {
  const nhomMon = useRegistry()
  const [chon, setChon] = useState<MonHoc | null>(null)
  const soBai = (m: MonHoc) =>
    nhomMon.find((n) => n.mon === m)?.lops.reduce((a, l) => a + l.sims.length, 0) ?? 0
  const hienThi = nhomMon.filter((n) => chon === null || n.mon === chon)

  let stt = 0 // thứ tự để các thẻ hiện lần lượt

  return (
    <>
      <section className="hero hien-len">
        <LapLanh sao={SAO_HERO} />
        <span className="mascot-troi">
          <Mascot size={110} />
        </span>
        <div>
          <h1>Chào em! Cùng khám phá khoa học nhé</h1>
          <p className="chi-tiet-phu">
            Mô phỏng sinh động cho học sinh lớp 6–12 theo chương trình GDPT 2018. Chọn một môn rồi một bài để
            bắt đầu.
          </p>
        </div>
      </section>

      <div className="the-mon-hang" role="group" aria-label="Chọn môn học">
        {THU_TU_MON.map((m, i) => {
          const n = soBai(m)
          return (
            <button
              key={m}
              type="button"
              className="the-mon hien-len"
              style={{ '--mau-mon': `var(--mon-${m})`, '--i': i + 1 } as React.CSSProperties}
              aria-pressed={chon === m}
              disabled={n === 0}
              onClick={() => setChon(chon === m ? null : m)}
            >
              <MonIcon mon={m} />
              <strong>{TEN_MON[m]}</strong>
              <span className="chi-tiet-phu">{n > 0 ? `${n} bài` : 'Sắp có'}</span>
            </button>
          )
        })}
      </div>

      {hienThi.length === 0 ? (
        <p className="rong">Chưa có bài mô phỏng nào.</p>
      ) : (
        hienThi.map((m) => (
          <section key={m.mon} className="khoi" style={{ '--mau-mon': `var(--mon-${m.mon})` } as React.CSSProperties}>
            <h2 className="tieu-de-mon">
              <MonIcon mon={m.mon} size={28} /> {m.ten}
            </h2>
            {m.lops.map((l) => (
              <div key={l.lop}>
                <h3>Lớp {l.lop}</h3>
                <ul className="luoi-bai">
                  {l.sims.map((s) => (
                    <li key={s.id} className="hien-len" style={{ '--i': 6 + stt++ } as React.CSSProperties}>
                      <Link to={`/bai/${s.id}`} className="the-bai">
                        <span className="nhan-lop">Lớp {s.lop}</span>
                        <strong>{s.title}</strong>
                        {s.tomTat && <span className="chi-tiet-phu">{s.tomTat}</span>}
                        <span className="the-bai-chay">Chạy mô phỏng ▶</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))
      )}
    </>
  )
}
