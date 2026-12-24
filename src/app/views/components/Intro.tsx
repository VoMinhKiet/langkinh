import { useSyncExternalStore } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { introStore, LOI } from '../../models/intro.ts'
import { useIntro, type PhimIntro } from '../../viewmodels/useIntro.ts'
import { napMau } from '../intro/bangMau.ts'
import { veKhung } from '../intro/phim.ts'

/** Mô tả mỗi cảnh: không hiện trên màn hình, chỉ để trình đọc màn hình đọc cho người khiếm thị. */
const LOI_DAN = [
  `Đêm khuya, một bạn học sinh gãi đầu bên trang sách và nghĩ: "${LOI.nghi.join(' ')}"`,
  `Một ngôi sao băng bay qua cửa sổ, hóa thành Lăng và đáp xuống trang sách. Lăng nói: "${LOI.lang}"`,
  'Bình minh lên, Lăng đón nắng và tách thành năm màu, rồi bay ra ngoài trời thành cầu vồng.',
  'Mỗi bong bóng là một thí nghiệm của một môn: quả bóng rơi và nảy (Vật lý), 2H₂ + O₂ thành 2H₂O (Hóa học), chuỗi xoắn kép ADN (Sinh học), giải phương trình bậc hai bằng đồ thị (Toán), sắp xếp dãy số (Tin học).',
]

const PHIM: PhimIntro = { nap: napMau, khung: veKhung }

/** Phần giới thiệu: chỉ hiện khi store báo đang mở. */
export function Intro() {
  const dangMo = useSyncExternalStore(introStore.subscribe, introStore.getSnapshot)
  return dangMo ? <IntroChay /> : null
}

function IntroChay() {
  const { scene, sanSang, xong, leaving, skip, skipRef, canvasRef } = useIntro(PHIM)

  return (
    <div
      className={`intro${xong ? ' intro-xong' : ''}${leaving ? ' intro-ra' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Giới thiệu Lăng Kính"
      onClick={xong ? skip : undefined}
    >
      <canvas ref={canvasRef} className="intro-phim" aria-hidden="true" />
      {!sanSang && <div className="intro-man" />}

      <p className="intro-doc" role="status">
        {LOI_DAN[scene]}
      </p>
      {xong && (
        <p className="intro-goi-y">
          <span>
            Bấm vào bất kỳ đâu hoặc nhấn <kbd>Enter</kbd> để vào Lăng Kính
          </span>
        </p>
      )}
      <button ref={skipRef} type="button" className="nut intro-bo-qua" aria-label={xong ? 'Vào Lăng Kính' : 'Bỏ qua phần giới thiệu'} onClick={skip}>
        {xong ? 'Vào Lăng Kính' : <>Bỏ qua <Icon ten="tien" /></>}
        {!xong && (
          <kbd className="phim-tat" aria-hidden="true">
            Esc
          </kbd>
        )}
      </button>
    </div>
  )
}
