// Trang web do người học tự viết: bọc cho đủ thẻ và nói một câu về trang. Thuần TS.
import { chuCua, docHtml, tim } from './html.ts'
import { tenTrang } from './keTrang.ts'
import type { LoiKe } from './types.ts'

export interface TrangTuDo extends LoiKe {
  ma: string
  ten: string
}
/** Những thẻ khung vẽ của app hiểu được; thẻ lạ thì nhắc nhẹ, trang vẫn hiện. */
const THE = '<form><html><head><title><meta><style><body><h1><h2><h3><h4><h5><h6><p><br><hr><b><strong><i><em><u><mark><small><sub><sup><span><div><a><img><ul><ol><li><table><caption><tr><th><td><label><input><select><option><textarea><button><header><nav><main><section><article><footer><fieldset><legend>'

export function xemTrang(ma: string): TrangTuDo {
  const goc = docHtml(ma)
  const la = [...new Set([...ma.matchAll(/<([a-z][a-z0-9]*)/gi)].map((m) => m[1].toLowerCase()))].filter((t) => !THE.includes(`<${t}>`))
  const than = chuCua(tim(goc, 'body') ?? goc)
  const so = [...ma.matchAll(/<([a-z][a-z0-9]*)/gi)].length
  // Người học thường chỉ viết phần thân: bọc vào body để màu nền của body vẫn có tác dụng.
  const trang = { ma: /<body/i.test(ma) ? ma : `<body>\n${ma}\n</body>`, ten: tenTrang(ma) || 'Trang của bạn' }
  if (la.length > 0) return { ...trang, nhan: 'Thẻ lạ', chu: `App chưa vẽ được thẻ <${la[0]}>. Trình duyệt thật có thể vẫn hiểu thẻ này.` }
  if (!than && !/<(img|input|hr)/i.test(ma)) return { ...trang, nhan: 'Trang trống', chu: 'Chưa có chữ nào hiện ra. Viết thử một thẻ <p> xem.' }
  return { ...trang, nhan: 'Trang của bạn', chu: `Trang được dựng từ ${so} thẻ. Sửa chữ hoặc màu rồi bấm Chạy để xem thay đổi.` }
}
