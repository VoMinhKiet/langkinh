<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11, Kết nối tri thức, Bài 10 "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí" (trang 49–52), Bài 11 "Cơ sở dữ liệu" (53–57), Bài 12 "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu" (58–63), Bài 13 "Cơ sở dữ liệu quan hệ" (64–68); Tin học ứng dụng Bài 17–20 (81–99). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- CSDL quan hệ lưu dữ liệu trong các bảng: hàng là bản ghi, cột là trường.
- Khóa chính không trùng, không trống, dùng để phân biệt các bản ghi.
- Khóa ngoài trỏ tới khóa chính của bảng khác, nhờ đó hai bảng liên kết với nhau.

## Lý thuyết

**1. Vì sao cần cơ sở dữ liệu?**

- Công việc quản lí nào cũng phải **thu thập, lưu trữ, cập nhật và khai thác** dữ liệu.
- **Cơ sở dữ liệu (CSDL)** là tập hợp dữ liệu có liên quan với nhau, tổ chức theo cấu trúc, lưu trên máy tính để nhiều người khai thác.
- Lưu lặp lại một dữ liệu ở nhiều nơi thì tốn chỗ và dễ **mâu thuẫn**. CSDL cần tính cấu trúc, không dư thừa, toàn vẹn, nhất quán, độc lập với phần mềm, bảo mật.

**2. Hệ quản trị CSDL và hệ CSDL**

- **Hệ QTCSDL** là phần mềm để tạo, cập nhật, truy xuất và bảo vệ CSDL. Ví dụ MySQL, SQL Server, Oracle.
- **Hệ CSDL** gồm CSDL, hệ QTCSDL và các phần mềm ứng dụng.
- **Tập trung**: dữ liệu ở một nơi. **Phân tán**: dữ liệu ở nhiều nơi nối mạng.

**3. CSDL quan hệ**

- Dữ liệu nằm trong các **bảng**. Mỗi hàng là một **bản ghi**, mỗi cột là một **trường** (thuộc tính).
- **Khóa chính**: trường (hoặc nhóm trường) có giá trị không trùng, không trống, dùng để phân biệt các bản ghi.
- **Khóa ngoài**: trường của bảng này trỏ tới khóa chính của bảng khác. Nhờ đó hai bảng liên kết với nhau.
- Mỗi trường có **kiểu dữ liệu**: số nguyên (INT), chuỗi (VARCHAR), ngày (DATE)…

> Hệ phân tán trong bài chỉ vẽ ba trạm cho dễ nhìn. Hệ thật có thể còn chép dự phòng dữ liệu giữa các trạm.

## Hướng dẫn

1. **Tách bảng.** So hai cách lưu khi phải sửa một cái tên.
2. **Khóa chính.** Gõ mã cho nhạc sĩ mới, thử cả mã đã có.
3. **Khóa ngoài.** Chọn bản nhạc, xem mũi tên trỏ tới đâu.
4. **Hệ CSDL.** Cho một máy chủ hỏng ở hai kiểu tổ chức.

## Câu hỏi gợi mở

- Bảng học sinh nên chọn trường nào làm khóa chính?
- Nếu một bản nhạc do hai nhạc sĩ cùng viết thì phải tổ chức bảng thế nào?

## Tự kiểm tra

**Câu 1.** Bảng Mượn sách có các trường: số phiếu, mã học sinh, mã sách, ngày mượn. Đâu là khóa chính, đâu là khóa ngoài?

<details><summary>Xem đáp án</summary>

Số phiếu không trùng nhau. Mã học sinh và mã sách trỏ sang hai bảng khác.

<p class="kq">Đáp án: Khóa chính: số phiếu; khóa ngoài: mã học sinh, mã sách</p>
</details>

**Câu 2.** Vì sao không lấy họ tên làm khóa chính?

<details><summary>Xem đáp án</summary>

Hai người có thể trùng tên.

<p class="kq">Đáp án: Vì có thể trùng</p>
</details>
