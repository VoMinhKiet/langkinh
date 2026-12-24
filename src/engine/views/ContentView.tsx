import { useMemo } from 'react'
import { marked } from 'marked'
import { tachNoiDung, type KhoiKey } from '../models/content.ts'
import { chenCongThuc } from '../models/formula.ts'
import { Icon } from './Icon.tsx'

/** Markdown -> HTML; công thức $...$ và $$...$$ được vẽ bằng formula.ts. Nội dung do chính repo này viết (import ?raw), không nhận từ người dùng. */
function Markdown({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => marked.parse(chenCongThuc(text), { async: false }), [text])
  return <div className={className ?? 'markdown'} dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Hiển thị content.md: ô "Ghi nhớ" và các mục còn lại (Lý thuyết, Hướng dẫn, Câu hỏi gợi mở, Tự kiểm tra) dạng gập mở.
 * `chi`: chỉ hiện các mục này (tùy tia đang mở). `moSan`: mục mở sẵn.
 * `nhap`: ghi thêm một dòng nhắc rằng nội dung chưa đối chiếu SGK.
 * File không có tiêu đề chuẩn nào thì hiện nguyên văn để không mất nội dung.
 */
export function ContentView({ markdown, chi, moSan, nhap }: { markdown: string; chi?: readonly KhoiKey[]; moSan?: readonly KhoiKey[]; nhap?: boolean }) {
  const { khoi, conLai } = useMemo(() => tachNoiDung(markdown), [markdown])
  const conLaiHienThi = conLai.replace(/<!--[\s\S]*?-->/g, '').trim()

  if (khoi.length === 0) return <article className="noi-dung-bai"><Markdown text={markdown} /></article>

  const ghiNho = khoi.find((k) => k.key === 'ghi-nho')
  const hien = (key: KhoiKey) => !chi || chi.includes(key)
  return (
    <article className="noi-dung-bai">
      {ghiNho && hien('ghi-nho') && (
        <section className="ghi-nho">
          <h2>{ghiNho.title}</h2>
          <Markdown text={ghiNho.markdown} />
        </section>
      )}
      {khoi
        .filter((k) => k.key !== 'ghi-nho' && hien(k.key))
        .map((k) => (
          <details key={k.key} className={`khoi-noi-dung khoi-${k.key}`} open={moSan?.includes(k.key)}>
            <summary>
              <h2>{k.title}</h2>
            </summary>
            <Markdown text={k.markdown} />
          </details>
        ))}
      {conLaiHienThi && !chi && <Markdown text={conLaiHienThi} />}
      {nhap && <p className="nhac-nhap"><Icon ten="banNhap" /> Phần chữ đang là bản nháp, chờ đối chiếu với SGK.</p>}
    </article>
  )
}
