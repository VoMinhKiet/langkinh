import { useEffect, useState } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import { SimRunner } from './SimRunner.ts'

/** Tạo SimRunner cho một bài và chạy/dừng vòng lặp theo vòng đời component. Dùng `key={def.id}` khi đổi bài. */
export function useSimRunner(def: AnySimDefinition): SimRunner {
  const [runner] = useState(() => new SimRunner(def))
  useEffect(() => {
    runner.start()
    return () => runner.stop()
  }, [runner])
  return runner
}
