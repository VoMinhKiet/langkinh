import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'
import { Icon } from '../../../engine/views/Icon.tsx'
import { Mascot } from '../../../engine/views/Mascot.tsx'
import { KHUNG_GON, KHUNG_MOI, lay } from '../../models/lap-trinh/khoaHoc.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { CAC_BAI, CHANG, changCua, KHAU_HIEU, layNgonNgu, LOI_KHAU_HIEU, NGON_NGU, SO_BAI, TEN_CONG_CU, type NgonNgu } from '../../models/lap-trinh/mucLuc.ts'
import { CAC_PHAN, docPhan, phanSau, type PhanBai } from '../../models/lap-trinh/phanBai.ts'
import { baiSau, DAU_CHANG, SO_CAU, soThuTu } from '../../models/lap-trinh/tienDo.ts'
import { PREF_LT_NHAP } from '../../models/preferences.ts'
import { useBaiHoc } from '../../viewmodels/lap-trinh/useBaiHoc.ts'
import { useBanPhim } from '../../viewmodels/lap-trinh/useBanPhim.ts'
import { useTienDo } from '../../viewmodels/lap-trinh/useTienDo.ts'
import { usePersistentState } from '../../viewmodels/usePersistentState.ts'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { NutMayChieu } from '../components/NutMayChieu.tsx'
import { SettingsMenu } from '../components/SettingsMenu.tsx'
import { HinhNgu } from '../lap-trinh/HinhNgu.tsx'
import { LopPhu } from '../lap-trinh/LopPhu.tsx'
import { LuyenTap } from '../lap-trinh/LuyenTap.tsx'
import { PhanDoiThuong, PhanHieu, PhanXem } from '../lap-trinh/PhanBai.tsx'
import { DongCode } from '../lap-trinh/Code.tsx'
import { toMau } from '../../models/lap-trinh/toMau.ts'
import { XuongThu } from '../lap-trinh/XuongThu.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'

const TONG = SO_BAI * SO_CAU

/** Vòng tròn cho biết đã đúng mấy câu. */
function Vong({ n, tren = SO_CAU }: { n: number; tren?: number }) {
  return (
    <span className="lt-vong" data-du={n >= tren || undefined} aria-label={`Đúng ${n} trên ${tren} câu`} role="img">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" pathLength="100" style={{ strokeDashoffset: 100 - (n / tren) * 100 }} data-n={n || undefined} /></svg>
      {n >= tren ? <Icon ten="dung" /> : <b aria-hidden="true">{n}</b>}
    </span>
  )
}

