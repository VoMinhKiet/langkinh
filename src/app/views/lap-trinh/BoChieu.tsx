import { useMemo } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { manToi, type Phim } from '../../models/lap-trinh/chieu.ts'
import type { Buoc, Ngu } from '../../models/lap-trinh/may/coSo.ts'
import type { Chieu } from '../../viewmodels/lap-trinh/useChieu.ts'
import { useChieu } from '../../viewmodels/lap-trinh/useChieu.ts'
import { BoNho } from './BoNho.tsx'
import { Chu, Code } from './Code.tsx'
import { ManHinh } from './ManHinh.tsx'

const NHIP = 1500

/** Nút lùi, chạy, tiến và thanh kéo, dùng chung cho mô phỏng và cảnh đời thường. */
export function NutChieu({ c, nhan = 'Bước' }: { c: Chieu; nhan?: string }) {
  return (
    <div className="lt-nut-chieu">
      <button type="button" className="nut lt-nut-o" aria-label="Lùi một bước" disabled={c.i === 0} onClick={() => c.toi(c.i - 1)}><Icon ten="lui" /></button>
      <button type="button" className="nut lt-nut-o" data-chinh aria-label={c.chay ? 'Tạm dừng' : c.i >= c.cuoi ? 'Xem lại từ đầu' : 'Tự chạy'} onClick={c.doiChay}><Icon ten={c.chay ? 'tamDung' : c.i >= c.cuoi && c.cuoi > 0 ? 'datLai' : 'chay'} /></button>
      <button type="button" className="nut lt-nut-o" aria-label="Tiến một bước" disabled={c.i >= c.cuoi} onClick={() => c.toi(c.i + 1)}><Icon ten="tien" /></button>
      <input type="range" min={0} max={c.cuoi} value={c.i} aria-label={nhan} aria-valuetext={`${nhan} ${c.i + 1} trên ${c.cuoi + 1}`} onChange={(e) => c.toi(+e.target.value)} />
      <output>{c.i + 1}/{c.cuoi + 1}</output>
    </div>
  )
}

/** Lời kể của bước, và biểu thức được gỡ dần từng lớp. */
export function LoiBuoc({ b, xong }: { b: Buoc; xong?: boolean }) {
  return (
    <div className="lt-ke" data-loai={b.loai} data-dung={b.dung === undefined ? undefined : b.dung ? 'co' : 'khong'} aria-live="polite">
      <p><Chu>{b.loi}</Chu></p>
      {b.tinh && b.tinh.length > 1 && (
        <ol>
          {b.tinh.map((t, i) => <li key={i}><code>{t}</code></li>)}
        </ol>
      )}
      {xong && <p className="lt-phu">Hết chương trình.</p>}
    </div>
  )
}

/** Chiếu một chương trình từng bước: dòng đang chạy, lời kể, hộp nhớ và màn hình. */
export function BoChieu({ phim, ngu, tuChay }: { phim: Phim; ngu: Ngu; tuChay?: boolean }) {
  const c = useChieu(phim.buoc.length, NHIP, tuChay)
  const b = phim.buoc[c.i]
  const man = useMemo(() => (b ? manToi(phim.man, b.man) : []), [phim, b])
  if (!b) return <p className="lt-phu">Chương trình chưa có bước nào để xem.</p>
  return (
    <div className="lt-chieu">
      <Code code={phim.code} ngu={ngu} dang={b.dong} loi={c.i === c.cuoi && phim.loi ? phim.dongLoi : undefined} nhan="Code đang chạy" />
      <div className="lt-chieu-phai">
        <LoiBuoc b={b} xong={c.i === c.cuoi && !phim.loi && !phim.day} />
        {c.i === c.cuoi && phim.loi && <p className="lt-loi"><Icon ten="canhBao" /> <Chu>{phim.loi}</Chu></p>}
        <div className="lt-o"><h3>Bộ nhớ</h3><BoNho buoc={b} ngu={ngu} code={phim.code} /></div>
        <div className="lt-o"><h3>Màn hình</h3><ManHinh man={man} trong="Chưa in gì." /></div>
      </div>
      <NutChieu c={c} />
    </div>
  )
}
