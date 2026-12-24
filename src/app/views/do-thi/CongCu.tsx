import { useEffect, useRef, useState, type RefObject } from 'react'
import type { TenIcon } from '../../../engine/models/icon.ts'
import { Icon } from '../../../engine/views/Icon.tsx'
import { oGiaTri } from '../../models/do-thi/congCu.ts'
import { so } from '../../models/do-thi/so.ts'
import { TOI_DA, type CongCu, type DoThi } from '../../viewmodels/do-thi/DoThi.ts'
import { BangThongTin } from './chu.tsx'
import { docMauVe } from './mauVe.ts'
import { ONhapSo } from './ONhapSo.tsx'
import { luuAnh } from './veDoThi.ts'

const TEN: Record<CongCu, { icon: TenIcon; ten: string }> = {
  tiep: { icon: 'tiepTuyen', ten: 'Tiếp tuyến' },
  dt: { icon: 'dienTich', ten: 'Diện tích' },
  bang: { icon: 'bangSo', ten: 'Bảng giá trị' },
  cat: { icon: 'matCat', ten: 'Mặt cắt' },
}

/** Nút Công cụ ở góc hình. Đang dùng công cụ nào thì nút hiện tên nó, bấm để đóng. `khungCongCu`: chỗ hiện kết quả, để cuộn tới. */
export function NutCongCu({ dt, khungCongCu }: { dt: DoThi; khungCongCu: RefObject<HTMLElement | null> }) {
  const [mo, setMo] = useState(false)
  const vo = useRef<HTMLDivElement>(null)
  const nut = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!mo) return
    vo.current?.querySelector<HTMLButtonElement>('.dt-menu button:not(:disabled)')?.focus({ preventScroll: true })
    const ngoai = (e: PointerEvent) => {
      if (e.target instanceof Node && !vo.current?.contains(e.target)) setMo(false)
    }
    document.addEventListener('pointerdown', ngoai)
    return () => document.removeEventListener('pointerdown', ngoai)
  }, [mo])

  const dang = dt.congCu
  const phang = dt.che === '2'
  const muc = (icon: TenIcon, ten: string, lam: (nut: HTMLButtonElement) => void, khoa = false) => (
    <button
      key={ten}
      type="button"
      disabled={khoa}
      onClick={(e) => {
        setMo(false)
        nut.current?.focus({ preventScroll: true })
        lam(e.currentTarget)
      }}
    >
      <Icon ten={icon} /> {ten}
    </button>
  )
  const mucCongCu = (k: CongCu) =>
    muc(TEN[k].icon, TEN[k].ten, () => {
      dt.batCongCu(k)
      requestAnimationFrame(() => khungCongCu.current?.scrollIntoView({ block: 'nearest' }))
    }, phang && !dt.ham)
  return (
    <div
      ref={vo}
      className="dt-cong-cu"
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !mo) return
        setMo(false)
        nut.current?.focus()
      }}
    >
      {dang ? (
        <button ref={nut} type="button" className="dt-mo" aria-pressed="true" aria-label={`Đóng công cụ ${TEN[dang].ten}`} onClick={dt.dongCongCu}>
          <Icon ten={TEN[dang].icon} /> {TEN[dang].ten} <Icon ten="dong" />
        </button>
      ) : (
        <button ref={nut} type="button" className="dt-mo" aria-expanded={mo} onClick={() => setMo(!mo)}>
          <Icon ten="them" /> Công cụ
        </button>
      )}
      {mo && !dang && (
        <div className="dt-menu" role="group" aria-label="Công cụ">
          {muc('them', phang ? 'Vẽ thêm đồ thị' : 'Thêm hình thứ hai', dt.themHinh, dt.cacHinh.length >= TOI_DA[dt.che])}
          {phang ? (['tiep', 'dt', 'bang'] as const).map(mucCongCu) : mucCongCu('cat')}
          {!phang && muc('xoay', dt.tuXoay ? 'Dừng xoay' : 'Tự xoay', dt.doiTuXoay)}
          <hr />
          {muc('hoanTac', 'Hoàn tác', dt.hoanTac, !dt.coHoanTac)}
          {muc('luuAnh', 'Lưu ảnh', (o) => luuAnh(dt, docMauVe(o)))}
        </div>
      )}
    </div>
  )
}

