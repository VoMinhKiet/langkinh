// Model: danh mục tất cả bài mô phỏng. Mỗi bài là một CatalogEntry: meta nhẹ (nạp ngay)
// cộng với hàm load() nạp phần chạy của bài khi cần (lazy import, tách thành file riêng khi build).
import type { AnySimDefinition, MonHoc, SimMeta } from '../../engine/models/types.ts'
import { meta as demoMeta } from '../../sims/vatly/lop10/demo-bong-roi/meta.ts'
import { meta as xeMeta } from '../../sims/vatly/lop10/chuyen-dong-thang-bien-doi-deu/meta.ts'
import { meta as tocDoMeta } from '../../sims/hoahoc/lop10/toc-do-phan-ung/meta.ts'
import { meta as mangMeta } from '../../sims/sinhhoc/lop10/van-chuyen-qua-mang/meta.ts'
import { meta as parabolMeta } from '../../sims/toan/lop10/ham-so-bac-hai/meta.ts'
import { meta as giaoThoaMeta } from '../../sims/vatly/lop11/giao-thoa-song/meta.ts'
import { meta as boyleMeta } from '../../sims/vatly/lop12/dinh-luat-boyle/meta.ts'
import { meta as chuanDoMeta } from '../../sims/hoahoc/lop11/chuan-do-acid-base/meta.ts'
import { meta as pinMeta } from '../../sims/hoahoc/lop12/pin-dien-hoa/meta.ts'
import { meta as quangHopMeta } from '../../sims/sinhhoc/lop11/quang-hop/meta.ts'
import { meta as mendelMeta } from '../../sims/sinhhoc/lop12/di-truyen-mendel/meta.ts'
import { meta as tichPhanMeta } from '../../sims/toan/lop12/tich-phan/meta.ts'
import { meta as daoHamMeta } from '../../sims/toan/lop11/dao-ham-tiep-tuyen/meta.ts'
// Tin học 6–12, xếp theo lớp rồi theo thứ tự bài trong SGK.
import { meta as tin6XuLiThongTin } from '../../sims/tin/lop6/xu-li-thong-tin/meta.ts'
import { meta as tin6DayBit } from '../../sims/tin/lop6/day-bit/meta.ts'
import { meta as tin6MangInternet } from '../../sims/tin/lop6/mang-internet/meta.ts'
import { meta as tin6WebTimKiem } from '../../sims/tin/lop6/web-tim-kiem/meta.ts'
import { meta as tin6ThuDienTu } from '../../sims/tin/lop6/thu-dien-tu/meta.ts'
import { meta as tin6SoDoTuDuy } from '../../sims/tin/lop6/so-do-tu-duy/meta.ts'
import { meta as tin6SoanThao } from '../../sims/tin/lop6/soan-thao/meta.ts'
import { meta as tin6ThuatToan } from '../../sims/tin/lop6/thuat-toan/meta.ts'
import { meta as tin6ChuongTrinh } from '../../sims/tin/lop6/chuong-trinh/meta.ts'
import { meta as tin7ThietBiVaoRa } from '../../sims/tin/lop7/thiet-bi-vao-ra/meta.ts'
import { meta as tin7TepThuMuc } from '../../sims/tin/lop7/tep-thu-muc/meta.ts'
import { meta as tin7MangXaHoi } from '../../sims/tin/lop7/mang-xa-hoi/meta.ts'
import { meta as tin7BangTinh } from '../../sims/tin/lop7/bang-tinh/meta.ts'
import { meta as tin7TrinhChieu } from '../../sims/tin/lop7/trinh-chieu/meta.ts'
import { meta as tin7TimKiemTuanTu } from '../../sims/tin/lop7/tim-kiem-tuan-tu/meta.ts'
import { meta as tin7TimKiemNhiPhan } from '../../sims/tin/lop7/tim-kiem-nhi-phan/meta.ts'
import { meta as tin7SapXep } from '../../sims/tin/lop7/sap-xep/meta.ts'
import { meta as tin8MayTinhCoHoc } from '../../sims/tin/lop8/may-tinh-co-hoc/meta.ts'
import { meta as tin8ThongTinSo } from '../../sims/tin/lop8/thong-tin-so/meta.ts'
import { meta as tin8DiaChiOTinh } from '../../sims/tin/lop8/dia-chi-o-tinh/meta.ts'
import { meta as tin8SapXepLoc } from '../../sims/tin/lop8/sap-xep-loc/meta.ts'
import { meta as tin8BieuDo } from '../../sims/tin/lop8/bieu-do/meta.ts'
import { meta as tin8VanBanTrangChieu } from '../../sims/tin/lop8/van-ban-trang-chieu/meta.ts'
import { meta as tin8ChinhSuaAnh } from '../../sims/tin/lop8/chinh-sua-anh/meta.ts'
import { meta as tin8LapTrinhTrucQuan } from '../../sims/tin/lop8/lap-trinh-truc-quan/meta.ts'
import { meta as tin9TheGioiSo } from '../../sims/tin/lop9/the-gioi-so/meta.ts'
import { meta as tin9ChatLuongThongTin } from '../../sims/tin/lop9/chat-luong-thong-tin/meta.ts'
import { meta as tin9PhapLiInternet } from '../../sims/tin/lop9/phap-li-internet/meta.ts'
import { meta as tin9PhanMemMoPhong } from '../../sims/tin/lop9/phan-mem-mo-phong/meta.ts'
import { meta as tin9HamBangTinh } from '../../sims/tin/lop9/ham-bang-tinh/meta.ts'
import { meta as tin9DungVideo } from '../../sims/tin/lop9/dung-video/meta.ts'
import { meta as tin9BaiToanTinHoc } from '../../sims/tin/lop9/bai-toan-tin-hoc/meta.ts'
import { meta as tin9NgheNghiep } from '../../sims/tin/lop9/nghe-nghiep/meta.ts'
import { meta as tin10BangMaKiTu } from '../../sims/tin/lop10/bang-ma-ki-tu/meta.ts'
import { meta as tin10HeNhiPhanLogic } from '../../sims/tin/lop10/he-nhi-phan-du-lieu-logic/meta.ts'
import { meta as tin10AmThanhHinhAnh } from '../../sims/tin/lop10/am-thanh-hinh-anh/meta.ts'
import { meta as tin10DamMayIot } from '../../sims/tin/lop10/dam-may-iot/meta.ts'
import { meta as tin10AnToanMang } from '../../sims/tin/lop10/an-toan-mang/meta.ts'
import { meta as tin10DoHoaVecto } from '../../sims/tin/lop10/do-hoa-vecto/meta.ts'
import { meta as tin10PythonBien } from '../../sims/tin/lop10/python-bien/meta.ts'
import { meta as tin10PythonIf } from '../../sims/tin/lop10/python-if/meta.ts'
import { meta as tin10PythonVongLap } from '../../sims/tin/lop10/python-vong-lap/meta.ts'
import { meta as tin10PythonDanhSach } from '../../sims/tin/lop10/python-danh-sach/meta.ts'
import { meta as tin10PythonXau } from '../../sims/tin/lop10/python-xau/meta.ts'
import { meta as tin10PythonHam } from '../../sims/tin/lop10/python-ham/meta.ts'
import { meta as tin10PythonGoLoi } from '../../sims/tin/lop10/python-go-loi/meta.ts'
import { meta as tin10Robot } from '../../sims/tin/lop10/robot/meta.ts'
import { meta as tin10CamBienRobot } from '../../sims/tin/lop10/cam-bien-robot/meta.ts'
import { meta as tin10NapChuongTrinh } from '../../sims/tin/lop10/nap-chuong-trinh/meta.ts'
import { meta as tin10MucLuc } from '../../sims/tin/lop10/muc-luc/meta.ts'
import { meta as tin10BaoGia } from '../../sims/tin/lop10/bao-gia/meta.ts'
import { meta as tin10TroChoiTrinhChieu } from '../../sims/tin/lop10/tro-choi-trinh-chieu/meta.ts'
import { meta as tin11HeDieuHanh } from '../../sims/tin/lop11/he-dieu-hanh/meta.ts'
import { meta as tin11MachLogic } from '../../sims/tin/lop11/mach-logic/meta.ts'
import { meta as tin11ChiaSeAnToan } from '../../sims/tin/lop11/chia-se-an-toan/meta.ts'
import { meta as tin11CsdlQuanHe } from '../../sims/tin/lop11/csdl-quan-he/meta.ts'
import { meta as tin11Sql } from '../../sims/tin/lop11/sql/meta.ts'
import { meta as tin11BaoMatCsdl } from '../../sims/tin/lop11/bao-mat-csdl/meta.ts'
import { meta as tin11MangHaiChieu } from '../../sims/tin/lop11/mang-hai-chieu/meta.ts'
import { meta as tin11TimKiem } from '../../sims/tin/lop11/tim-kiem/meta.ts'
import { meta as tin11SapXep } from '../../sims/tin/lop11/sap-xep/meta.ts'
import { meta as tin11DoPhucTap } from '../../sims/tin/lop11/do-phuc-tap/meta.ts'
import { meta as tin11MoDun } from '../../sims/tin/lop11/mo-dun/meta.ts'
import { meta as tin11AnhDong } from '../../sims/tin/lop11/anh-dong/meta.ts'
import { meta as tin11VeTrangTri } from '../../sims/tin/lop11/ve-trang-tri/meta.ts'
import { meta as tin11HoatHinh } from '../../sims/tin/lop11/hoat-hinh/meta.ts'
import { meta as tin11LopAnh } from '../../sims/tin/lop11/lop-anh/meta.ts'
import { meta as tin11DeQuy } from '../../sims/tin/lop11/de-quy/meta.ts'
import { meta as tin12TriTueNhanTao } from '../../sims/tin/lop12/tri-tue-nhan-tao/meta.ts'
import { meta as tin12MangGoiTin } from '../../sims/tin/lop12/goi-tin/meta.ts'
import { meta as tin12ThietBiMang } from '../../sims/tin/lop12/thiet-bi-mang/meta.ts'
import { meta as tin12UngXuMang } from '../../sims/tin/lop12/ung-xu-mang/meta.ts'
import { meta as tin12Html } from '../../sims/tin/lop12/html/meta.ts'
import { meta as tin12HtmlLienKet } from '../../sims/tin/lop12/html-lien-ket/meta.ts'
import { meta as tin12Css } from '../../sims/tin/lop12/css/meta.ts'
import { meta as tin12CssUuTien } from '../../sims/tin/lop12/css-uu-tien/meta.ts'
import { meta as tin12ThietKeWeb } from '../../sims/tin/lop12/thiet-ke-web/meta.ts'
import { meta as tin12HocMay } from '../../sims/tin/lop12/hoc-may/meta.ts'
import { meta as tin12KhoaHocDuLieu } from '../../sims/tin/lop12/khoa-hoc-du-lieu/meta.ts'
import { meta as tin12MoPhong } from '../../sims/tin/lop12/mo-phong/meta.ts'
import { meta as tin12NganXepHangDoi } from '../../sims/tin/lop12/ngan-xep-hang-doi/meta.ts'
import { meta as tin12CayNhiPhan } from '../../sims/tin/lop12/cay-nhi-phan/meta.ts'
import { meta as tin12DoThi } from '../../sims/tin/lop12/do-thi/meta.ts'
import { meta as tin12HuongNghiep } from '../../sims/tin/lop12/huong-nghiep/meta.ts'
import { meta as tin12QuanLiDuAn } from '../../sims/tin/lop12/quan-li-du-an/meta.ts'
import { meta as tin12SaoLuu } from '../../sims/tin/lop12/sao-luu/meta.ts'
import { meta as tin12Pivot } from '../../sims/tin/lop12/pivot/meta.ts'
import { meta as tin12TuongQuan } from '../../sims/tin/lop12/tuong-quan/meta.ts'

