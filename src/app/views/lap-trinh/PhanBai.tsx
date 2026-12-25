import { useMemo, useState } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { chayGon } from '../../models/lap-trinh/cham.ts'
import { canhTai, quayPhim, type Phim } from '../../models/lap-trinh/chieu.ts'
import { gonLai, lay, LOI_KHUNG, maDep, type BaiHoc, type NutChinh, type TheHoc, type ViDuThat } from '../../models/lap-trinh/khoaHoc.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { useCanhThat } from '../../viewmodels/lap-trinh/useCanhThat.ts'
import { useChieu } from '../../viewmodels/lap-trinh/useChieu.ts'
import { BoChieu, LoiBuoc, NutChieu } from './BoChieu.tsx'
import { CanhThat } from './canh/CanhThat.tsx'
import { Chu, Code } from './Code.tsx'
import { LopPhu } from './LopPhu.tsx'
import { ManHinh } from './ManHinh.tsx'
import { XuongThu } from './XuongThu.tsx'

/** Một thẻ lý thuyết: đọc, xem code, bấm chạy tại chỗ, muốn thì sửa rồi chạy lại. */
function TheLyThuyet({ the, so, ngu }: { the: TheHoc; so: number; ngu: Ngu }) {
  const code = the.code === undefined ? null : gonLai(lay(the.code, ngu), ngu)
  const [chay, datChay] = useState(false)
  const [sua, datSua] = useState(false)
  const kq = useMemo(() => (chay && code !== null ? chayGon(code, ngu, the.vao ?? '') : null), [chay, code, ngu, the.vao])
  return (
    <article className="lt-the">
      <span className="lt-the-so" aria-hidden="true">{so}</span>
      <h2>{lay(the.ten, ngu)}</h2>
      <p><Chu>{lay(the.chu, ngu)}</Chu></p>
      {code !== null && (
        <div className="lt-mau">
          <Code code={code} ngu={ngu} soDong={code.includes('\n')} nhan="Code mẫu" />
          {kq && <ManHinh man={kq.man} trong={kq.loi ? undefined : 'Chạy xong, không in gì.'} duoi={kq.loi && <span className="lt-man-loi">{kq.loi.cau}</span>} />}
          <div className="lt-hang-nut">
            <button type="button" className="nut nut-nho" aria-pressed={chay} onClick={() => datChay(!chay)}><Icon ten={chay ? 'dong' : 'chay'} /> {chay ? 'Ẩn kết quả' : 'Chạy'}</button>
            <button type="button" className="nut nut-nho" onClick={() => datSua(true)}><Icon ten="banNhap" /> Sửa thử</button>
          </div>
        </div>
      )}
      {sua && code !== null && (
        <LopPhu nhan="Sửa thử code" dong={() => datSua(false)}>
          <XuongThu ngu={ngu} dau={code} goc={code} ra={<button type="button" className="nut lt-nut-o" aria-label="Đóng" onClick={() => datSua(false)}><Icon ten="dong" /></button>} />
        </LopPhu>
      )}
    </article>
  )
}
export function PhanHieu({ bai, ngu }: { bai: BaiHoc; ngu: Ngu }) {
  const nho = lay(bai.nho.code, ngu)
  return (
    <div className="lt-hieu">
      {bai.hoc.map((t, i) => <TheLyThuyet key={i} the={t} so={i + 1} ngu={ngu} />)}
      <aside className="lt-ghim">
        <section className="lt-nho-nhanh"><h2><Icon ten="ghim" /> Nhớ nhanh</h2><Code code={gonLai(nho, ngu)} ngu={ngu} soDong={false} nhan="Mẫu cần nhớ" /><p><Chu>{lay(bai.nho.chu, ngu)}</Chu></p></section>
        {ngu !== 'py' && bai.id === 'nhap-xuat' && (
          <details className="lt-khung-du"><summary>Khung đầy đủ của chương trình</summary><p>{LOI_KHUNG}</p><Code code={maDep('// code của bạn', ngu)} ngu={ngu} soDong={false} nhan="Khung chương trình" /></details>
        )}
        <section className="lt-trong-ai"><Mascot mood="nghi" size={64} /><div><h2>Trong AI</h2><p><Chu>{bai.trongAI}</Chu></p></div></section>
      </aside>
    </div>
  )
}