function BangGiaTri({ dt }: { dt: DoThi }) {
  const cot = dt.ds['2'].flatMap(({ t: { ham, rong } }, i) => (ham && !rong ? [{ i, ham }] : []))
  return (
    <table>
      <thead>
        <tr>
          <th scope="col"><i>x</i></th>
          {cot.map(({ i }) => <th key={i} scope="col"><i>y</i>{cot.length > 1 && <sub>{i + 1}</sub>}</th>)}
        </tr>
      </thead>
      <tbody>
        {dt.coHoanhDo.map((x) => (
          <tr key={x}>
            <th scope="row">{so(x)}</th>
            {cot.map(({ i, ham }) => <td key={i}>{oGiaTri(ham(x))}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Phần nhập và kết quả của công cụ đang mở. */
export function KhungCongCu({ dt, ref }: { dt: DoThi; ref: RefObject<HTMLElement | null> }) {
  const k = dt.congCu
  if (!k) return null
  const { can, bang, cat, v3 } = dt
  return (
    <section ref={ref} className="dt-cc">
      <h2>{TEN[k].ten}</h2>
      {k === 'tiep' && (
        <>
          <p className="cc-o"><label>Tại <i>x</i> = <ONhapSo chu={dt.vietX(dt.tiep)} nhan="Hoành độ tiếp điểm" dat={dt.datTiep} /></label></p>
          <BangThongTin dong={dt.kqTiep?.dong ?? []} />
          <p className="cc-loi">{dt.kqTiep?.loi}</p>
        </>
      )}
      {k === 'dt' && (
        <>
          <p className="cc-o">
            <label>Từ <i>x</i> = <ONhapSo chu={dt.vietX(can[0])} nhan="Cận thứ nhất" dat={(x) => dt.datCan(0, x)} /></label>
            <label>đến <ONhapSo chu={dt.vietX(can[1])} nhan="Cận thứ hai" dat={(x) => dt.datCan(1, x)} /></label>
          </p>
          <BangThongTin dong={dt.kqDienTich?.dong ?? []} />
          {dt.loiDienTich && <p className="cc-loi">{dt.loiDienTich}</p>}
        </>
      )}
      {k === 'bang' && (
        <>
          <p className="cc-o">
            <label>Bắt đầu từ <ONhapSo chu={so(bang.tu)} nhan="Giá trị x đầu tiên" dat={(tu) => dt.datBang({ tu })} /></label>
            <label>cách nhau <ONhapSo chu={so(bang.buoc)} nhan="Khoảng cách giữa hai giá trị x" hopLe={(x) => x > 0} dat={(buoc) => dt.datBang({ buoc })} /></label>
          </p>
          <BangGiaTri dt={dt} />
        </>
      )}
      {k === 'cat' && (
        <>
          <div className="cc-o">
            <div className="nhom-nut dt-truc" role="group" aria-label="Cắt vuông góc với trục">
              {(['x', 'y', 'z'] as const).map((t, i) => (
                <button key={t} type="button" className="nut nut-nho" aria-pressed={cat.tr === i} aria-label={`Trục O${t}`} onClick={() => dt.datCat({ tr: i })}>{t}</button>
              ))}
            </div>
            <label><i>{'xyz'[cat.tr]}</i> = <ONhapSo chu={so(cat.h)} nhan="Vị trí mặt cắt, nhập số" dat={(h) => dt.datCat({ h })} /></label>
          </div>
          <input type="range" className="cc-tr" aria-label="Vị trí mặt cắt" min={-v3.R} max={v3.R} step={0.25} value={cat.h} onChange={(e) => dt.datCat({ h: e.target.valueAsNumber })} />
          <BangThongTin dong={dt.dongMatCat} />
          <p className="cc-loi">Ô nhỏ ở góc hình là mặt cắt khi nhìn thẳng vào.</p>
        </>
      )}
    </section>
  )
}
