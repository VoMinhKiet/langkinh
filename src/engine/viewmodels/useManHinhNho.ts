import { useSyncExternalStore } from 'react'

/** Điện thoại cầm dọc, hoặc cầm ngang (màn hình rất thấp). Phải khớp với các @media trong styles/didong.css. */
const TRUY_VAN = '(max-width: 47.99rem), (max-height: 30rem) and (max-width: 64rem)'

const mql = () => window.matchMedia?.(TRUY_VAN)

function subscribe(fn: () => void): () => void {
  const m = mql()
  m?.addEventListener('change', fn)
  return () => m?.removeEventListener('change', fn)
}

/** true khi màn hình cỡ điện thoại: trang bài đổi sang bố cục hình ghim, thẻ ở dưới. */
export const useManHinhNho = (): boolean => useSyncExternalStore(subscribe, () => mql()?.matches ?? false)
