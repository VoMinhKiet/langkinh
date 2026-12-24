import { useContext, useEffect, useRef } from 'react'
import { GiangContext } from '../viewmodels/giangContext.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useRunnerChon } from '../viewmodels/useRunnerUi.ts'
import { Icon } from './Icon.tsx'
import { LopGiang } from './LopGiang.tsx'
import { SimCanvas } from './SimCanvas.tsx'

/**
 * Các hình của bài. Bước nào có hình thứ hai (`hinhPhu`) thì có nút ở góc trên bên phải: bấm là hình thứ hai bật ra bên phải,
 * cùng cỡ với hình chính, hai hình chạy cùng lúc. Nút đóng trên hình thứ hai để đóng lại.
 */
export function KhungHinh({ runner }: { runner: SimRunner }) {
  const haiHinh = useRunnerChon(runner, (ui) => ui.haiHinh)
  const buoc = useRunnerChon(runner, (ui) => ui.params.buoc) // hình thứ hai tùy bước
  const { but } = useContext(GiangContext)
  const nutMo = useRef<HTMLButtonElement>(null)
  const nutDong = useRef<HTMLButtonElement>(null)
  const phu = runner.hinhPhu()
  const mo = haiHinh && phu !== null
  // Sang bước khác hay đổi số hình thì nét đã vẽ không còn đúng chỗ.
  useEffect(() => but?.xoaHet(), [but, buoc, mo])
  // Con trỏ bàn phím chỉ chuyển sang nút kia khi vừa bấm mở hoặc đóng. Bảng tự mở lúc vào bài hay sang bước thì không giành con trỏ, để phím cách vẫn là chạy, dừng.
  const moRa = () => {
    runner.setHaiHinh(true)
    requestAnimationFrame(() => nutDong.current?.focus())
  }
  const dong = () => {
    runner.setHaiHinh(false)
    requestAnimationFrame(() => nutMo.current?.focus())
  }
  return (
    <div className={mo ? 'khung-hinh hai' : 'khung-hinh'}>
      <div className="o-hinh">
        {mo && <span className="ten-hinh">{phu.tenHinhChinh}</span>}
        {!mo && phu && (
          <button ref={nutMo} type="button" className="nut nut-nho nut-goc-nhin" onClick={moRa}>
            <Icon ten="them" /> {phu.ten}
          </button>
        )}
        <SimCanvas runner={runner} />
      </div>
      {mo && (
        <div key={phu.ten} className="o-hinh o-hinh-phu" role="group" aria-label={phu.ten}>
          <span className="ten-hinh">{phu.ten}</span>
          <button ref={nutDong} type="button" className="nut nut-nho nut-goc-nhin" aria-label={`Đóng hình ${phu.ten.toLowerCase()}`} onClick={dong}>
            <Icon ten="dong" />
          </button>
          <SimCanvas runner={runner} phu={phu} />
        </div>
      )}
      <LopGiang batDauVe={() => runner.setRunning(false)} />
    </div>
  )
}
