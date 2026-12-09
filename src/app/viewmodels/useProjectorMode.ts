import { useCallback, useState } from 'react'
import { applyProjector, loadProjector, saveProjector } from '../models/preferences.ts'

export function useProjectorMode() {
  const [projector, setProjectorState] = useState<boolean>(loadProjector)

  const toggleProjector = useCallback(() => {
    setProjectorState((prev) => {
      const next = !prev
      applyProjector(next)
      saveProjector(next)
      return next
    })
  }, [])

  return { projector, toggleProjector }
}
