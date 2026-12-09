import { Link, useParams } from 'react-router'
import { SimStage } from '../../../engine/views/SimStage.tsx'
import { findSim } from '../../models/registry.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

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
      <SimStage key={sim.id} def={sim} />
    </>
  )
}
