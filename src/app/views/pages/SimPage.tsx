import { Link, useParams } from 'react-router'
import { useManHinhNho } from '../../../engine/viewmodels/useManHinhNho.ts'
import { GiangContext } from '../../../engine/viewmodels/giangContext.ts'
import { SimStage } from '../../../engine/views/SimStage.tsx'
import { SimStageNho } from '../../../engine/views/SimStageNho.tsx'
import { NutBut, ThanhBut } from '../../../engine/views/ThanhBut.tsx'
import { nhanSgk } from '../../models/baiSgk.ts'
import { useAutoPlay } from '../../viewmodels/useAutoPlay.ts'
import { useGiang } from '../../viewmodels/useGiang.ts'
import { useTocDo } from '../../viewmodels/useMoBai.ts'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useSim, type SimLoad } from '../../viewmodels/useSim.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { useVuaXem } from '../../viewmodels/useVuaXem.ts'
import { NutMayChieu } from '../components/NutMayChieu.tsx'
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
  const { title, id, lop, chuDe } = sim.entry.meta
  const nho = useManHinhNho()
  const { projector, toggleProjector } = useProjectorMode()
  const { tocDo } = useTocDo()
  const giang = useGiang(!nho)
  useTieuDeTrang(title)
  useVuaXem(id)

  return (
    <>
      {/* Một thanh gọn thay cho đầu trang, để hình lên cao nhất có thể. */}
      <div className="dau-bai">
          <Link to="/" className="nut-ve" aria-label="Về danh sách bài">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <h1>{title}</h1>
          <span className="dau-bai-chu-de">{[`Lớp ${lop}`, nhanSgk(sim.entry.meta), chuDe].filter(Boolean).join(' · ')}</span>
          {!nho && (
            <>
              <ThanhBut but={giang.but} />
              <NutBut but={giang.but} />
              <NutMayChieu bat={projector} doi={toggleProjector} gon />
            </>
          )}
          <SettingsMenu />
        </div>
      {sim.status === 'dang-tai' && <p role="status">Đang tải bài mô phỏng...</p>}
      {sim.status === 'loi' && (
        <div role="alert" className="rong">
          <p>Không tải được bài này. Bạn kiểm tra kết nối mạng rồi thử lại nhé.</p>
          <button type="button" className="nut" onClick={() => window.location.reload()}>
            Tải lại trang
          </button>
        </div>
      )}
      {sim.status === 'san-sang' && (
        <GiangContext value={giang}>
          {nho ? <SimStageNho key={sim.def.id} def={sim.def} autoStart={autoPlay} tocDo={+tocDo} /> : <SimStage key={sim.def.id} def={sim.def} autoStart={autoPlay} tocDo={+tocDo} moBang={!projector} />}
        </GiangContext>
      )}
    </>
  )
}
