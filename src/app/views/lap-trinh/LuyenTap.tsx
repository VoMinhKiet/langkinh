import { useMemo, useState, type ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { chamDien, chamViet, chamXep, dungBoCau, type CauHoi, type KetQuaThu, type Manh2 } from '../../models/lap-trinh/cham.ts'
import type { BaiHoc } from '../../models/lap-trinh/khoaHoc.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { apSua } from '../../models/lap-trinh/soan.ts'
import { toMau } from '../../models/lap-trinh/toMau.ts'
import { useBanPhim } from '../../viewmodels/lap-trinh/useBanPhim.ts'
import { useSoan } from '../../viewmodels/lap-trinh/useSoan.ts'
import type { useTienDo } from '../../viewmodels/lap-trinh/useTienDo.ts'
import { Chu, Code, DongCode } from './Code.tsx'
import { LopPhu } from './LopPhu.tsx'
import { TheLoi } from './ManHinh.tsx'
import { XuongCode } from './XuongCode.tsx'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'

type Bao = 'chua' | 'dung' | 'sai'
interface CauProps<K extends CauHoi['k']> {
  c: CauHoi & { k: K }
  ngu: Ngu
  /** Đã làm đúng (hoặc đang xem đáp án) thì khóa lại. */
  khoa: boolean
  xemDap: boolean
  bao: (dung: boolean) => void
}
const LOAI: Record<CauHoi['k'], string> = { chon: 'Chọn một đáp án', dien: 'Điền chỗ trống', xep: 'Xếp dòng', loi: 'Tìm dòng sai', viet: 'Tự viết' }

function CauChon({ c, ngu, khoa, xemDap, bao }: CauProps<'chon'>) {
  const [da, dat] = useState<readonly number[]>([])
  return (
    <>
      {c.code && <Code code={c.code} ngu={ngu} nhan="Code của câu hỏi" />}
      <div className="lt-chon" data-code={c.laCode || undefined} data-ngan={c.chon.every((t) => t.length <= 9) || undefined}>
        {c.chon.map((t, i) => {
          const dung = (khoa || xemDap) && i === c.dung
          const sai = da.includes(i) && i !== c.dung
          return (
            <button key={t} type="button" className="lt-lua" data-cham={dung ? 'dung' : sai ? 'sai' : undefined} disabled={khoa || sai} onClick={() => { dat([...da, i]); bao(i === c.dung) }}>
              <b aria-hidden="true">{'ABCD'[i]}</b><span>{t}</span>{dung && <Icon ten="dung" />}{sai && <Icon ten="dong" />}
            </button>
          )
        })}
      </div>
    </>
  )
}

function CauDien({ c, ngu, khoa, xemDap, bao }: CauProps<'dien'>) {
  const [dien, dat] = useState<readonly (number | null)[]>(() => c.dung.map(() => null))
  const [cham, datCham] = useState(false)
  const hien = xemDap ? c.dung : dien.map((d) => (d === null ? '' : c.manh[d]))
  const cho = dien.indexOf(null)
  const dat1 = (i: number, m: number | null) => { datCham(false); dat(dien.map((d, j) => (j === i ? m : d))) }
  // Ghép code có dấu giữ chỗ rồi mới tô màu, để từng ô nằm đúng trong dòng của nó.
  const dong = useMemo(() => c.khuc.map((k, i) => (i ? `\ue000${i - 1}\ue001` : '') + k).join('').split('\n'), [c])
  return (
    <>
      <pre className="lt-code" data-so aria-label="Code cần điền">
        {dong.map((d, n) => (
          <span key={n} className="lt-dong" data-n={n + 1} style={{ '--le': `${d.match(/^ */)![0].length}ch` } as React.CSSProperties}>
            {d.split(/\ue000(\d+)\ue001/).map((p, i) => {
              if (i % 2 === 0) return <DongCode key={i} manh={toMau(p, ngu)[0]} />
              const o = +p
              return <button key={i} type="button" className="lt-trong" data-co={hien[o] ? true : undefined} data-cho={!khoa && !xemDap && o === cho ? true : undefined} data-cham={khoa || xemDap ? 'dung' : cham ? 'sai' : undefined} disabled={khoa || xemDap || dien[o] === null} aria-label={hien[o] ? `Ô ${o + 1}: ${hien[o]}. Bấm để bỏ ra` : `Ô trống ${o + 1}`} onClick={() => dat1(o, null)}>{hien[o] || '\u00a0'}</button>
            })}
            {d ? null : ' '}
          </span>
        ))}
      </pre>
      {!khoa && !xemDap && (
        <>
          <div className="lt-manh" role="group" aria-label="Các mảnh để điền">
            {c.manh.map((m, i) => <button key={i} type="button" className="lt-manh-o" disabled={dien.includes(i) || cho < 0} onClick={() => dat1(cho, i)}>{m}</button>)}
          </div>
          <button type="button" className="nut nut-chinh lt-kiem" disabled={cho >= 0} onClick={() => { const ok = chamDien(c, dien.map((d) => c.manh[d!]), ngu); datCham(!ok); bao(ok) }}><Icon ten="dung" /> Kiểm tra</button>
        </>
      )}
    </>
  )
}

function CauXep({ c, ngu, khoa, xemDap, bao }: CauProps<'xep'>) {
  const [xep, dat] = useState<readonly number[]>([])
  const [cham, datCham] = useState(false)
  const tra = new Map(c.manh.map((m) => [m.id, m]))
  const con = c.manh.filter((m) => !xep.includes(m.id))
  const hien: readonly Manh2[] = xemDap ? c.dung.map((chu, id) => ({ chu, id })) : xep.map((id) => tra.get(id)!)
  const dong = (m: Manh2) => <DongCode manh={toMau(m.chu, ngu)[0]} />
  const le = (m: Manh2) => ({ '--le': `${m.chu.match(/^ */)![0].length}ch` }) as React.CSSProperties
  return (
    <>
      <ol className="lt-xep" data-cham={khoa || xemDap ? 'dung' : cham ? 'sai' : undefined} aria-label="Chương trình đang xếp">
        {hien.map((m, i) => <li key={m.id}><button type="button" className="lt-dong" style={le(m)} disabled={khoa || xemDap} aria-label={`Dòng ${i + 1}: ${m.chu.trim()}. Bấm để bỏ ra`} onClick={() => { datCham(false); dat(xep.filter((x) => x !== m.id)) }}>{dong(m)}</button></li>)}
        {!khoa && !xemDap && hien.length < c.dung.length && <li className="lt-xep-cho">{hien.length ? `Dòng ${hien.length + 1}` : 'Chạm vào các dòng bên dưới theo đúng thứ tự'}</li>}
      </ol>
      {!khoa && !xemDap && (
        <>
          <div className="lt-kho" role="group" aria-label="Các dòng chưa xếp">
            {con.map((m) => <button key={m.id} type="button" className="lt-dong" style={le(m)} disabled={hien.length >= c.dung.length} onClick={() => { datCham(false); dat([...xep, m.id]) }}>{dong(m)}</button>)}
          </div>
          <button type="button" className="nut nut-chinh lt-kiem" disabled={xep.length < c.dung.length} onClick={() => { const ok = chamXep(c, xep.map((id) => tra.get(id)!.chu), ngu); datCham(!ok); bao(ok) }}><Icon ten="dung" /> Kiểm tra</button>
        </>
      )}
    </>
  )
}

function CauLoi({ c, ngu, khoa, xemDap, bao }: CauProps<'loi'>) {
  const [da, dat] = useState<Readonly<Record<number, 'dung' | 'sai'>>>({})
  const xong = khoa || xemDap
  const moi = useMemo(() => { const d = c.code.split('\n'); d[c.dong - 1] = c.sua; return d.join('\n') }, [c])
  return (
    <>
      <Code code={c.code} ngu={ngu} nhan="Code có một dòng sai" bam={xong ? undefined : (n) => { dat({ ...da, [n]: n === c.dong ? 'dung' : 'sai' }); bao(n === c.dong) }} daBam={xong ? { [c.dong]: 'sai' } : da} />
      {xong && <><p className="lt-phu">Sửa lại thành:</p><Code code={moi} ngu={ngu} daBam={{ [c.dong]: 'dung' }} nhan="Code đã sửa" /></>}
    </>
  )
}

const chuVao = (v: string) => v.split('\n').join(', ')
function KetQuaCham({ kq, suaGiup }: { kq: readonly KetQuaThu[] | null; suaGiup: (k: KetQuaThu) => void }) {
  if (!kq) return <p className="lt-phu lt-cho-ra">Viết xong bấm Kiểm tra. Máy sẽ chạy thử với vài bộ dữ liệu rồi so kết quả.</p>
  const loi = kq.find((k) => k.loi)
  if (loi?.loi) return <><TheLoi cau={loi.loi.cau} goiY={loi.loi.goiY} dong={loi.dongLoi} sua={loi.sua} suaGiup={() => suaGiup(loi)} />{loi.vao && <p className="lt-phu">Lúc chạy thử với dữ liệu nhập: {chuVao(loi.vao)}</p>}</>
  return (
    <ul className="lt-thu">
      {kq.map((k, i) => (
        <li key={i} data-dat={k.dat || undefined}>
          <Icon ten={k.dat ? 'dung' : 'dong'} />
          <div>
            {k.vao && <p>Nhập <code>{chuVao(k.vao)}</code></p>}
            {k.dat ? <p>In ra đúng <code>{k.mongDoi.split('\n').join(' | ')}</code></p> : <>
              <p><strong>{k.nhan}</strong></p>
              <dl><div><dt>Cần in</dt><dd>{k.mongDoi}</dd></div><div><dt>Bạn in</dt><dd>{k.ra || 'chưa in gì'}</dd></div></dl>
            </>}
          </div>
        </li>
      ))}
    </ul>
  )
}
function CauViet({ c, ngu, xemDap, bao }: CauProps<'viet'>) {
  const soan = useSoan(c.khung)
  const phim = useBanPhim()
  const nho = useManHinhNho() || phim.cham
  const [mo, datMo] = useState(false)
  const [kq, datKq] = useState<readonly KetQuaThu[] | null>(null)
  const dat = Boolean(kq?.every((k) => k.dat))
  const kiem = () => {
    const k = chamViet(c, soan.s.chu, ngu)
    datKq(k)
    bao(k.every((x) => x.dat))
  }
  const loi = kq?.find((k) => k.loi)
  const suaGiup = (k: KetQuaThu) => { if (k.sua) { soan.sua(apSua(soan.s.chu, k.sua)); datKq(null) } }
  const xuong = (ra?: ReactNode, de?: ReactNode) => (
    <XuongCode ngu={ngu} soan={soan} phim={phim} ra={ra} de={de} nhan="Ô viết code" chinh={{ nhan: 'Kiểm tra', lam: kiem }} coKetQua={kq !== null} loi={loi?.dongLoi}
      ketQua={<>{dat && nho && <button type="button" className="nut nut-chinh" onClick={() => datMo(false)}><Icon ten="dung" /> Đúng hết, đóng lại</button>}<KetQuaCham kq={kq} suaGiup={suaGiup} /></>} />
  )
  return (
    <>
      {nho ? (
        <>
          {soan.s.chu.trim() && <Code code={soan.s.chu} ngu={ngu} nhan="Code bạn đang viết" />}
          <button type="button" className={`nut lt-kiem${dat ? '' : ' nut-chinh'}`} onClick={() => datMo(true)}><Icon ten="banNhap" /> {soan.s.chu === c.khung ? 'Viết code' : 'Viết tiếp'}</button>
          {mo && <LopPhu nhan="Viết code" dong={() => datMo(false)}>{xuong(<button type="button" className="nut lt-nut-o" aria-label="Đóng" onClick={() => datMo(false)}><Icon ten="dong" /></button>, <p><Chu>{c.de}</Chu></p>)}</LopPhu>}
        </>
      ) : xuong()}
      {xemDap && <><p className="lt-phu">Một cách viết:</p><Code code={c.mau} ngu={ngu} nhan="Lời giải mẫu" /></>}
    </>
  )
}

function Cau(p: CauProps<CauHoi['k']>) {
  const { c } = p
  if (c.k === 'chon') return <CauChon {...p} c={c} />
  if (c.k === 'dien') return <CauDien {...p} c={c} />
  if (c.k === 'xep') return <CauXep {...p} c={c} />
  if (c.k === 'loi') return <CauLoi {...p} c={c} />
  return <CauViet {...p} c={c} />
}

function MotCau({ c, so, ngu, daDung, dung, sau }: { c: CauHoi; so: number; ngu: Ngu; daDung: boolean; dung: () => void; sau: ReactNode }) {
  const [bao, datBao] = useState<Bao>('chua')
  const [lanSai, datLanSai] = useState(0)
  const [xemDap, datXemDap] = useState(false)
  const [goiY, datGoiY] = useState(false)
  const xong = bao === 'dung'
  return (
    <article className="lt-cau" aria-labelledby={`cau-${so}`}>
      <header>
        <span className="lt-loai">{LOAI[c.k]}</span>
        {daDung && bao === 'chua' && <span className="lt-da"><Icon ten="dung" /> Đã làm đúng</span>}
        <h3 id={`cau-${so}`}><Chu>{`Câu ${so}. ${c.de}`}</Chu></h3>
      </header>
      <Cau c={c} ngu={ngu} khoa={xong && c.k !== 'viet'} xemDap={xemDap} bao={(d) => {
        datBao(d ? 'dung' : 'sai')
        if (d && !xemDap) dung()
        if (!d) datLanSai(lanSai + 1)
      }} />
      <div className="lt-bao" role="status" data-cham={xong ? 'dung' : bao === 'sai' ? 'sai' : undefined}>
        {xong && <p><strong>Đúng rồi.</strong> <Chu>{c.giai}</Chu></p>}
        {bao === 'sai' && !xemDap && <p><strong>Chưa đúng.</strong> {c.k === 'viet' ? 'Xem kết quả chạy thử rồi sửa lại.' : 'Thử lại nhé.'}</p>}
        {xemDap && !xong && <p><Chu>{c.giai}</Chu></p>}
        {goiY && c.goiY && !xong && !xemDap && <p><strong>Gợi ý:</strong> <Chu>{c.goiY}</Chu></p>}
      </div>
      <footer>
        {!xong && !xemDap && c.goiY && !goiY && <button type="button" className="nut nut-nho" onClick={() => datGoiY(true)}><Icon ten="den" /> Gợi ý</button>}
        {!xong && !xemDap && (lanSai > 1 || (c.k === 'viet' && lanSai > 0)) && <button type="button" className="nut nut-nho" onClick={() => datXemDap(true)}><Icon ten="xem" /> Xem đáp án</button>}
        {sau}
      </footer>
    </article>
  )
}

/** Mười câu luyện tập của một bài, làm từng câu một. */
export function LuyenTap({ bai, ngu, td, cau, doiCau, hetBai }: { bai: BaiHoc; ngu: Ngu; td: ReturnType<typeof useTienDo>; cau: number; doiCau: (i: number) => void; hetBai: ReactNode }) {
  const bo = useMemo(() => dungBoCau(bai, ngu), [bai, ngu])
  const [lan, datLan] = useState(0)
  const n = td.soDung(bai.id)
  const c = bo[cau]
  return (
    <div className="lt-luyen">
      <nav className="lt-so-cau" aria-label="Chọn câu">
        {bo.map((_, i) => <button key={i} type="button" data-dung={td.daDung(bai.id, i) || undefined} aria-current={i === cau ? 'step' : undefined} aria-label={`Câu ${i + 1}${td.daDung(bai.id, i) ? ', đã đúng' : ''}`} onClick={() => doiCau(i)}>{td.daDung(bai.id, i) && i !== cau ? <Icon ten="dung" /> : i + 1}</button>)}
      </nav>
      {c ? (
        <MotCau key={`${ngu}-${bai.id}-${cau}-${lan}`} c={c} so={cau + 1} ngu={ngu} daDung={td.daDung(bai.id, cau)} dung={() => td.dung(bai.id, cau)}
          sau={<button type="button" className="nut lt-tiep" onClick={() => doiCau(cau + 1)}>{cau + 1 < bo.length ? 'Câu tiếp' : 'Xem kết quả'} <Icon ten="phai" /></button>} />
      ) : (
        <div className="lt-het">
          <p className="lt-het-so">{n}<small>/{bo.length} câu đúng</small></p>
          <p>{n === bo.length ? 'Đúng hết cả mười câu. Tuyệt!' : 'Bấm vào số câu chưa có dấu để làm lại câu đó.'}</p>
          <div className="lt-hang-nut">
            {n > 0 && <button type="button" className="nut nut-nho" onClick={() => { td.lamLai(bai.id); datLan(lan + 1); doiCau(0) }}><Icon ten="datLai" /> Xóa kết quả, làm lại</button>}
            {hetBai}
          </div>
        </div>
      )}
    </div>
  )
}
