import { Link } from 'react-router'
import { introStore } from '../../models/intro.ts'
import { DUONG_DAN_DU_LIEU } from '../../models/phapLy.ts'
import { useAutoPlay } from '../../viewmodels/useAutoPlay.ts'
import { useEffectsMode } from '../../viewmodels/useEffectsMode.ts'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useSettingsMenu } from '../../viewmodels/useSettingsMenu.ts'
import { useSoundMode } from '../../viewmodels/useSoundMode.ts'
import { useTheme } from '../../viewmodels/useTheme.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

/** Nút bánh răng ở Header, mở bảng thả xuống gồm giao diện và hiệu ứng. */
export function SettingsMenu() {
  const { theme, setTheme } = useTheme()
  const { effects, toggleEffects } = useEffectsMode()
  const { autoPlay, toggleAutoPlay } = useAutoPlay()
  const { sound, toggleSound, testSound } = useSoundMode()
  const { projector, toggleProjector } = useProjectorMode()
  const { open, toggle, wrapRef, triggerRef, onBlur } = useSettingsMenu()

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
          <h2 className="bang-cai-dat-tieu-de">Cài đặt</h2>
          <div className="dong-cai-dat">
            <span id="nhan-giao-dien">Giao diện</span>
            <ThemeToggle theme={theme} onChange={setTheme} />
          </div>
          {/* Màn hình rộng đã có nút này ở đầu trang (xem didong.css). */}
          <div className="dong-cai-dat dong-may-chieu">
            <span id="nhan-may-chieu">Chế độ máy chiếu</span>
            <button type="button" className="nut" aria-pressed={projector} aria-labelledby="nhan-may-chieu" onClick={toggleProjector}>
              {projector ? 'Bật' : 'Tắt'}
            </button>
          </div>
          <div className="dong-cai-dat">
            <span id="nhan-hieu-ung">Hiệu ứng chuyển động</span>
            <button
              type="button"
              className="nut"
              aria-pressed={effects}
              aria-labelledby="nhan-hieu-ung"
              onClick={toggleEffects}
            >
              {effects ? 'Bật' : 'Tắt'}
            </button>
          </div>
          <div className="dong-cai-dat">
            <span id="nhan-tu-chay">
              Tự chạy khi mở bài
              <small className="ghi-chu-cai-dat">Áp dụng từ bài mở sau</small>
            </span>
            <button
              type="button"
              className="nut"
              aria-pressed={autoPlay}
              aria-labelledby="nhan-tu-chay"
              onClick={toggleAutoPlay}
            >
              {autoPlay ? 'Bật' : 'Tắt'}
            </button>
          </div>
          <div className="dong-cai-dat">
            <span id="nhan-am-thanh">Âm thanh hiệu ứng</span>
            <button
              type="button"
              className="nut"
              aria-pressed={sound}
              aria-labelledby="nhan-am-thanh"
              onClick={() => {
                if (!sound) testSound()
                toggleSound()
              }}
            >
              {sound ? 'Bật' : 'Tắt'}
            </button>
          </div>
          <div className="dong-cai-dat">
            <span id="nhan-gioi-thieu">Phần giới thiệu</span>
            <button type="button" className="nut" onClick={() => introStore.show()}>
              Xem lại
            </button>
          </div>
          <div className="dong-cai-dat">
            <Link to={DUONG_DAN_DU_LIEU}>Xem và xóa dữ liệu trên máy</Link>
          </div>
        </div>
      )}
    </div>
  )
}
