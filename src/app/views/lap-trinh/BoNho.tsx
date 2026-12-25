import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { chiSoDung, khoiDungChung, so } from '../../models/lap-trinh/chieu.ts'
import type { Buoc, GiaTriXem, HopXem, Ngu } from '../../models/lap-trinh/may/coSo.ts'

interface NguCanh {
  ngu: Ngu
  doi: ReadonlySet<number>
  chung: ReadonlyMap<number, GiaTriXem>
  /** Dấu chỉ số dưới các ngăn: khóa "tên mảng" -> số thứ tự -> tên biến. */
  chiSo: ReadonlyMap<string, ReadonlyMap<string, string>>
}

/** Giá trị trong hộp. Mảng và bản ghi vẽ thành các ngăn, con trỏ vẽ thành chấm tròn để mũi tên đi ra. */
function GiaTri({ g, nc, ten }: { g: GiaTriXem; nc: NguCanh; ten: string }) {
  if (g.k === 'tro') return g.den === null ? <span className="o-gt" data-loai="rong">{g.t}</span> : <span className="o-tro" data-tro={`o${g.den}`} title={g.t}><i /><small>{g.t}</small></span>
  if (g.k === 'don') return <span className="o-gt" data-loai={g.loai}>{g.t || <i>trống</i>}</span>
  if (nc.chung.has(g.id)) return <span className="o-tro" data-tro={`k${g.id}`}><i /></span>
  return <Khoi g={g} nc={nc} ten={ten} />
}
function Khoi({ g, nc, ten }: { g: GiaTriXem & { k: 'mang' | 'ban-ghi' }; nc: NguCanh; ten: string }) {
  if (g.k === 'ban-ghi')
    return (
      <span className="o-ban-ghi">
        {g.o.map((o) => <span key={o.id} className="o-truong" data-o={`o${o.id}`} data-doi={nc.doi.has(o.id) || undefined}><small>{o.ten}</small><GiaTri g={o.gt} nc={nc} ten={o.ten} /></span>)}
      </span>
    )
  const bang = g.o.length > 0 && g.o.every((o) => o.gt.k === 'mang' && !nc.chung.has(o.gt.id))
  const cs = nc.chiSo.get(ten)
  if (bang) {
    const cot = Math.max(...g.o.map((o) => (o.gt.k === 'mang' ? o.gt.o.length : 0)))
    return (
      <span className="o-bang" style={{ gridTemplateColumns: `auto repeat(${cot}, minmax(1.9rem, auto))` }}>
        <i />{Array.from({ length: cot }, (_, j) => <small key={j}>{j}</small>)}
        {g.o.flatMap((h, i) => [
          <small key={`h${i}`}>{i}</small>,
          ...(h.gt.k === 'mang' ? h.gt.o : []).map((o, j) => <span key={o.id} className="o-ngan" data-o={`o${o.id}`} data-doi={nc.doi.has(o.id) || undefined} data-tai={cs?.has(`${i},${j}`) || undefined}><GiaTri g={o.gt} nc={nc} ten="" /></span>),
        ])}
      </span>
    )
  }
  return (
    <span className="o-day">
      {g.o.length === 0 && <span className="o-gt" data-loai="rong">chưa có ngăn nào</span>}
      {g.o.map((o, i) => {
        const dau = cs?.get(String(i))
        return (
          <span key={o.id} className="o-cot">
            <span className="o-ngan" data-o={`o${o.id}`} data-doi={nc.doi.has(o.id) || undefined} data-tai={dau ? true : undefined}><GiaTri g={o.gt} nc={nc} ten="" /></span>
            <small>{i}</small>
            {dau && <b>{dau}</b>}
          </span>
        )
      })}
    </span>
  )
}
function Hop({ h, nc }: { h: HopXem; nc: NguCanh }) {
  const lon = h.gt.k === 'mang' || h.gt.k === 'ban-ghi'
  return (
    <span className="o-hop" data-lon={(lon && !nc.chung.has((h.gt as { id: number }).id)) || undefined} data-o={`o${h.id}`} data-doi={nc.doi.has(h.id) || undefined}>
      <span className="o-ten">{h.ten}<small>{h.kieu}</small></span>
      <GiaTri g={h.gt} nc={nc} ten={h.ten} />
    </span>
  )
}

