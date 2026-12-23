// Biết trước khung hình sắp vẽ có y hệt khung đang hiện hay không, để khỏi vẽ lại. Bài kể theo nhịp đứng yên phần lớn thời gian,
// mà mỗi lần vẽ là dựng lại cả hình từ đầu, nên bỏ các khung trùng giúp máy yếu đỡ khựng và đỡ tốn pin.
// Dựa vào quy ước ở models/tungDong.ts: hình chính chỉ đổi khi đang chuyển cảnh, hình thứ hai chỉ đổi khi sang nhịp mới.
import { chiSoNhip } from '../models/tungDong.ts'
import type { AnySimDefinition } from '../models/types.ts'
import type { RunnerUi } from './SimRunner.ts'

interface Nguon {
  readonly def: AnySimDefinition
  readonly state: unknown
  readonly ui: RunnerUi
}

export class KhungTrung {
  private readonly nguon: Nguon
  private readonly laHinhPhu: boolean
  private state: unknown
  private ui: RunnerUi | null = null
  private i = -1

  constructor(nguon: Nguon, laHinhPhu: boolean) {
    this.nguon = nguon
    this.laHinhPhu = laHinhPhu
  }

  /** Nhịp mà hình đang đứng yên ở đó, hoặc -1 nếu hình còn chuyển động hay bài không kể theo nhịp. */
  private nhipYen(): number {
    const { def, state } = this.nguon
    if (!def.nhip || !def.dangVao || (!this.laHinhPhu && def.dangVao(state))) return -1
    return chiSoNhip(state)
  }

  /** Điều khiển vẫn như lúc vẽ. Hình thứ hai bỏ qua góc xoay, vì góc xoay chỉ đổi hình chính. */
  private uiCu(): boolean {
    const [cu, moi] = [this.ui, this.nguon.ui]
    if (cu === moi) return true
    if (!cu || !this.laHinhPhu || cu.haiHinh !== moi.haiHinh) return false
    return this.nguon.def.params.every((p) => p.chiXoay || cu.params[p.key] === moi.params[p.key]) && cu.params.buoc === moi.params.buoc
  }

  /** Vẽ xong một khung thì gọi, để nhớ khung đó là của trạng thái nào. */
  daVe(): void {
    this.state = this.nguon.state
    this.ui = this.nguon.ui
    this.i = this.nhipYen()
  }

  /** Vẽ lại lúc này sẽ ra đúng hình đang hiện. Đổi cỡ khung, đổi giao diện không hỏi ở đây mà vẽ thẳng. */
  giongCu(): boolean {
    return this.i >= 0 && this.nguon.state === this.state && this.uiCu() && this.nhipYen() === this.i
  }
}
