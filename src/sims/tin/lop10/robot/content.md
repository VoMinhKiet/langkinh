<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức: Bài 1, 3, 9, 10, 11. TODO-KIEMTRA: tên bài lấy từ trang giáo án trên mạng -->

## Ghi nhớ

- Robot làm việc theo vòng: cảm biến đọc, chương trình quyết định, động cơ thực hiện, rồi lặp lại.
- Robot hai bánh rẽ nhờ hai bánh quay nhanh chậm khác nhau: bánh trái nhanh hơn thì rẽ phải.
- Đọc cảm biến càng thưa hoặc chạy càng nhanh thì robot càng dễ phản ứng trễ.

## Lý thuyết

**1. Các bộ phận của robot giáo dục**

- **Bảng mạch điều khiển**: chạy chương trình, giống bộ não.
- **Cảm biến**: thu nhận thông tin xung quanh. Trong bài có cảm biến khoảng cách ở mũi xe và hai mắt dò vạch nhìn xuống mặt bàn.
- **Cơ cấu chấp hành**: phần làm ra chuyển động, ở đây là hai động cơ quay hai bánh xe.
- Nguồn điện và khung xe.

**2. Điều khiển chuyển động**

- Hai bánh quay bằng nhau: xe đi thẳng.
- Một bánh quay nhanh hơn: xe vòng về phía bánh quay chậm.
- Hai bánh quay ngược chiều, nhanh bằng nhau: xe xoay tại chỗ.

**3. Tránh vật cản**

Chương trình lặp mãi một việc: đo khoảng cách, nếu gần hơn **ngưỡng** thì quay, nếu không thì đi thẳng. Ngưỡng nhỏ quá thì quay không kịp. Ngưỡng lớn quá thì phía nào cũng thấy có vật, robot cứ quay mãi.

**4. Dò vạch**

- Hai mắt nằm hai bên vạch đen. Mắt trái thấy đen nghĩa là xe đang lệch sang phải, nên rẽ trái, và ngược lại.
- Giữa hai lần đọc cảm biến, robot vẫn làm việc cũ. Chạy nhanh mà đọc thưa thì xe đã đi quá vạch trước khi kịp sửa.

> Mô hình đã đơn giản hóa: bánh không trượt, đổi tốc độ ngay lập tức, cảm biến không bị nhiễu. Các con số cm là của sa bàn tưởng tượng. Tên lệnh như `tien()`, `quay_phai()` do bài tự đặt, mỗi loại robot thật có thư viện lệnh riêng.

## Hướng dẫn

1. **Hai bánh xe.** Kéo tốc độ từng bánh. Thử cặp 10 và −10, rồi 10 và 0.
2. **Tránh vật cản.** Đổi ngưỡng, nhìn dòng lệnh đang sáng bên cạnh.
3. **Dò vạch.** Tăng tốc độ cho tới khi robot lạc, rồi tăng số lần đọc cảm biến để cứu nó.
4. Mở tia **Sáng tạo** để tự vẽ đường cho robot chạy.

## Câu hỏi gợi mở

- Robot hút bụi ở nhà dùng những cảm biến nào?
- Nếu cả hai mắt cùng thấy vạch đen thì robot nên làm gì?

## Tự kiểm tra

**Câu 1.** Bánh trái quay 6 cm/s, bánh phải quay 12 cm/s. Robot rẽ về phía nào?

<details><summary>Xem đáp án</summary>

Bánh phải nhanh hơn nên đẩy xe vòng về phía bánh chậm.

<p class="kq">Đáp án: rẽ trái</p>
</details>

**Câu 2.** Robot chạy 20 cm/s và đọc cảm biến 4 lần mỗi giây. Giữa hai lần đọc nó đã đi được bao xa?

<details><summary>Xem đáp án</summary>

$20 : 4 = 5$

<p class="kq">Đáp án: 5 cm</p>
</details>
