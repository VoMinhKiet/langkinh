import { useEffect, useRef, type RefObject } from 'react'
import type { Palette, View } from '../models/types.ts'
import type { SimRunner } from './SimRunner.ts'

function readPalette(p: Palette): void {
  const cs = getComputedStyle(document.documentElement)
  const get = (name: string) => cs.getPropertyValue(name).trim()
  p.text = get('--text')
  p.muted = get('--text-muted')
  p.accent = get('--accent')
  p.surface = get('--surface')
  p.border = get('--border')
  p.font = get('--font')
  p.fontPx = parseFloat(cs.fontSize) || 16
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

    const palette: Palette = { text: '', muted: '', accent: '', surface: '', border: '', font: '', fontPx: 16 }
    const view: View = { width: 0, height: 0, dpr: 1, palette }
    readPalette(palette)

    const paint = () => {
      if (view.width === 0 || view.height === 0) return
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
      ctx.clearRect(0, 0, view.width, view.height)
      renderRef.current(ctx, view)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      view.dpr = window.devicePixelRatio || 1
      view.width = rect.width
      view.height = rect.height
      canvas.width = Math.max(1, Math.round(rect.width * view.dpr))
      canvas.height = Math.max(1, Math.round(rect.height * view.dpr))
      paint()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Đổi theme / chế độ máy chiếu: thay đổi thuộc tính của <html>.
    const themeObserver = new MutationObserver(() => {
      readPalette(palette)
      paint()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })

    const unsubscribe = runner.subscribe(paint)
    resize()

    return () => {
      resizeObserver.disconnect()
      themeObserver.disconnect()
      unsubscribe()
    }
  }, [runner])

  return canvasRef
}
