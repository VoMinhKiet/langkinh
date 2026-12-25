import { baiKeTiep, nhanThe, type NhomBai } from '../../models/trangChu.ts'
import { DongBai } from './DongBai.tsx'

/** Lộ trình của một môn: tia sáng đi qua từng chặng, mỗi chặng một chủ đề, bài nên học tiếp được viền sáng. */
export function LoTrinh({ nhom, daXong, ghiNhanNhap, boBai, ghim }: { nhom: NhomBai; daXong: readonly string[]; ghiNhanNhap: boolean; boBai: readonly string[]; ghim(id: string): void }) {
  const tiep = baiKeTiep(nhom, daXong)
  return (
    <ol className="lo-trinh">
      {nhom.chang.map((c, i) => (
        <li key={c.ten} className={`chang tia-mau-${i % 5}`}>
          <h3>
            <span className="tram" aria-hidden="true">
              {i + 1}
            </span>
            {c.ten}
          </h3>
          <ul className="luoi-bai">
            {c.sims.map((s) => (
              <li key={s.id}>
                <DongBai meta={s} nhan={nhanThe(s, false)} ghiNhanNhap={ghiNhanNhap} daXong={daXong.includes(s.id)} keTiep={s.id === tiep} daGhim={boBai.includes(s.id)} ghim={ghim} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
