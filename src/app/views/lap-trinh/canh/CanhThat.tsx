import type { ReactNode } from 'react'
import type { TenCanh } from '../../../models/lap-trinh/khoaHoc.ts'
import { ChiaKeo, HeoDat, HoaDon, QuayNuoc, RapPhim, TheHocSinh } from './canh1.tsx'
import { GheRap, ManhVuon, MayBanNuoc, SacPin, TuoiCay, XauHat } from './canh2.tsx'
import { BupBe, DoanTau, MayEp, PhongTro, TheNhanVat, TranhDiem } from './canh3.tsx'
import type { CanhProps } from './chung.tsx'

const CANH: Record<TenCanh, (p: CanhProps) => ReactNode> = {
  'quay-nuoc': QuayNuoc, 'the-hoc-sinh': TheHocSinh, 'hoa-don': HoaDon, 'chia-keo': ChiaKeo, 'heo-dat': HeoDat, 'rap-phim': RapPhim,
  'manh-vuon': ManhVuon, 'tuoi-cay': TuoiCay, 'may-ban-nuoc': MayBanNuoc, 'sac-pin': SacPin, 'xau-hat': XauHat, 'ghe-rap': GheRap,
  'may-ep': MayEp, 'bup-be': BupBe, 'doan-tau': DoanTau, 'tranh-diem': TranhDiem, 'phong-tro': PhongTro, 'the-nhan-vat': TheNhanVat,
}
/** Cảnh đời thường, vẽ theo giá trị các biến tại bước đang chiếu. */
export function CanhThat({ ten, ...p }: CanhProps & { ten: TenCanh }) {
  const Canh = CANH[ten]
  return <Canh {...p} />
}
