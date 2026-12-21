import { describe, expect, it } from 'vitest'
import demoContent from '../../sims/vatly/lop10/demo-bong-roi/content.md?raw'
import { tachNoiDung } from './content.ts'

const MAU = `<!-- NHAP-AI: can doi chieu SGK -->

## Tự kiểm tra

**Câu 1.** Hỏi gì đó?

<details>
<summary>Xem đáp án</summary>

Đáp án.

</details>

## Lý thuyết

Nội dung lý thuyết.

\`\`\`
## không phải tiêu đề
\`\`\`

## Hướng dẫn

1. Bước một.

## Câu hỏi gợi mở

Vì sao?
`

describe('tachNoiDung', () => {
  it('tách đúng 4 khối và sắp theo thứ tự quy ước dù trong file đảo thứ tự', () => {
    const r = tachNoiDung(MAU)
    expect(r.khoi.map((k) => k.key)).toEqual(['ly-thuyet', 'huong-dan', 'cau-hoi', 'tu-kiem-tra'])
    expect(r.khoi.map((k) => k.title)).toEqual(['Lý thuyết', 'Hướng dẫn', 'Câu hỏi gợi mở', 'Tự kiểm tra'])
  })
  it('đáp án <details> nằm trong khối Tự kiểm tra, dòng ## trong khối code không tách', () => {
    const r = tachNoiDung(MAU)
    expect(r.khoi[3].markdown).toContain('<details>')
    expect(r.khoi[0].markdown).toContain('## không phải tiêu đề')
  })
  it('phần trước tiêu đề đầu tiên (chú thích NHAP-AI) vào conLai, không mất', () => {
    expect(tachNoiDung(MAU).conLai).toContain('NHAP-AI')
  })
  it('tiêu đề lạ đi vào conLai, không biến thành khối', () => {
    const r = tachNoiDung('## Lý thuyết\n\nA\n\n## Phụ lục\n\nB')
    expect(r.khoi).toHaveLength(1)
    expect(r.conLai).toContain('Phụ lục')
  })
  it('thiếu khối nào thì bỏ khối đó; file không có tiêu đề nào thì khoi rỗng', () => {
    expect(tachNoiDung('## Hướng dẫn\n\nX').khoi.map((k) => k.key)).toEqual(['huong-dan'])
    expect(tachNoiDung('chỉ có chữ').khoi).toEqual([])
  })
  it('file CRLF vẫn tách đúng', () => {
    expect(tachNoiDung('## Lý thuyết\r\n\r\nA\r\n').khoi[0].markdown).toBe('A')
  })
  it('content.md của bài demo có đủ 4 khối', () => {
    expect(tachNoiDung(demoContent).khoi.map((k) => k.key)).toEqual(['ly-thuyet', 'huong-dan', 'cau-hoi', 'tu-kiem-tra'])
  })
  it('tiêu đề thừa khoảng trắng, có # đóng, khác hoa thường vẫn nhận', () => {
    expect(tachNoiDung('##   Lý   thuyết  ##\n\nA').khoi.map((k) => k.key)).toEqual(['ly-thuyet'])
    expect(tachNoiDung('## lý thuyết\n\nA').khoi).toHaveLength(1)
  })
  it('## không có khoảng trắng và ### không phải tiêu đề khối', () => {
    const r = tachNoiDung('##Lý thuyết\n\nA\n\n## Lý thuyết\n\n### Phụ\n\nB')
    expect(r.khoi).toHaveLength(1)
    expect(r.khoi[0].markdown).toContain('### Phụ')
    expect(r.conLai).toContain('##Lý thuyết')
  })
  it('tiêu đề lặp thì nối tiếp vào khối cũ', () => {
    const r = tachNoiDung('## Hướng dẫn\n\nA\n\n## Lý thuyết\n\nL\n\n## Hướng dẫn\n\nB')
    expect(r.khoi.find((k) => k.key === 'huong-dan')?.markdown).toMatch(/^A\n+B$/)
  })
})