/** Các hộp nhớ tại một bước: mỗi hàm một khung, khung đang chạy nằm trên cùng, mũi tên vẽ đè lên. */
export function BoNho({ buoc, ngu, code }: { buoc: Buoc; ngu: Ngu; code: string }) {
  const goc = useRef<HTMLDivElement>(null)
  const [ten, datTen] = useState<string[]>([])
  const dung = useMemo(() => chiSoDung(code), [code])
  const nc = useMemo((): NguCanh => {
    const chiSo = new Map<string, Map<string, string>>()
    for (const k of buoc.khung) {
      const tim = (t?: string) => (t ? so(k.bien.find((b) => b.ten === t)?.gt) : null)
      for (const d of dung) {
        const i = tim(d.hang)
        const j = tim(d.cot)
        if (i === null || !k.bien.some((b) => b.ten === d.mang)) continue
        const m = chiSo.get(d.mang) ?? new Map<string, string>()
        const khoa = d.cot ? `${i},${j}` : String(i)
        m.set(khoa, m.has(khoa) && m.get(khoa) !== d.hang ? `${m.get(khoa)}, ${d.hang}` : d.hang)
        chiSo.set(d.mang, m)
      }
    }
    return { ngu, doi: new Set(buoc.doi), chung: khoiDungChung(buoc, ngu), chiSo }
  }, [buoc, ngu, dung])

  useLayoutEffect(() => {
    const g = goc.current
    if (!g) return
    const do_ = () => {
      const r = g.getBoundingClientRect()
      const kq: string[] = []
      g.querySelectorAll<HTMLElement>('[data-tro]').forEach((t) => {
        const dich = g.querySelector<HTMLElement>(t.dataset.tro!.startsWith('k') ? `[data-khoi="${t.dataset.tro}"]` : `[data-o="${t.dataset.tro}"]`)
        const cham = t.querySelector('i')
        if (!dich || !cham) return
        const a = cham.getBoundingClientRect()
        const b = dich.getBoundingClientRect()
        const x1 = a.left + a.width / 2 - r.left
        const y1 = a.top + a.height / 2 - r.top
        const xb = b.left - r.left
        const yb = b.top - r.top
        // Chạm vào cạnh gần nhất của ô đích, cong nhẹ cho khỏi đè lên chữ.
        const duoi = yb > y1 + 12
        const tren = yb + b.height < y1 - 12
        const x2 = duoi || tren ? Math.min(Math.max(x1, xb + 14), xb + b.width - 14) : xb > x1 ? xb : xb + b.width
        const y2 = duoi ? yb : tren ? yb + b.height : yb + b.height / 2
        const cong = duoi || tren ? `C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}` : `C${x1 + (x2 - x1) * 0.35} ${y1 - 26} ${x2 - (x2 - x1) * 0.25} ${y2 - 26} ${x2} ${y2}`
        kq.push(`M${x1} ${y1}${cong}`)
      })
      datTen((cu) => (cu.join() === kq.join() ? cu : kq))
    }
    do_()
    const theo = new ResizeObserver(do_)
    theo.observe(g)
    return () => theo.disconnect()
  }, [buoc, nc])

  const khung = [...buoc.khung].reverse()
  const coGi = khung.some((k) => k.bien.length) || buoc.dong_.length
  return (
    <div ref={goc} className="lt-nho">
      {!coGi && <p className="lt-phu">Chưa có hộp nào.</p>}
      {khung.map((k, i) => (k.bien.length || khung.length > 1 ? (
        <section key={khung.length - i} className="lt-khung" data-tren={i === 0 && khung.length > 1 || undefined}>
          {khung.length > 1 && <h4>{k.ten}</h4>}
          <div className="lt-hop-hang">{k.bien.map((b) => <Hop key={b.id} h={b} nc={nc} />)}{!k.bien.length && <span className="lt-phu">chưa có hộp</span>}</div>
        </section>
      ) : null))}
      {(nc.chung.size > 0 || buoc.dong_.length > 0) && (
        <section className="lt-khung" data-chung>
          <h4>{ngu === 'cpp' ? 'Vùng nhớ xin thêm' : 'Dữ liệu dùng chung'}</h4>
          <div className="lt-hop-hang">
            {[...nc.chung].map(([id, g]) => <span key={id} className="o-hop" data-lon data-khoi={`k${id}`}><Khoi g={g as GiaTriXem & { k: 'mang' }} nc={nc} ten="" /></span>)}
            {buoc.dong_.map((h) => <Hop key={h.id} h={h} nc={nc} />)}
          </div>
        </section>
      )}
      <svg className="lt-ten" aria-hidden="true">
        <defs><marker id="lt-dau-ten" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto"><path d="M0 0L10 5L0 10z" /></marker></defs>
        {ten.map((d, i) => <path key={i} d={d} markerEnd="url(#lt-dau-ten)" />)}
      </svg>
    </div>
  )
}
