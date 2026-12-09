import { Link, useParams } from 'react-router'
import { findSim } from '../../models/registry.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

// Trang chạy một bài. Khung mô phỏng (engine) sẽ được gắn vào ở Bước 2.
export function SimPage() {
  const { id } = useParams()
  const sim = id ? findSim(id) : undefined

  if (!sim) return <NotFoundPage />

  return (
    <>
      <p>
        <Link to="/">← Về trang chủ</Link>
      </p>
      <h1>{sim.title}</h1>
      <p className="rong">Khung mô phỏng sẽ được gắn ở Bước 2.</p>
    </>
  )
}
