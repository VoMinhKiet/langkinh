// Âm thanh hiệu ứng: một tiếng "tách" ngắn tạo bằng Web Audio, không cần tệp âm thanh nên vẫn chạy offline.

let ctx: AudioContext | null = null

/** Phát tiếng tách ngắn ở cao độ `freq` (Hz). Lỗi (trình duyệt cũ, chặn âm thanh) thì bỏ qua. */
export function playTick(freq = 660): void {
  try {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx ??= new AC()
    if (ctx.state === 'suspended') void ctx.resume()

    const t0 = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, t0)
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t0 + 0.06)
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t0)
    osc.stop(t0 + 0.13)
  } catch {
    // Không phát được âm thanh: bỏ qua, giao diện vẫn dùng bình thường.
  }
}
