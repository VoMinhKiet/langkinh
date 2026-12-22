<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 26 "Phương pháp làm mịn dần trong thiết kế chương trình" (trang 118–122), Bài 27 thực hành (123–126), Bài 28 "Thiết kế chương trình theo mô đun" (127–131), Bài 29 thực hành (132–136), Bài 30 "Thiết lập thư viện cho chương trình" (137–142), Bài 31 thực hành (143–146). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Làm mịn dần: đi từ việc chung tới việc nhỏ, đủ nhỏ thì viết thành lệnh.
- Mỗi mô đun làm một việc, tương đối độc lập nên dễ kiểm thử và dễ sửa.
- Thư viện là tệp chứa các hàm viết sẵn, dùng lại bằng lệnh import.

## Lý thuyết

**1. Làm mịn dần**

Bắt đầu từ yêu cầu chung, chia thành các việc nhỏ hơn. Việc nào còn to thì chia tiếp, tới khi mỗi việc viết được bằng vài câu lệnh. Đi từ **tổng quát tới chi tiết**.

**2. Thiết kế theo mô đun**

- Chia chương trình thành các **mô đun** (hàm, thủ tục), mỗi mô đun làm một việc, tương đối độc lập.
- Lợi ích: dễ đọc, dễ kiểm thử từng phần, dễ sửa và bổ sung, nhiều người cùng làm được, dùng lại được.

**3. Thư viện**

- **Thư viện** là tệp chứa các hàm viết sẵn. Chương trình khác dùng lại bằng lệnh `import`.

**4. Danh sách liên kết**

- Gồm các **node**. Mỗi node có khóa (`key`) và mũi tên (`next`) tới node kế tiếp. `head` trỏ tới node đầu.
- Chèn hay xóa ở đầu rất nhanh vì chỉ đổi mũi tên. Đổi lại, muốn tới một node phải đi lần lượt từ đầu.

> Số liệu cửa hàng là ví dụ tự đặt, giá tính bằng nghìn đồng.

## Hướng dẫn

1. **Làm mịn dần.** Bấm **Tiến**, xem một việc tách thành nhiều việc.
2. **Mô đun.** Đổi yêu cầu của cửa hàng, xem mô đun nào phải sửa.
3. **Thư viện.** Xem một hàm được dùng ở hai nơi.
4. **Liên kết.** Chọn thao tác, theo dõi các mũi tên.

## Câu hỏi gợi mở

- Vì sao phải nối `p.next` trước rồi mới đổi `head`?
- Bạn chia việc "tổ chức sinh nhật" thành những mô đun nào?

## Tự kiểm tra

**Câu 1.** Danh sách liên kết: head → 4 → 9 → None. Chèn 6 vào đầu thì thành gì?

<details><summary>Xem đáp án</summary>

Node 6 trỏ vào 4, head trỏ vào 6.

<p class="kq">Đáp án: head → 6 → 4 → 9 → None</p>
</details>

**Câu 2.** Muốn thêm chức năng vẽ biểu đồ vào chương trình doanh thu. Có phải viết lại các mô đun cũ không?

<details><summary>Xem đáp án</summary>

Chỉ thêm một mô đun mới và một lời gọi.

<p class="kq">Đáp án: Không</p>
</details>
