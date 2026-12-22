import { useEffect, useRef, type RefObject } from 'react'
import type { Palette, View } from '../models/types.ts'
import { readThemeColor } from './readThemeColor.ts'
import type { SimRunner } from './SimRunner.ts'

/** Đọc màu từ chính canvas (kế thừa từ <html>, canvas có thể khai báo lại biến riêng); cỡ chữ gốc đọc từ <html>. */
function readPalette(p: Palette, el: Element): void {
  p.text = readThemeColor('text', el)
  p.muted = readThemeColor('text-muted', el)
  p.accent = readThemeColor('accent', el)
  p.surface = readThemeColor('surface', el)
  p.border = readThemeColor('border', el)
  p.ink = readThemeColor('ink', el)
  p.blue = readThemeColor('c-blue', el)
  p.red = readThemeColor('c-red', el)
  p.green = readThemeColor('c-green', el)
  p.yellow = readThemeColor('c-yellow', el)
  p.sky = readThemeColor('sky', el)
  p.ground = readThemeColor('ground', el)
  p.grid = readThemeColor('grid', el)
  p.vectorV = readThemeColor('vector-v', el)
  p.vectorA = readThemeColor('vector-a', el)
  p.vectorF = readThemeColor('vector-f', el)
  p.particle1 = readThemeColor('particle-1', el)
  p.particle2 = readThemeColor('particle-2', el)
  p.particle3 = readThemeColor('particle-3', el)
  p.font = readThemeColor('font', el)
  p.fontPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  p.line = p.fontPx / 16
}

/**
 * Gắn một canvas với SimRunner: xử lý devicePixelRatio, resize theo khung chứa, đổi theme,
 * và vẽ lại mỗi khi runner báo. Hàm `render` nhận ctx đã scale sẵn nên vẽ theo pixel CSS.
 */
export function useCanvasRenderer(
  runner: SimRunner,
  render: (ctx: CanvasRenderingContext2D, view: View) => void,
): RefObject<HTMLCanvasElement | null> {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const renderRef = useRef(render)

  useEffect(() => {
    renderRef.current = render
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const palette: Palette = { text: '', muted: '', accent: '', surface: '', border: '', ink: '', blue: '', red: '', green: '', yellow: '', sky: '', ground: '', grid: '', vectorV: '', vectorA: '', vectorF: '', particle1: '', particle2: '', particle3: '', font: '', fontPx: 16, line: 1 }
    const view: View = { width: 0, height: 0, dpr: 1, palette, haiHinh: false }
    readPalette(palette, canvas)

    const paint = () => {
      if (view.width < 40 || view.height < 40) return // trang vừa mở, khung chưa có kích thước thật
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
      ctx.clearRect(0, 0, view.width, view.height)
      renderRef.current(ctx, view)
    }

    const resize = () => {
      // Đo bằng clientWidth, không dùng getBoundingClientRect: lúc hình thứ hai đang bật ra (CSS transform thu nhỏ),
      // getBoundingClientRect trả về cỡ đã thu nhỏ, hình sẽ vẽ ở cỡ đó rồi bị kéo giãn, chữ to và mờ hơn hình bên cạnh.
      view.dpr = window.devicePixelRatio || 1
      view.width = canvas.clientWidth
      view.height = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(view.width * view.dpr))
      canvas.height = Math.max(1, Math.round(view.height * view.dpr))
      paint()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Đổi theme / chế độ máy chiếu: thay đổi thuộc tính của <html>.
    const themeObserver = new MutationObserver(() => {
      readPalette(palette, canvas)
      paint()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })

    // Kéo cửa sổ sang màn hình khác tỉ lệ (hoặc zoom trình duyệt) làm devicePixelRatio đổi mà kích thước CSS giữ nguyên:
    // ResizeObserver không báo, nên nghe riêng thay đổi độ phân giải.
    let dprQuery: MediaQueryList | null = null
    const onDprChange = () => {
      resize()
      listenDpr()
    }
    const listenDpr = () => {
      dprQuery?.removeEventListener('change', onDprChange)
      dprQuery = window.matchMedia?.(`(resolution: ${window.devicePixelRatio || 1}dppx)`) ?? null
      dprQuery?.addEventListener('change', onDprChange)
    }
    listenDpr()

    const unsubscribe = runner.subscribe(paint)
    resize()

    return () => {
      resizeObserver.disconnect()
      themeObserver.disconnect()
      dprQuery?.removeEventListener('change', onDprChange)
      unsubscribe()
    }
  }, [runner])

  return canvasRef
}
