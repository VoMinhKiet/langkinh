import { useMemo } from 'react'
import { marked } from 'marked'
import { tachNoiDung } from '../models/content.ts'
import { chenCongThuc } from '../models/formula.ts'

/** Markdown -> HTML; công thức $...$ và $$...$$ được vẽ bằng formula.ts. Nội dung do chính repo này viết (import ?raw), không nhận từ người dùng. */
function Markdown({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => marked.parse(chenCongThuc(text), { async: false }), [text])
  return <div className={className ?? 'markdown'} dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Hiển thị content.md thành 4 khối gập/mở (Lý thuyết, Hướng dẫn, Câu hỏi gợi mở, Tự kiểm tra).
 * Mặc định chỉ mở "Lý thuyết"; đáp án trong <details> của khối "Tự kiểm tra" ẩn cho tới khi bấm.
 * File không có tiêu đề chuẩn nào thì hiện nguyên văn như trước để không mất nội dung.
 */
export function ContentView({ markdown }: { markdown: string }) {
  const { khoi, conLai } = useMemo(() => tachNoiDung(markdown), [markdown])
  const conLaiHienThi = conLai.replace(/<!--[\s\S]*?-->/g, '').trim()

  if (khoi.length === 0) return <article className="noi-dung-bai"><Markdown text={markdown} /></article>

  return (
    <article className="noi-dung-bai">
      {khoi.map((k) => (
        <details key={k.key} className={`khoi-noi-dung khoi-${k.key}`} open={k.key === 'ly-thuyet'}>
          <summary>
            <h2>{k.title}</h2>
          </summary>
          <Markdown text={k.markdown} />
        </details>
      ))}
      {conLaiHienThi && <Markdown text={conLaiHienThi} />}
    </article>
  )
}
