// Âm thanh của app, tạo bằng Web Audio: không cần tệp âm thanh nên vẫn chạy offline.
// Tiếng bấm nút và phần giới thiệu dùng chung ba nhạc cụ nhẹ, phát bằng `phatNot`.

/** Một nốt. `to`: độ to 0..1; `dai`: độ dài (giây); `toi`: cao độ cuối, chỉ dùng cho tiếng gió. */
export interface Not {
  giong: Giong
  hz: number
  to: number
  dai: number
  toi?: number
}
export type Giong = 'go' | 'dem' | 'gio'
type AmBase = BaseAudioContext

let ctx: AudioContext | null = null
let dan: Dan | null = null

function layCtx(): AudioContext | null {
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  ctx ??= new AC()
  if (ctx.state !== 'running') void ctx.resume() // iPhone vừa có cuộc gọi hay chuyển app thì ở trạng thái riêng, không phải 'suspended'
  return ctx
}

/** Đường ra chung: lọc bớt tiếng chói rồi thêm độ vang như trong phòng nhỏ. */
export interface Dan {
  vao: GainNode
  tong: GainNode
  on: AudioBuffer
}

export function taoDan(c: AmBase): Dan {
  const vao = c.createGain(), loc = c.createBiquadFilter(), tong = c.createGain(), vang = c.createConvolver(), uot = c.createGain()
  loc.type = 'lowpass'
  loc.frequency.value = 5200
  uot.gain.value = 0.34
  // đáp ứng phòng: tiếng ồn tắt dần trong 1,7 giây, hai tai khác nhau cho rộng
  const dai = Math.floor(c.sampleRate * 1.7), phong = c.createBuffer(2, dai, c.sampleRate), on = c.createBuffer(1, c.sampleRate, c.sampleRate)
  for (let k = 0; k < 2; k++) {
    const d = phong.getChannelData(k)
    for (let i = 0; i < dai; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / dai) ** 3.2
  }
  const o = on.getChannelData(0)
  for (let i = 0; i < o.length; i++) o[i] = Math.random() * 2 - 1
  vang.buffer = phong
  vao.connect(loc)
  loc.connect(tong)
  loc.connect(vang).connect(uot).connect(tong)
  tong.connect(c.destination)
  return { vao, tong, on }
}

/** Một sóng có độ to lên nhanh rồi tắt dần. */
export function song(c: AmBase, ra: AudioNode, kieu: OscillatorType, hz: number, to: number, luc: number, len: number, dai: number): OscillatorNode {
  const o = c.createOscillator(), g = c.createGain()
  o.type = kieu
  o.frequency.value = hz
  g.gain.setValueAtTime(0.0001, luc)
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, to), luc + len)
  g.gain.exponentialRampToValueAtTime(0.0001, luc + dai)
  o.connect(g).connect(ra)
  o.start(luc)
  o.stop(luc + dai + 0.02)
  return o
}

/** Mỗi nhạc cụ là một hàm đặt nốt vào thời điểm `luc` (giờ của bộ phát). */
export const GIONG: Record<Giong, (c: AmBase, d: Dan, n: Not, luc: number) => void> = {
  // phím kim loại gảy bằng ngón cái (kalimba): thân ấm, đầu nốt có tiếng "tưng" rất ngắn
  go(c, d, { hz, to, dai }, luc) {
    song(c, d.vao, 'sine', hz, to, luc, 0.006, dai)
    song(c, d.vao, 'sine', hz * 2, to * 0.16, luc, 0.005, dai * 0.45)
    song(c, d.vao, 'sine', hz * 5.4, to * 0.07, luc, 0.003, 0.09)
  },
  // hợp âm nền: vào và ra từ từ
  dem(c, d, { hz, to, dai }, luc) {
    const g = c.createGain(), l = c.createBiquadFilter()
    l.type = 'lowpass'
    l.frequency.setValueAtTime(320, luc)
    l.frequency.linearRampToValueAtTime(1300, luc + dai * 0.6)
    g.gain.setValueAtTime(0, luc)
    g.gain.linearRampToValueAtTime(to, luc + dai * 0.45)
    g.gain.linearRampToValueAtTime(0, luc + dai)
    l.connect(g).connect(d.vao)
    for (const lech of [-4, 4]) {
      const o = c.createOscillator()
      o.type = 'triangle'
      o.frequency.value = hz
      o.detune.value = lech
      o.connect(l)
      o.start(luc)
      o.stop(luc + dai + 0.02)
    }
  },
  // gió lướt: tiếng ồn lọc hẹp, cao độ trượt từ `hz` tới `toi`
  gio(c, d, { hz, to, dai, toi = hz }, luc) {
    const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain()
    s.buffer = d.on
    s.loop = true
    b.type = 'bandpass'
    b.Q.value = 1.1
    b.frequency.setValueAtTime(hz, luc)
    b.frequency.exponentialRampToValueAtTime(toi, luc + dai)
    g.gain.setValueAtTime(0, luc)
    g.gain.linearRampToValueAtTime(to, luc + dai * 0.55)
    g.gain.linearRampToValueAtTime(0, luc + dai)
    s.connect(b).connect(g).connect(d.vao)
    s.start(luc)
    s.stop(luc + dai + 0.02)
  },
}

/** Phát một nốt ngay bây giờ. Lỗi (trình duyệt cũ, chặn âm thanh) thì bỏ qua. */
export function phatNot(n: Not): void {
  try {
    const c = layCtx()
    if (!c) return
    dan ??= taoDan(c)
    GIONG[n.giong](c, dan, n, c.currentTime)
  } catch {
    // Không phát được âm thanh: bỏ qua, giao diện vẫn dùng bình thường.
  }
}

/** Cho các nốt đang ngân nhỏ dần rồi tắt, dùng khi bỏ qua phần giới thiệu. */
export function imDan(giay = 0.35): void {
  if (!ctx || !dan) return
  const { tong } = dan
  tong.gain.setValueAtTime(1, ctx.currentTime)
  tong.gain.linearRampToValueAtTime(0, ctx.currentTime + giay)
  dan = null // lần phát sau dùng đường ra mới
  setTimeout(() => tong.disconnect(), giay * 1000 + 100)
}

/** Mở thẻ bài: một phím kalimba khẽ, ngân lâu hơn tiếng bấm nút một chút. Tiếng bấm nút đi theo thang âm, xem thangAm.ts. */
export const TIENG_THE_BAI: Not = { giong: 'go', hz: 659.26, to: 0.06, dai: 0.45 } // Mi
