import { Link, useParams } from 'react-router'
import { SimStage } from '../../../engine/views/SimStage.tsx'
import { useAutoPlay } from '../../viewmodels/useAutoPlay.ts'
import { useSim } from '../../viewmodels/useSim.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function SimPage() {
  const { id } = useParams()
  const sim = useSim(id)
  const { autoPlay } = useAutoPlay()

  if (sim.status === 'khong-co') return <NotFoundPage />

  return (
    <>
      <p className="lien-ket-ve">
        <Link to="/">← Về trang chủ</Link>
      </p>
      <h1 className="tieu-de-bai">{sim.entry.meta.title}</h1>
      {sim.status === 'dang-tai' && <p role="status">Đang tải bài mô phỏng...</p>}
      {sim.status === 'loi' && (
        <div role="alert" className="rong">
          <p>Không tải được bài này. Em kiểm tra kết nối mạng rồi thử lại nhé.</p>
          <button type="button" className="nut" onClick={() => window.location.reload()}>
            Tải lại trang
          </button>
        </div>
      )}
      {sim.status === 'san-sang' && <SimStage key={sim.def.id} def={sim.def} autoStart={autoPlay} />}
    </>
  )
}
