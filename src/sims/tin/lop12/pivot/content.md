<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phân tích dữ liệu, Bài 12. TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Bảng tổng hợp chia dữ liệu theo hàng và cột, mỗi dòng gốc rơi vào đúng một ô.
- Đổi trường ở hàng và cột là đổi câu hỏi, dữ liệu gốc không thay đổi.
- Cột chữ chỉ đếm được. Cột số thì đếm, cộng, lấy trung bình đều được.

## Lý thuyết

**1. Bốn phần của bảng tổng hợp**

- **Hàng**: trường dùng để chia theo chiều dọc.
- **Cột**: trường dùng để chia theo chiều ngang.
- **Giá trị**: trường đem ra tính.
- **Bộ lọc**: chỉ lấy một phần dữ liệu.

**2. Hàm tổng hợp**

| Hàm | Tính gì | Dùng với |
|---|---|---|
| Count | số dòng rơi vào ô | mọi cột |
| Sum | tổng các số | cột số |
| Average | tổng chia số dòng | cột số |

**3. Vì sao tổng không đổi**

Mỗi dòng gốc vào đúng một ô, không sót và không trùng. Cộng mọi ô của bảng Sum luôn bằng tổng của cột gốc, xếp kiểu nào cũng vậy. Đây cũng là cách kiểm tra nhanh xem bảng có lập đúng không.

> 12 lượt bán trong bài là số tự đặt. Bảng thật có hàng nghìn dòng nhưng cách làm y như vậy.

## Hướng dẫn

1. **Rơi vào ô.** Theo dõi từng dòng rơi xuống. Mở bảng số liệu để thấy dòng đang xét.
2. **Đổi hàng, đổi cột.** Chọn cặp trường khác, kiểm tra tổng có đổi không.
3. **Chọn hàm.** Cùng một ô, thử ba hàm.

Kéo ngang trên hình để xoay bảng khối.

## Câu hỏi gợi mở

- Trung bình của cả hàng có bằng trung bình cộng các ô trong hàng đó không?
- Muốn so sánh hai buổi thì đặt buổi vào hàng hay vào cột dễ đọc hơn?

## Tự kiểm tra

**Câu 1.** Một ô gom ba lượt bán 4, 6, 5. Tính Count, Sum và Average.

<details><summary>Xem đáp án</summary>

Count = 3, Sum = 4 + 6 + 5 = 15, Average = 15 : 3 = 5

<p class="kq">Đáp án: 3, 15 và 5</p>
</details>

**Câu 2.** Trường "Tên khách hàng" đặt vào phần Giá trị thì dùng được hàm nào?

<details><summary>Xem đáp án</summary>

Đây là cột chữ, không cộng hay lấy trung bình được.

<p class="kq">Đáp án: chỉ Count</p>
</details>