export type { MonHoc, SimMeta }

/** Một dòng của danh mục. */
export interface CatalogEntry {
  /** Thông tin nhẹ, dùng ở trang chủ. */
  meta: SimMeta
  /** Nạp phần chạy của bài (model, vẽ, nội dung). Chỉ gọi khi học sinh mở bài. */
  load: () => Promise<AnySimDefinition>
}

/** Các bài Tin học 6–12. */
const TIN: CatalogEntry[] = [
  { meta: tin6XuLiThongTin, load: () => import('../../sims/tin/lop6/xu-li-thong-tin/viewModel.ts').then((m) => m.sim) },
  { meta: tin6DayBit, load: () => import('../../sims/tin/lop6/day-bit/viewModel.ts').then((m) => m.sim) },
  { meta: tin6MangInternet, load: () => import('../../sims/tin/lop6/mang-internet/viewModel.ts').then((m) => m.sim) },
  { meta: tin6WebTimKiem, load: () => import('../../sims/tin/lop6/web-tim-kiem/viewModel.ts').then((m) => m.sim) },
  { meta: tin6ThuDienTu, load: () => import('../../sims/tin/lop6/thu-dien-tu/viewModel.ts').then((m) => m.sim) },
  { meta: tin6SoDoTuDuy, load: () => import('../../sims/tin/lop6/so-do-tu-duy/viewModel.ts').then((m) => m.sim) },
  { meta: tin6SoanThao, load: () => import('../../sims/tin/lop6/soan-thao/viewModel.ts').then((m) => m.sim) },
  { meta: tin6ThuatToan, load: () => import('../../sims/tin/lop6/thuat-toan/viewModel.ts').then((m) => m.sim) },
  { meta: tin6ChuongTrinh, load: () => import('../../sims/tin/lop6/chuong-trinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin7ThietBiVaoRa, load: () => import('../../sims/tin/lop7/thiet-bi-vao-ra/viewModel.ts').then((m) => m.sim) },
  { meta: tin7TepThuMuc, load: () => import('../../sims/tin/lop7/tep-thu-muc/viewModel.ts').then((m) => m.sim) },
  { meta: tin7MangXaHoi, load: () => import('../../sims/tin/lop7/mang-xa-hoi/viewModel.ts').then((m) => m.sim) },
  { meta: tin7BangTinh, load: () => import('../../sims/tin/lop7/bang-tinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin7TrinhChieu, load: () => import('../../sims/tin/lop7/trinh-chieu/viewModel.ts').then((m) => m.sim) },
  { meta: tin7TimKiemTuanTu, load: () => import('../../sims/tin/lop7/tim-kiem-tuan-tu/viewModel.ts').then((m) => m.sim) },
  { meta: tin7TimKiemNhiPhan, load: () => import('../../sims/tin/lop7/tim-kiem-nhi-phan/viewModel.ts').then((m) => m.sim) },
  { meta: tin7SapXep, load: () => import('../../sims/tin/lop7/sap-xep/viewModel.ts').then((m) => m.sim) },
  { meta: tin8MayTinhCoHoc, load: () => import('../../sims/tin/lop8/may-tinh-co-hoc/viewModel.ts').then((m) => m.sim) },
  { meta: tin8ThongTinSo, load: () => import('../../sims/tin/lop8/thong-tin-so/viewModel.ts').then((m) => m.sim) },
  { meta: tin8DiaChiOTinh, load: () => import('../../sims/tin/lop8/dia-chi-o-tinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin8SapXepLoc, load: () => import('../../sims/tin/lop8/sap-xep-loc/viewModel.ts').then((m) => m.sim) },
  { meta: tin8BieuDo, load: () => import('../../sims/tin/lop8/bieu-do/viewModel.ts').then((m) => m.sim) },
  { meta: tin8VanBanTrangChieu, load: () => import('../../sims/tin/lop8/van-ban-trang-chieu/viewModel.ts').then((m) => m.sim) },
  { meta: tin8ChinhSuaAnh, load: () => import('../../sims/tin/lop8/chinh-sua-anh/viewModel.ts').then((m) => m.sim) },
  { meta: tin8LapTrinhTrucQuan, load: () => import('../../sims/tin/lop8/lap-trinh-truc-quan/viewModel.ts').then((m) => m.sim) },
  { meta: tin9TheGioiSo, load: () => import('../../sims/tin/lop9/the-gioi-so/viewModel.ts').then((m) => m.sim) },
  { meta: tin9ChatLuongThongTin, load: () => import('../../sims/tin/lop9/chat-luong-thong-tin/viewModel.ts').then((m) => m.sim) },
  { meta: tin9PhapLiInternet, load: () => import('../../sims/tin/lop9/phap-li-internet/viewModel.ts').then((m) => m.sim) },
  { meta: tin9PhanMemMoPhong, load: () => import('../../sims/tin/lop9/phan-mem-mo-phong/viewModel.ts').then((m) => m.sim) },
  { meta: tin9HamBangTinh, load: () => import('../../sims/tin/lop9/ham-bang-tinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin9DungVideo, load: () => import('../../sims/tin/lop9/dung-video/viewModel.ts').then((m) => m.sim) },
  { meta: tin9BaiToanTinHoc, load: () => import('../../sims/tin/lop9/bai-toan-tin-hoc/viewModel.ts').then((m) => m.sim) },
  { meta: tin9NgheNghiep, load: () => import('../../sims/tin/lop9/nghe-nghiep/viewModel.ts').then((m) => m.sim) },
  { meta: tin10BangMaKiTu, load: () => import('../../sims/tin/lop10/bang-ma-ki-tu/viewModel.ts').then((m) => m.sim) },
  { meta: tin10HeNhiPhanLogic, load: () => import('../../sims/tin/lop10/he-nhi-phan-du-lieu-logic/viewModel.ts').then((m) => m.sim) },
  { meta: tin10AmThanhHinhAnh, load: () => import('../../sims/tin/lop10/am-thanh-hinh-anh/viewModel.ts').then((m) => m.sim) },
  { meta: tin10DamMayIot, load: () => import('../../sims/tin/lop10/dam-may-iot/viewModel.ts').then((m) => m.sim) },
  { meta: tin10AnToanMang, load: () => import('../../sims/tin/lop10/an-toan-mang/viewModel.ts').then((m) => m.sim) },
  { meta: tin10DoHoaVecto, load: () => import('../../sims/tin/lop10/do-hoa-vecto/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonBien, load: () => import('../../sims/tin/lop10/python-bien/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonIf, load: () => import('../../sims/tin/lop10/python-if/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonVongLap, load: () => import('../../sims/tin/lop10/python-vong-lap/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonDanhSach, load: () => import('../../sims/tin/lop10/python-danh-sach/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonXau, load: () => import('../../sims/tin/lop10/python-xau/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonHam, load: () => import('../../sims/tin/lop10/python-ham/viewModel.ts').then((m) => m.sim) },
  { meta: tin10PythonGoLoi, load: () => import('../../sims/tin/lop10/python-go-loi/viewModel.ts').then((m) => m.sim) },
  { meta: tin10Robot, load: () => import('../../sims/tin/lop10/robot/viewModel.ts').then((m) => m.sim) },
  { meta: tin10CamBienRobot, load: () => import('../../sims/tin/lop10/cam-bien-robot/viewModel.ts').then((m) => m.sim) },
  { meta: tin10NapChuongTrinh, load: () => import('../../sims/tin/lop10/nap-chuong-trinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin10MucLuc, load: () => import('../../sims/tin/lop10/muc-luc/viewModel.ts').then((m) => m.sim) },
  { meta: tin10BaoGia, load: () => import('../../sims/tin/lop10/bao-gia/viewModel.ts').then((m) => m.sim) },
  { meta: tin10TroChoiTrinhChieu, load: () => import('../../sims/tin/lop10/tro-choi-trinh-chieu/viewModel.ts').then((m) => m.sim) },
  { meta: tin11HeDieuHanh, load: () => import('../../sims/tin/lop11/he-dieu-hanh/viewModel.ts').then((m) => m.sim) },
  { meta: tin11MachLogic, load: () => import('../../sims/tin/lop11/mach-logic/viewModel.ts').then((m) => m.sim) },
  { meta: tin11ChiaSeAnToan, load: () => import('../../sims/tin/lop11/chia-se-an-toan/viewModel.ts').then((m) => m.sim) },
  { meta: tin11CsdlQuanHe, load: () => import('../../sims/tin/lop11/csdl-quan-he/viewModel.ts').then((m) => m.sim) },
  { meta: tin11Sql, load: () => import('../../sims/tin/lop11/sql/viewModel.ts').then((m) => m.sim) },
  { meta: tin11BaoMatCsdl, load: () => import('../../sims/tin/lop11/bao-mat-csdl/viewModel.ts').then((m) => m.sim) },
  { meta: tin11MangHaiChieu, load: () => import('../../sims/tin/lop11/mang-hai-chieu/viewModel.ts').then((m) => m.sim) },
  { meta: tin11TimKiem, load: () => import('../../sims/tin/lop11/tim-kiem/viewModel.ts').then((m) => m.sim) },
  { meta: tin11SapXep, load: () => import('../../sims/tin/lop11/sap-xep/viewModel.ts').then((m) => m.sim) },
  { meta: tin11DoPhucTap, load: () => import('../../sims/tin/lop11/do-phuc-tap/viewModel.ts').then((m) => m.sim) },
  { meta: tin11MoDun, load: () => import('../../sims/tin/lop11/mo-dun/viewModel.ts').then((m) => m.sim) },
  { meta: tin11AnhDong, load: () => import('../../sims/tin/lop11/anh-dong/viewModel.ts').then((m) => m.sim) },
  { meta: tin11VeTrangTri, load: () => import('../../sims/tin/lop11/ve-trang-tri/viewModel.ts').then((m) => m.sim) },
  { meta: tin11HoatHinh, load: () => import('../../sims/tin/lop11/hoat-hinh/viewModel.ts').then((m) => m.sim) },
  { meta: tin11LopAnh, load: () => import('../../sims/tin/lop11/lop-anh/viewModel.ts').then((m) => m.sim) },
  { meta: tin11DeQuy, load: () => import('../../sims/tin/lop11/de-quy/viewModel.ts').then((m) => m.sim) },
  { meta: tin12TriTueNhanTao, load: () => import('../../sims/tin/lop12/tri-tue-nhan-tao/viewModel.ts').then((m) => m.sim) },
  { meta: tin12MangGoiTin, load: () => import('../../sims/tin/lop12/goi-tin/viewModel.ts').then((m) => m.sim) },
  { meta: tin12ThietBiMang, load: () => import('../../sims/tin/lop12/thiet-bi-mang/viewModel.ts').then((m) => m.sim) },
  { meta: tin12UngXuMang, load: () => import('../../sims/tin/lop12/ung-xu-mang/viewModel.ts').then((m) => m.sim) },
  { meta: tin12Html, load: () => import('../../sims/tin/lop12/html/viewModel.ts').then((m) => m.sim) },
  { meta: tin12HtmlLienKet, load: () => import('../../sims/tin/lop12/html-lien-ket/viewModel.ts').then((m) => m.sim) },
  { meta: tin12Css, load: () => import('../../sims/tin/lop12/css/viewModel.ts').then((m) => m.sim) },
  { meta: tin12CssUuTien, load: () => import('../../sims/tin/lop12/css-uu-tien/viewModel.ts').then((m) => m.sim) },
  { meta: tin12ThietKeWeb, load: () => import('../../sims/tin/lop12/thiet-ke-web/viewModel.ts').then((m) => m.sim) },
  { meta: tin12HocMay, load: () => import('../../sims/tin/lop12/hoc-may/viewModel.ts').then((m) => m.sim) },
  { meta: tin12KhoaHocDuLieu, load: () => import('../../sims/tin/lop12/khoa-hoc-du-lieu/viewModel.ts').then((m) => m.sim) },
  { meta: tin12MoPhong, load: () => import('../../sims/tin/lop12/mo-phong/viewModel.ts').then((m) => m.sim) },
  { meta: tin12NganXepHangDoi, load: () => import('../../sims/tin/lop12/ngan-xep-hang-doi/viewModel.ts').then((m) => m.sim) },
  { meta: tin12CayNhiPhan, load: () => import('../../sims/tin/lop12/cay-nhi-phan/viewModel.ts').then((m) => m.sim) },
  { meta: tin12DoThi, load: () => import('../../sims/tin/lop12/do-thi/viewModel.ts').then((m) => m.sim) },
  { meta: tin12HuongNghiep, load: () => import('../../sims/tin/lop12/huong-nghiep/viewModel.ts').then((m) => m.sim) },
  { meta: tin12QuanLiDuAn, load: () => import('../../sims/tin/lop12/quan-li-du-an/viewModel.ts').then((m) => m.sim) },
  { meta: tin12SaoLuu, load: () => import('../../sims/tin/lop12/sao-luu/viewModel.ts').then((m) => m.sim) },
  { meta: tin12Pivot, load: () => import('../../sims/tin/lop12/pivot/viewModel.ts').then((m) => m.sim) },
  { meta: tin12TuongQuan, load: () => import('../../sims/tin/lop12/tuong-quan/viewModel.ts').then((m) => m.sim) },
]

export const catalog: CatalogEntry[] = [
  {
    meta: xeMeta,
    load: () => import('../../sims/vatly/lop10/chuyen-dong-thang-bien-doi-deu/viewModel.ts').then((m) => m.chuyenDongThangBienDoiDeu),
  },
  {
    meta: tocDoMeta,
    load: () => import('../../sims/hoahoc/lop10/toc-do-phan-ung/viewModel.ts').then((m) => m.tocDoPhanUng),
  },
  {
    meta: mangMeta,
    load: () => import('../../sims/sinhhoc/lop10/van-chuyen-qua-mang/viewModel.ts').then((m) => m.vanChuyenQuaMang),
  },
  {
    meta: parabolMeta,
    load: () => import('../../sims/toan/lop10/ham-so-bac-hai/viewModel.ts').then((m) => m.hamSoBacHai),
  },
  {
    meta: giaoThoaMeta,
    load: () => import('../../sims/vatly/lop11/giao-thoa-song/viewModel.ts').then((m) => m.giaoThoaSong),
  },
  {
    meta: boyleMeta,
    load: () => import('../../sims/vatly/lop12/dinh-luat-boyle/viewModel.ts').then((m) => m.dinhLuatBoyle),
  },
  {
    meta: chuanDoMeta,
    load: () => import('../../sims/hoahoc/lop11/chuan-do-acid-base/viewModel.ts').then((m) => m.chuanDoAcidBase),
  },
  {
    meta: pinMeta,
    load: () => import('../../sims/hoahoc/lop12/pin-dien-hoa/viewModel.ts').then((m) => m.pinDienHoa),
  },
  {
    meta: quangHopMeta,
    load: () => import('../../sims/sinhhoc/lop11/quang-hop/viewModel.ts').then((m) => m.quangHopThucVat),
  },
  {
    meta: mendelMeta,
    load: () => import('../../sims/sinhhoc/lop12/di-truyen-mendel/viewModel.ts').then((m) => m.diTruyenMendel),
  },
  {
    meta: tichPhanMeta,
    load: () => import('../../sims/toan/lop12/tich-phan/viewModel.ts').then((m) => m.tichPhan),
  },
  {
    meta: daoHamMeta,
    load: () => import('../../sims/toan/lop11/dao-ham-tiep-tuyen/viewModel.ts').then((m) => m.daoHamTiepTuyen),
  },
  {
    meta: demoMeta,
    load: () => import('../../sims/vatly/lop10/demo-bong-roi/viewModel.ts').then((m) => m.demoBongRoi),
  },
  ...TIN,
]

export function findEntry(id: string): CatalogEntry | undefined {
  return catalog.find((e) => e.meta.id === id)
}
