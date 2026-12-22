<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 7, Kết nối tri thức, Bài 14 (trang 72–73). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Tìm kiếm tuần tự xem lần lượt từ đầu đến cuối danh sách.
- Vòng lặp dừng khi đã tìm thấy hoặc đã hết danh sách.
- Dùng được cho mọi danh sách, nhưng lâu nhất phải so sánh cả $n$ phần tử.

## Lý thuyết

**Bài toán tìm kiếm:** cho một danh sách và một giá trị cần tìm. Giá trị đó có trong danh sách không? Nếu có thì ở vị trí nào?

**Tìm kiếm tuần tự** xem **lần lượt từ đầu đến cuối** danh sách. Chừng nào chưa tìm thấy và chưa hết danh sách thì còn tìm tiếp.

- **Đầu vào:** danh sách và giá trị cần tìm.
- **Đầu ra:** vị trí tìm thấy, hoặc câu trả lời "Không tìm thấy".

**Mô tả thuật toán**

1. Xét phần tử đầu tiên của danh sách.
2. Nếu giá trị của phần tử đang xét bằng giá trị cần tìm thì chuyển sang Bước 4, nếu không thì sang Bước 3.
3. Kiểm tra đã hết danh sách chưa. Đã hết thì chuyển sang Bước 5, chưa hết thì xét phần tử tiếp theo và lặp lại từ Bước 2.
4. Trả lời "Tìm thấy" và chỉ ra vị trí tìm được. Kết thúc.
5. Trả lời "Không tìm thấy". Kết thúc.

Vòng lặp dừng khi có **một trong hai điều kiện**: đã tìm thấy, hoặc đã hết danh sách.

Danh sách có $n$ phần tử thì **nhanh nhất** chỉ cần 1 lần so sánh (nằm ngay đầu), **lâu nhất** cần $n$ lần (nằm cuối, hoặc không có).

Tìm kiếm tuần tự dùng được cho **mọi danh sách**, không cần sắp xếp trước.

> **Đơn giản hóa:** các nhà đều đóng cửa nên bạn giao hàng chỉ biết tên chủ nhà khi gõ cửa. Máy tính cũng vậy: mỗi lần chỉ xem được một phần tử.

## Hướng dẫn

1. **Gõ từng cửa.** Bấm **Tiến** để bạn giao hàng đi từng nhà, tìm nhà bạn Trúc.
2. **Tìm không ra.** Tìm bạn Minh không ở phố này. Để ý lúc nào bạn giao hàng mới kết luận.
3. **Viết thành bước.** Hình bên phải là thuật toán viết bằng lời. Bước đang làm được tô vàng.
4. **Tự thử.** Chọn người cần tìm và số nhà. So số nhà đã gõ cửa.

## Câu hỏi gợi mở

- Vì sao tìm thấy rồi thì phải dừng ngay?
- Ở nhà, bạn hay tìm đồ vật nào theo cách tuần tự?
- Danh sách đã xếp theo thứ tự A, B, C thì có cách nào tìm nhanh hơn không?

## Tự kiểm tra

**Câu 1.** Danh sách có 5 số: 9, 4, 7, 2, 6. Tìm số 7 bằng tìm kiếm tuần tự cần bao nhiêu lần so sánh?

<details><summary>Xem đáp án</summary>

So lần lượt với 9, 4 rồi 7. Tới lần thứ ba thì gặp.

<p class="kq">Đáp án: 3 lần</p>
</details>

**Câu 2.** Vẫn danh sách đó, tìm số 5 thì cần bao nhiêu lần so sánh?

<details><summary>Xem đáp án</summary>

Số 5 không có trong danh sách nên phải so với cả 5 phần tử mới kết luận được.

<p class="kq">Đáp án: 5 lần, kết quả "Không tìm thấy"</p>
</details>
