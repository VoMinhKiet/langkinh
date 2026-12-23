import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CON_TRO } from '../../../engine/models/giang.ts'
import { introStore } from '../../models/intro.ts'
import { DUONG_DAN_DU_LIEU } from '../../models/phapLy.ts'
import { bangPhimStore } from '../../models/phimTat.ts'
import { TOC_DO_MO_BAI } from '../../models/preferences.ts'
import { useAutoPlay } from '../../viewmodels/useAutoPlay.ts'
import { useEffectsMode } from '../../viewmodels/useEffectsMode.ts'
import { useConTro, useTocDo } from '../../viewmodels/useMoBai.ts'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useSettingsMenu } from '../../viewmodels/useSettingsMenu.ts'
import { useSoundMode } from '../../viewmodels/useSoundMode.ts'
import { useTheme } from '../../viewmodels/useTheme.ts'
import { DienMao } from './DienMao.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'

/** Một dòng bật/tắt. */
function BatTat({ id, ten, ghiChu, bat, doi, lop = '' }: { id: string; ten: string; ghiChu?: string; bat: boolean; doi(): void; lop?: string }) {
  return (
    <div className={`dong-cai-dat ${lop}`}>
      <span id={id}>
        {ten}
        {ghiChu && <small className="ghi-chu-cai-dat">{ghiChu}</small>}
      </span>
      <button type="button" className="nut nut-nho" aria-pressed={bat} aria-labelledby={id} onClick={doi}>
        {bat ? 'Bật' : 'Tắt'}
      </button>
    </div>
  )
}

/** Một dòng chọn một trong vài mức. */
function ChonMot<T extends string>({ ten, ghiChu, cac, dang, chon, lop = '' }: { ten: string; ghiChu?: string; cac: readonly { id: T; ten: ReactNode }[]; dang: NoInfer<T>; chon(v: NoInfer<T>): void; lop?: string }) {
  return (
    <div className={`dong-cai-dat ${lop}`}>
      <span>
        {ten}
        {ghiChu && <small className="ghi-chu-cai-dat">{ghiChu}</small>}
      </span>
      <div className="nhom-nut" role="group" aria-label={ten}>
        {cac.map((c) => (
          <button key={c.id} type="button" className="nut nut-nho" aria-pressed={c.id === dang} onClick={() => chon(c.id)}>
            {c.ten}
          </button>
        ))}
      </div>
    </div>
  )
}

const TOC_DO = TOC_DO_MO_BAI.map((id) => ({ id, ten: `${id.replace('.', ',')}×` }))

/** Nút bánh răng ở đầu trang, mở bảng cài đặt: bên trái là diện mạo, bên phải là cách chạy bài và cách giảng. */
export function SettingsMenu() {
  const { theme, setTheme } = useTheme()
  const { effects, toggleEffects } = useEffectsMode()
  const { autoPlay, toggleAutoPlay } = useAutoPlay()
  const { sound, toggleSound, testSound } = useSoundMode()
  const { projector, toggleProjector } = useProjectorMode()
  const { tocDo, setTocDo } = useTocDo()
  const { conTro, setConTro } = useConTro()
  const { open, toggle, wrapRef, triggerRef, onBlur } = useSettingsMenu()

  /** Mở bảng phím tắt thay cho bảng cài đặt. Trả focus về bánh răng trước, để đóng bảng phím thì quay lại đúng chỗ. */
  const moBangPhim = () => {
    triggerRef.current?.focus()
    toggle()
    bangPhimStore.doi()
  }

  return (
    <div className="cai-dat" ref={wrapRef} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        className="nut nut-icon"
        aria-label="Cài đặt"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="bang-cai-dat"
        onClick={toggle}
      >
        <svg className="icon-banh-rang" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            d="M10.3 2.5h3.4l.6 2.6 1.9.8 2.3-1.4 2.4 2.4-1.4 2.3.8 1.9 2.6.6v3.4l-2.6.6-.8 1.9 1.4 2.3-2.4 2.4-2.3-1.4-1.9.8-.6 2.6h-3.4l-.6-2.6-1.9-.8-2.3 1.4-2.4-2.4 1.4-2.3-.8-1.9-2.6-.6v-3.4l2.6-.6.8-1.9-1.4-2.3 2.4-2.4 2.3 1.4 1.9-.8z"
          />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      {open && (
        <div id="bang-cai-dat" className="bang-cai-dat" role="dialog" aria-label="Cài đặt">
          <section>
            <h2 className="bang-cai-dat-tieu-de">Diện mạo</h2>
            <DienMao />
            <div className="dong-cai-dat">
              <span>Giao diện</span>
              <ThemeToggle theme={theme} onChange={setTheme} />
            </div>
            <BatTat id="nhan-hieu-ung" ten="Hiệu ứng chuyển động" bat={effects} doi={toggleEffects} />
          </section>
          <section>
            <h2 className="bang-cai-dat-tieu-de">Chạy bài và giảng bài</h2>
            <BatTat id="nhan-tu-chay" ten="Tự chạy khi mở bài" ghiChu="Áp dụng từ bài mở sau" bat={autoPlay} doi={toggleAutoPlay} />
            <ChonMot ten="Tốc độ khi mở bài" ghiChu="Áp dụng từ bài mở sau" cac={TOC_DO} dang={tocDo} chon={setTocDo} />
            {/* Máy cảm ứng không có con trỏ chuột nên ẩn dòng này (xem giang.css). */}
            <ChonMot ten="Con trỏ trên hình" ghiChu="Phím L để đổi nhanh khi giảng" cac={CON_TRO} dang={conTro} chon={setConTro} lop="dong-con-tro" />
            {/* Màn hình rộng đã có nút này ở đầu trang (xem didong.css). */}
            <BatTat id="nhan-may-chieu" ten="Chế độ máy chiếu" bat={projector} doi={toggleProjector} lop="dong-may-chieu" />
            <BatTat
              id="nhan-am-thanh"
              ten="Âm thanh hiệu ứng"
              bat={sound}
              doi={() => {
                if (!sound) testSound()
                toggleSound()
              }}
            />
            <div className="dong-cai-dat dong-nut">
              <button type="button" className="nut nut-nho nut-bang-phim" onClick={moBangPhim}>
                Phím tắt
                <kbd className="phim-tat" aria-hidden="true">
                  ?
                </kbd>
              </button>
              <button type="button" className="nut nut-nho" onClick={() => introStore.show()}>
                Xem lại giới thiệu
              </button>
            </div>
            <div className="dong-cai-dat">
              <Link to={DUONG_DAN_DU_LIEU}>Xem và xóa dữ liệu trên máy</Link>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
