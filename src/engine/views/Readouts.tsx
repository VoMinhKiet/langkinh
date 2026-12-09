import { useReadouts } from '../viewmodels/useReadouts.ts'
import type { SimRunner } from '../viewmodels/SimRunner.ts'

export function Readouts({ runner }: { runner: SimRunner }) {
  const values = useReadouts(runner)
  if (values.length === 0) return null

  return (
    <dl className="so-hien-thi">
      {values.map((v) => (
        <div key={v.label}>
          <dt>{v.label}</dt>
          <dd>{v.text}</dd>
        </div>
      ))}
    </dl>
  )
}
