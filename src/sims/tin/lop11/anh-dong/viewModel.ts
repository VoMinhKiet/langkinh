import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, type TrangThai } from './model.ts'
import { draw } from './view.ts'

export const sim = defineSim<TrangThai>({ ...meta, content, nen: 'phanMem', mode: 'time', fixedDt: 1 / 60, init, step, loiKe, draw })
