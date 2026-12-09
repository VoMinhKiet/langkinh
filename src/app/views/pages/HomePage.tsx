import { Link } from 'react-router'
import { useRegistry } from '../../viewmodels/useRegistry.ts'

export function HomePage() {
  const nhomMon = useRegistry()

  return (
    <>
      <h1>Mô phỏng trực quan cho học sinh THPT</h1>
      <p className="chi-tiet-phu">Chương trình GDPT 2018. Chọn một bài để bắt đầu.</p>

      {nhomMon.length === 0 ? (
        <p className="rong">Chưa có bài mô phỏng nào.</p>
      ) : (
        nhomMon.map((m) => (
          <section key={m.mon} className="khoi">
            <h2>{m.ten}</h2>
            {m.lops.map((l) => (
              <div key={l.lop}>
                <h3>Lớp {l.lop}</h3>
                <ul className="luoi-bai">
                  {l.sims.map((s) => (
                    <li key={s.id}>
                      <Link to={`/bai/${s.id}`} className="the-bai">
                        <strong>{s.title}</strong>
                        {s.tomTat && <span className="chi-tiet-phu">{s.tomTat}</span>}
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
