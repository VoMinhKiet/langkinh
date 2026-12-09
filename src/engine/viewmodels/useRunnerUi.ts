import { useSyncExternalStore } from 'react'
import type { RunnerUi, SimRunner } from './SimRunner.ts'

export function useRunnerUi(runner: SimRunner): RunnerUi {
  return useSyncExternalStore(runner.subscribeUi, () => runner.ui)
}