function ChonNgonNgu() {
  useTieuDeTrang(TEN_CONG_CU)
  const td = useTienDo('py')
  return (
    <div className="lap-trinh lt-cua">
      <header className="lt-khau-hieu">
        <Mascot mood="vui" size={124} />
        <div><p className="lt-ten-muc">{TEN_CONG_CU}</p><h1>{KHAU_HIEU}</h1><p>{LOI_KHAU_HIEU}</p></div>
      </header>
      <h2>Chọn một ngôn ngữ để bắt đầu</h2>
      <ul className="lt-ba-the">
        {NGON_NGU.map((n) => {
          const da = td.tongCua(n.id)
          return (
            <li key={n.id}>
              <Link to={`/lap-trinh/${n.id}`} data-ngu={n.id} className="lt-the-ngu">
                <HinhNgu ngu={n.id} />
                <strong>{n.ten}</strong>
                <span className="lt-hop">{n.hop}</span>
                <span className="lt-dung">{n.dung}</span>
                <code className="lt-chao"><DongCode manh={toMau(n.chao, n.id)[0]} /></code>
                <span className="lt-vao">{da ? `Học tiếp, đã đúng ${da} câu` : 'Vào học'} <Icon ten="phai" /></span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function LoTrinhHoc({ n }: { n: NgonNgu }) {
  useTieuDeTrang(`${n.ten} · ${TEN_CONG_CU}`)
  const td = useTienDo(n.id)
  const tiep = td.tiep
  return (
    <div className="lap-trinh lt-lo-trinh">
      <div className="lt-dau">
        <Link to="/lap-trinh" className="nut lt-nut-o" aria-label="Về trang chọn ngôn ngữ"><Icon ten="trai" /></Link>
        <h1>{n.ten}</h1>
        <nav className="nhom-nut" aria-label="Đổi ngôn ngữ">
          {NGON_NGU.map((x) => <Link key={x.id} to={`/lap-trinh/${x.id}`} replace className="nut nut-nho" aria-current={x.id === n.id ? 'page' : undefined}>{x.ten}</Link>)}
        </nav>
      </div>
      <div className="lt-hai-cot">
        <aside className="lt-canh-ben">
          {tiep ? (
            <Link to={`/lap-trinh/${n.id}/${tiep.id}`} className="lt-hoc-tiep">
              <HinhNgu ngu={n.id} />
              <span><small>{td.tong ? 'Học tiếp' : 'Bắt đầu từ đây'}</small><strong>{`Bài ${soThuTu(tiep.id)}. ${lay(tiep.ten, n.id)}`}</strong></span>
              <Icon ten="phai" />
            </Link>
          ) : (
            <p className="lt-hoc-tiep"><HinhNgu ngu={n.id} /><span><strong>Đúng hết {TONG} câu</strong><small>Thử thêm một ngôn ngữ nữa nhé.</small></span></p>
          )}
          <Link to={`/lap-trinh/${n.id}/viet`} className="lt-viet-tu-do"><Icon ten="banNhap" /><span><strong>Viết tự do</strong><small>Trang trống để gõ và chạy</small></span></Link>
          <p className="lt-tong"><progress max={TONG} value={td.tong} aria-label="Số câu đã đúng" /><span>{td.tong}/{TONG} câu đúng</span></p>
        </aside>
        <ol className="lt-cac-chang">
          {CHANG.map((c, i) => (
            <li key={c.ten} data-mau={c.mau}>
              <h2><span>{i + 1}</span>{c.ten}</h2>
              <ul>
                {c.bai.map((b, j) => {
                  const dung = td.soDung(b.id)
                  return (
                    <li key={b.id}>
                      <Link to={`/lap-trinh/${n.id}/${b.id}`} data-tiep={b === tiep || undefined}>
                        <span className="lt-so-bai">{DAU_CHANG[i] + j}</span>
                        <span><strong>{lay(b.ten, n.id)}</strong><small>{lay(b.mot, n.id)}</small></span>
                        <Vong n={dung} />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function TrangBai({ ngu, id }: { ngu: Ngu; id: string }) {
  const nap = useBaiHoc(id)
  const muc = CAC_BAI.find((b) => b.id === id)!
  const [tim, datTim] = useSearchParams()
  const phan = docPhan(tim.get('phan'))
  const di = useNavigate()
  const td = useTienDo(ngu)
  const { projector, toggleProjector } = useProjectorMode()
  const nho = useManHinhNho()
  const [cau, datCau] = useState(() => { const i = Array.from({ length: SO_CAU }, (_, k) => k).find((k) => !td.daDung(id, k)); return i ?? 0 })
  const ten = lay(muc.ten, ngu)
  const sau = baiSau(id)
  const tiep = phanSau(phan)
  useTieuDeTrang(ten)
  const doiPhan = (p: PhanBai) => { datTim(p === 'hieu' ? {} : { phan: p }, { replace: true }); window.scrollTo(0, 0) }
  const doiCau = useCallback((i: number) => { datCau(i); window.scrollTo(0, 0) }, [])

  return (
    <div className="lap-trinh lt-bai" data-mau={changCua(id)!.mau}>
      <div className="lt-dau">
        <Link to={`/lap-trinh/${ngu}`} className="nut lt-nut-o" aria-label="Về danh sách bài"><Icon ten="trai" /></Link>
        <h1><small>Bài {soThuTu(id)}</small>{ten}</h1>
        <select className="nut nut-nho lt-chon-ngu" aria-label="Ngôn ngữ" value={ngu} onChange={(e) => void di(`/lap-trinh/${e.target.value}/${id}${phan === 'hieu' ? '' : `?phan=${phan}`}`, { replace: true })}>
          {NGON_NGU.map((n) => <option key={n.id} value={n.id}>{n.ten}</option>)}
        </select>
        {!nho && <NutMayChieu bat={projector} doi={toggleProjector} gon />}
        <SettingsMenu />
      </div>
      <nav className="lt-phan" aria-label="Các phần của bài">
        {CAC_PHAN.map((p) => (
          <button key={p.id} type="button" aria-current={p.id === phan ? 'step' : undefined} onClick={() => doiPhan(p.id)}>
            <Icon ten={p.icon} /><span>{p.ten}</span>{p.id === 'luyen' && td.soDung(id) > 0 && <b aria-label={`đúng ${td.soDung(id)} câu`}>{td.soDung(id)}</b>}
          </button>
        ))}
      </nav>
      {nap.luc === 'dang-tai' && <p role="status">Đang mở bài...</p>}
      {nap.luc === 'loi' && <div role="alert" className="rong"><p>Không tải được bài này. Bạn kiểm tra kết nối mạng rồi thử lại nhé.</p><button type="button" className="nut" onClick={() => window.location.reload()}>Tải lại trang</button></div>}
      {nap.luc === 'co' && (
        <div key={phan} className="lt-than">
          {phan === 'hieu' && <PhanHieu bai={nap.bai} ngu={ngu} />}
          {phan === 'xem' && <PhanXem bai={nap.bai} ngu={ngu} />}
          {phan === 'that' && <PhanDoiThuong bai={nap.bai} ngu={ngu} />}
          {phan === 'luyen' && <LuyenTap bai={nap.bai} ngu={ngu} td={td} cau={cau} doiCau={doiCau} hetBai={sau ? <Link to={`/lap-trinh/${ngu}/${sau.id}`} className="nut nut-chinh">Bài {soThuTu(sau.id)}. {lay(sau.ten, ngu)} <Icon ten="phai" /></Link> : <Link to={`/lap-trinh/${ngu}`} className="nut nut-chinh">Về danh sách bài</Link>} />}
          {tiep && <button type="button" className="nut nut-chinh lt-sang" onClick={() => doiPhan(tiep.id)}>{tiep.sang} <Icon ten="phai" /></button>}
        </div>
      )}
    </div>
  )
}

function VietTuDo({ n }: { n: NgonNgu }) {
  useTieuDeTrang(`Viết ${n.ten}`)
  const [nhap, datNhap] = usePersistentState(PREF_LT_NHAP)
  const { cham } = useBanPhim()
  const nho = useManHinhNho() || cham
  const di = useNavigate()
  const dau = (nho ? KHUNG_GON : KHUNG_MOI)[n.id]
  const luu = useCallback((chu: string) => datNhap((x) => (x[n.id] === chu || (x[n.id] === undefined && chu === dau) ? x : { ...x, [n.id]: chu })), [datNhap, n.id, dau])
  const ve = `/lap-trinh/${n.id}`
  const xuong = <XuongThu ngu={n.id} dau={nhap[n.id] ?? dau} goc={dau} khiDoi={luu} ra={<><Link to={ve} className="nut lt-nut-o" aria-label={`Về trang ${n.ten}`}><Icon ten="trai" /></Link><h1 className="lt-ten-xuong">{nho ? n.ten : `Viết ${n.ten} tự do`}</h1></>} />
  return nho ? <LopPhu nhan={`Viết ${n.ten} tự do`} dong={() => void di(ve)}>{xuong}</LopPhu> : <div className="lap-trinh lt-viet">{xuong}</div>
}

/** Góc lập trình: chọn ngôn ngữ, đi theo lộ trình 18 bài, hoặc viết tự do. */
export default function LapTrinhPage() {
  const { ngu, bai } = useParams()
  if (!ngu) return <ChonNgonNgu />
  const n = layNgonNgu(ngu)
  if (!n) return <NotFoundPage />
  if (!bai) return <LoTrinhHoc n={n} />
  if (bai === 'viet') return <VietTuDo n={n} />
  if (!CAC_BAI.some((b) => b.id === bai)) return <NotFoundPage />
  return <TrangBai key={bai + n.id} ngu={n.id} id={bai} />
}
