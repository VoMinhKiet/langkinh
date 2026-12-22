import type { SimRunner } from '../viewmodels/SimRunner.ts'
import { useLoiKe } from '../viewmodels/useLoiKe.ts'

/** Dải lời kể phía trên hình: tên hiện tượng (in đậm) và một câu giải thích bằng lời thường. */
export function LoiKe({ runner }: { runner: SimRunner }) {
  const k = useLoiKe(runner)
  if (!k) return null
  return (
    <p className="loi-ke" role="status">
      <strong className="loi-ke-nhan">{k.nhan}</strong>
      <span>{k.chu}</span>
    </p>
  )
}
