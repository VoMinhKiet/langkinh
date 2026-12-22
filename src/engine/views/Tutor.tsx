import { useState } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useRunnerUi } from '../viewmodels/useRunnerUi.ts'
import { Mascot } from './Mascot.tsx'

const GOI_Y_CHUNG = [
  'Kéo thử thanh trượt bên phải xem điều gì thay đổi nhé!',
  'Nhìn đồ thị bên dưới: đường cong cho biết đại lượng đổi thế nào theo thời gian.',
  'Dự đoán trước khi bấm Chạy, rồi so với kết quả. Bạn đoán đúng không?',
  'Đổi từng tham số một để thấy tham số nào ảnh hưởng nhất.',
]

/** Nhân vật Lăng nói gợi ý; lắc nhẹ mỗi khi bạn đổi tham số. */
export function Tutor({ def, runner }: { def: AnySimDefinition; runner: SimRunner }) {
  const ui = useRunnerUi(runner)
  const goiY = def.cauHoiGoiY.length > 0 ? def.cauHoiGoiY : GOI_Y_CHUNG
  const hoi = runner.buocDay()?.hoi
  const [i, setI] = useState(0)
  // Đổi key khi tham số đổi để phát lại hoạt ảnh lắc.
  const paramKey = Object.values(ui.params).join('|')

  return (
    <div className="tutor">
      <span key={paramKey} className="tutor-nv">
        <Mascot mood={ui.running ? 'vui' : 'nghi'} size={64} />
      </span>
      <p className="tutor-noi" role="status">
        {hoi ?? goiY[i % goiY.length]}
      </p>
      {!hoi && (
        <button type="button" className="nut nut-nho" onClick={() => setI(i + 1)} aria-label="Xem gợi ý khác">
          Gợi ý khác
        </button>
      )}
    </div>
  )
}