export function PhanXem({ bai, ngu }: { bai: BaiHoc; ngu: Ngu }) {
  const [i, dat] = useState(0)
  const phim = useMemo(() => quayPhim(gonLai(lay(bai.moPhong[i].code, ngu), ngu), ngu, bai.moPhong[i].vao), [bai, i, ngu])
  return (
    <div className="lt-xem">
      {bai.moPhong.length > 1 && (
        <div className="lt-chon-mp" role="group" aria-label="Chọn chương trình">
          {bai.moPhong.map((m, j) => <button key={m.ten} type="button" className="nut nut-nho" aria-pressed={i === j} onClick={() => dat(j)}>{m.ten}</button>)}
        </div>
      )}
      <BoChieu key={i} phim={phim} ngu={ngu} />
    </div>
  )
}

function Nut({ n, gt, dat }: { n: NutChinh; gt: string; dat: (v: string) => void }) {
  if (n.k === 'chon')
    return (
      <div className="lt-nut" role="group" aria-label={n.ten}>
        <span>{n.ten}</span>
        <div className="nhom-nut">{n.cac.map(([v, ten]) => <button key={v} type="button" className="nut nut-nho" aria-pressed={gt === v} onClick={() => dat(v)}>{ten}</button>)}</div>
      </div>
    )
  if (n.k === 'chu')
    return <label className="lt-nut"><span>{n.ten}</span><input value={gt} maxLength={n.toiDa} autoComplete="off" spellCheck={false} onChange={(e) => dat(e.target.value)} /></label>
  const buoc = n.buoc ?? 1
  const x = +gt
  const toi = (v: number) => dat(String(+Math.min(n.den, Math.max(n.tu, v)).toFixed(4)))
  return (
    <div className="lt-nut">
      <span>{n.ten}</span>
      <div className="lt-nut-so">
        <button type="button" className="nut lt-nut-o" aria-label={`Giảm ${n.ten}`} disabled={x <= n.tu} onClick={() => toi(x - buoc)}><Icon ten="bot" /></button>
        <input type="range" min={n.tu} max={n.den} step={buoc} value={x} aria-label={n.ten} onChange={(e) => dat(e.target.value)} />
        <button type="button" className="nut lt-nut-o" aria-label={`Tăng ${n.ten}`} disabled={x >= n.den} onClick={() => toi(x + buoc)}><Icon ten="them" /></button>
        <output>{gt.replace('.', ',')}{n.donVi ? ` ${n.donVi}` : ''}</output>
      </div>
    </div>
  )
}
/** Dài hay ngắn thì cả phim cũng chiếu trong khoảng mười giây. */
const nhipCanh = (n: number) => Math.min(1200, Math.max(320, 11000 / Math.max(1, n)))
function CanhChieu({ vd, phim, gt, ngu, dauTien }: { vd: ViDuThat; phim: Phim; gt: readonly string[]; ngu: Ngu; dauTien: boolean }) {
  const n = phim.buoc.length
  const c = useChieu(n, nhipCanh(n), dauTien, dauTien ? 0 : n - 1)
  const luc = useMemo(() => canhTai(phim, c.i), [phim, c.i])
  return (
    <>
      <div className="lt-canh-khung">
        <CanhThat ten={vd.canh} c={luc} nut={gt} />
        <NutChieu c={c} />
      </div>
      <div className="lt-canh-code">
        {luc.buoc && <LoiBuoc b={luc.buoc} />}
        <Code code={phim.code} ngu={ngu} dang={luc.buoc?.dong} nhan="Chương trình của cảnh này" />
      </div>
    </>
  )
}
export function PhanDoiThuong({ bai, ngu }: { bai: BaiHoc; ngu: Ngu }) {
  const vd = bai.that
  const t = useCanhThat(vd, ngu)
  const khoa = t.gui.join('\u0001')
  const [dau] = useState(khoa)
  const [daChinh, datDaChinh] = useState(false)
  const chinh = (i: number, v: string) => { datDaChinh(true); t.chinh(i, v) }
  return (
    <div className="lt-doi-thuong">
      <header><h2>{vd.ten}</h2><p><Chu>{vd.boiCanh}</Chu></p></header>
      <CanhChieu key={khoa} vd={vd} phim={t.phim} gt={t.gui} ngu={ngu} dauTien={khoa === dau && !daChinh} />
      <div className="lt-cac-nut">
        {vd.nut.map((n, i) => <Nut key={n.ten} n={n} gt={t.gt[i]} dat={(v) => chinh(i, v)} />)}
        <p className="lt-nhac"><Icon ten="den" /> <span><Chu>{vd.thu}</Chu></span></p>
      </div>
    </div>
  )
}
