import { useMemo } from 'react'
import { marked } from 'marked'

/** Hiển thị content.md. Nội dung do chính repo này viết (import ?raw), không nhận từ người dùng. */
export function ContentView({ markdown }: { markdown: string }) {
  const html = useMemo(() => marked.parse(markdown, { async: false }), [markdown])
  return <article className="noi-dung-bai markdown" dangerouslySetInnerHTML={{ __html: html }} />
}
