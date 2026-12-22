<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11, Kết nối tri thức, Bài 14 "SQL – Ngôn ngữ truy vấn có cấu trúc" (trang 69–72); Tin học ứng dụng Bài 19–23 thực hành với MySQL và HeidiSQL (91–112). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- SELECT … FROM … WHERE lấy ra những dòng thỏa mãn điều kiện.
- INNER JOIN ghép các dòng của hai bảng có mã khớp nhau.
- INSERT thêm, UPDATE sửa, DELETE xóa; quên WHERE khi xóa là mất cả bảng.

## Lý thuyết

**SQL** là ngôn ngữ truy vấn có cấu trúc. Bạn chỉ cần nói **muốn lấy gì**, còn lấy thế nào là việc của hệ QTCSDL. SQL gồm ba phần:

- **Định nghĩa dữ liệu (DDL)**: `CREATE DATABASE`, `CREATE TABLE`, `ALTER TABLE`; khai báo `PRIMARY KEY`, `FOREIGN KEY … REFERENCES …`.
- **Thao tác dữ liệu (DML)**: `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
- **Kiểm soát dữ liệu (DCL)**: `GRANT` (cấp quyền), `REVOKE` (thu hồi quyền).

**Câu truy vấn hay dùng**

| Mệnh đề | Nghĩa |
|---|---|
| `SELECT` các cột | lấy những cột nào (`*` là mọi cột) |
| `FROM` bảng | lấy từ bảng nào |
| `WHERE` điều kiện | chỉ giữ những dòng thỏa điều kiện |
| `ORDER BY` cột `ASC/DESC` | sắp xếp tăng hoặc giảm |
| `INNER JOIN` bảng 2 `ON` điều kiện | ghép các dòng có mã khớp nhau |

**Cập nhật**

- `INSERT INTO bảng VALUES (…)` thêm dòng.
- `UPDATE bảng SET cột = giá trị WHERE …` sửa.
- `DELETE FROM bảng WHERE …` xóa. **Quên WHERE là xóa sạch bảng.**

> Hình mô tả ý nghĩa của câu lệnh theo từng dòng. Hệ QTCSDL thật có cách tìm nhanh hơn, nhưng cho cùng kết quả.

## Hướng dẫn

1. **Tạo bảng.** Bấm **Tiến**, xem từng cột xuất hiện.
2. **Lọc.** Gõ Aid, xem từng dòng được giữ hay bỏ.
3. **Sắp xếp.** Đổi cột và chiều.
4. **Nối bảng.** Xem hai bảng ghép lại theo mã.
5. **Cập nhật.** Chọn thêm, sửa, xóa.

## Câu hỏi gợi mở

- Viết câu lệnh lấy mọi cột của bảng nhacsi.
- Muốn lấy bản nhạc của Văn Cao hoặc Hoàng Việt thì viết WHERE thế nào?

## Tự kiểm tra

**Câu 1.** Câu `SELECT TenNS FROM nhacsi WHERE Aid > 2` trả về mấy dòng?

<details><summary>Xem đáp án</summary>

Có Aid = 3 và Aid = 4.

<p class="kq">Đáp án: 2 dòng</p>
</details>

**Câu 2.** Cần tên bản nhạc kèm tên nhạc sĩ. Phải dùng mệnh đề nào?

<details><summary>Xem đáp án</summary>

Hai cột nằm ở hai bảng khác nhau.

<p class="kq">Đáp án: INNER JOIN … ON …</p>
</details>
