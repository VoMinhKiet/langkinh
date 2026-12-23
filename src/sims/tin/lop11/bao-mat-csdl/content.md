<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11, Kết nối tri thức, Bài 14 mục 4 (trang 72), Bài 15 "Bảo mật và an toàn hệ cơ sở dữ liệu" (73–76), Bài 16 "Công việc quản trị cơ sở dữ liệu" (77–80); Tin học ứng dụng Bài 24 "Thực hành sao lưu dữ liệu" (113–116). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Mỗi nhóm người dùng chỉ được cấp đúng những quyền cần cho công việc.
- GRANT để cấp quyền, REVOKE để thu hồi quyền.
- Sao lưu định kì và để bản sao ở nơi khác để phòng khi thiết bị hỏng.

## Lý thuyết

**1. Bảo mật hệ CSDL**

- Mỗi nhóm người dùng chỉ được cấp **đúng những quyền cần cho công việc**.

| Nhóm | Xem | Thêm | Sửa, xóa dòng | Tạo, xóa bảng |
|---|---|---|---|---|
| Khách | có | không | không | không |
| Người nhập liệu | có | có | không | không |
| Người biên tập | có | có | có | không |
| Quản trị | có | có | có | có |

- Cấp quyền: `GRANT quyền ON csdl.bảng TO người_dùng`. Thu hồi: `REVOKE quyền ON csdl.bảng FROM người_dùng`.
- Cần có quy định về trách nhiệm giữ tài khoản, và theo dõi hoạt động của hệ thống.

**2. Bảo đảm an toàn dữ liệu**

- **Sự cố nguồn điện**: dùng bộ lưu điện (UPS), hệ thống điện dự phòng.
- **Hỏng thiết bị lưu trữ**: theo dõi, thay thiết bị quá tuổi, **sao lưu định kì** và để bản sao ở nơi khác.

**3. Nhà quản trị CSDL**

- Cài đặt, cập nhật hệ QTCSDL; tạo và phân quyền tài khoản; sao lưu, phục hồi; theo dõi để hệ thống chạy tốt.
- Cần cẩn thận, kiên trì, trung thực, có kiến thức về CSDL và SQL.

> Mô phỏng sao lưu giả sử chép vào cuối ngày, còn sự cố xảy ra giữa ngày.

## Hướng dẫn

1. **Phân quyền.** Chọn người và việc, xem cổng mở hay đóng.
2. **Cấp, thu.** Bấm **Tiến** chạy từng câu lệnh.
3. **Sao lưu.** Đổi nhịp sao lưu và ngày hỏng.
4. **Sự cố.** Bấm vào nhóm đúng.

## Câu hỏi gợi mở

- Sao lưu mỗi ngày thì mất ít dữ liệu nhất, vậy vì sao có nơi chỉ sao lưu mỗi tuần?
- Trong trường mình, ai nên được sửa điểm?

## Tự kiểm tra

**Câu 1.** Sao lưu cuối các ngày 5, 10, 15. Ngày 13 ổ đĩa hỏng. Mất dữ liệu những ngày nào?

<details><summary>Xem đáp án</summary>

Bản gần nhất là cuối ngày 10.

<p class="kq">Đáp án: Ngày 11, 12, 13</p>
</details>

**Câu 2.** Người chỉ cần tra cứu thì cấp quyền gì?

<details><summary>Xem đáp án</summary>

Chỉ cần xem.

<p class="kq">Đáp án: SELECT</p>
</details>
