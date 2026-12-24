import { Icon } from '../../../engine/views/Icon.tsx'
import type { MonHoc } from '../../models/registry.ts'

/** Icon của từng môn. Cỡ tính bằng rem (size/16) để phóng theo chữ khi bật chế độ máy chiếu. */
export const MonIcon = ({ mon, size = 40 }: { mon: MonHoc; size?: number }) => <Icon ten={mon} className="ic-mon" style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }} />
