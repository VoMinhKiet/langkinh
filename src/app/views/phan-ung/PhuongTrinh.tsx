import { Fragment } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { chiSoDuoi } from '../../models/phan-ung/congThuc.ts'
import { kiHieuIon, type MucIon } from '../../models/phan-ung/ionRutGon.ts'
import { docPhuongTrinh, KY_HIEU_THE } from '../../models/phan-ung/moTa.ts'
import type { Muc, PhanUng } from '../../models/phan-ung/phanUng.ts'

function Ve({ muc }: { muc: Muc[] }) {
  return muc.map((m, i) => (
    <Fragment key={m.chat.id}>
      {i > 0 && <span className="pt-dau">+</span>}
      <span className="pt-chat">
        {m.heChu && <b className="pt-he">{m.heChu}</b>}
        {chiSoDuoi(m.chat.ct)}
        <small>({m.chat.id.endsWith('-dac') ? 'đặc' : KY_HIEU_THE[m.the]})</small>
        {m.dau && <b className="pt-khi">{m.dau}</b>}
      </span>
    </Fragment>
  ))
}

/** Phương trình hóa học có hệ số, thể của từng chất và điều kiện ghi trên mũi tên. */
export function PhuongTrinh({ p }: { p: PhanUng }) {
  return (
    <p className="phuong-trinh" role="img" aria-label={docPhuongTrinh(p)}>
      <Ve muc={p.trai} />
      <span className="pt-mui-ten" data-chieu={p.thuanNghich ? 'hai' : 'mot'}>
        <small>{p.dieuKien.join(', ')}</small>
        <Icon ten={p.thuanNghich ? 'thuanNghich' : 'muiDai'} />
      </span>
      <Ve muc={p.phai} />
    </p>
  )
}

const VeIon = ({ muc }: { muc: MucIon[] }) => muc.map((m, i) => <Fragment key={m.kh + m.dt}>{i > 0 && ' + '}{m.he > 1 && m.he}{kiHieuIon(m.kh, m.dt)}</Fragment>)
export function PhuongTrinhIon({ trai, phai }: { trai: MucIon[]; phai: MucIon[] }) {
  return (
    <p className="phuong-trinh ion">
      <span><VeIon muc={trai} /> <Icon ten="muiDai" /> <VeIon muc={phai} /></span>
    </p>
  )
}
