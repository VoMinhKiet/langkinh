import { useEffect, useState } from 'react'
import type { AnySimDefinition } from '../models/types.ts'
import { SimRunner } from './SimRunner.ts'

/** Tạo SimRunner cho một bài và chạy/dừng vòng lặp theo vòng đời component. Dùng `key={def.id}` khi đổi bài. */
export function useSimRunner(def: AnySimDefinition, autoStart = true): SimRunner {
  // autoStart chỉ có tác dụng lúc tạo runner (khi mở bài), đổi sau đó không ảnh hưởng bài đang mở.
  const [runner] = useState(() => new SimRunner(def, { autoStart }))
  useEffect(() => {
    runner.start()
    return () => runner.stop()
  }, [runner])
  return runner
}
