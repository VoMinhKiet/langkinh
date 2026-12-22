import { DS_HINH_TIN } from './dsHinhTin.tsx'
import { M, N, P, R } from './HinhTinNet.tsx'

/** Hình minh họa thẻ bài môn Tin. Chưa có hình riêng thì hiện chiếc máy tính cười. */
export function HinhTin({ ten }: { ten: string }) {
  return (
    DS_HINH_TIN[ten] ?? (
      <N m="blue">
        <P d="M80 66v14M58 83h44" n={5} />
        <R x={40} y={12} w={80} h={54} m="sky" r={7} />
        <M x={80} y={38} r={22} />
      </N>
    )
  )
}
