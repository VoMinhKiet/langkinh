import { Link, useParams } from 'react-router'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'
import { SimStage } from '../../../engine/views/SimStage.tsx'
import { SimStageNho } from '../../../engine/views/SimStageNho.tsx'
import { useAutoPlay } from '../../viewmodels/useAutoPlay.ts'
import { useSim, type SimLoad } from '../../viewmodels/useSim.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { useVuaXem } from '../../viewmodels/useVuaXem.ts'
import { SettingsMenu } from '../components/SettingsMenu.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'

export function SimPage() {
  const { id } = useParams()
  const sim = useSim(id)
  const { autoPlay } = useAutoPlay()

  if (sim.status === 'khong-co') return <NotFoundPage />

  return <NoiDungBai key={sim.entry.meta.id} sim={sim} autoPlay={autoPlay} />
}

function NoiDungBai({ sim, autoPlay }: { sim: Exclude<SimLoad, { status: 'khong-co' }>; autoPlay: boolean }) {
  const { title, id } = sim.entry.meta
  const nho = useManHinhNho()
  useTieuDeTrang(title)
  useVuaXem(id)

  return (
    <>
      {nho ? (
        // Điện thoại: một thanh gọn thay cho đầu trang, để hình lên cao nhất có thể.
        <div className="dau-bai">
          <Link to="/" className="nut-ve" aria-label="Về danh sách bài">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <h1>{title}</h1>
          <SettingsMenu />
        </div>
      ) : (
        <>
          <p className="lien-ket-ve">
            <Link to="/">← Danh sách bài</Link>
          </p>
          <h1 className="tieu-de-bai">{title}</h1>
        </>
      )}
      {sim.status === 'dang-tai' && <p role="status">Đang tải bài mô phỏng...</p>}
      {sim.status === 'loi' && (
        <div role="alert" className="rong">
          <p>Không tải được bài này. Bạn kiểm tra kết nối mạng rồi thử lại nhé.</p>
          <button type="button" className="nut" onClick={() => window.location.reload()}>
            Tải lại trang
          </button>
        </div>
      )}
      {sim.status === 'san-sang' &&
        (nho ? <SimStageNho key={sim.def.id} def={sim.def} autoStart={autoPlay} /> : <SimStage key={sim.def.id} def={sim.def} autoStart={autoPlay} />)}
    </>
  )
}
