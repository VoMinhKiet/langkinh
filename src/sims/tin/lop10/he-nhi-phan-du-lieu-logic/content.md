<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 4 và Bài 5 (trang 20–27). TODO-KIEMTRA: số trang, phép XOR -->

## Ghi nhớ

- Hệ nhị phân chỉ có 0 và 1, mỗi vị trí ứng với một lũy thừa của 2.
- Đổi từ thập phân sang nhị phân: chia liên tiếp cho 2, viết số dư từ cuối lên đầu.
- AND đúng khi cả hai cùng đúng; OR đúng khi có ít nhất một; XOR đúng khi khác nhau.

## Lý thuyết

**Hệ nhị phân** chỉ dùng hai chữ số 0 và 1. Mỗi chữ số nhị phân là một **bit**, 8 bit là một **byte**. Mỗi vị trí ứng với một lũy thừa của 2, tính từ phải sang trái: 1, 2, 4, 8, 16...

$$19 = 1 * 2^4 + 0 * 2^3 + 0 * 2^2 + 1 * 2^1 + 1 * 2^0$$

Vậy 19 trong hệ nhị phân là 10011.

**Đổi từ thập phân sang nhị phân:** chia liên tiếp cho 2, ghi lại các số dư rồi viết theo thứ tự ngược lại.

**Cộng nhị phân** làm từ phải sang trái như cộng thập phân:

| Phép cộng | Viết | Nhớ |
|---|---|---|
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 1 | 0 | 1 |
| 1 + 1 + 1 | 1 | 1 |

**Dữ liệu lôgic** chỉ có hai giá trị: Đúng (1) và Sai (0). Các phép toán thường dùng:

| p | q | p AND q | p OR q | p XOR q | NOT p |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

> **Đơn giản hóa:** mô phỏng chỉ xét số nguyên không âm từ 0 đến 255 (1 byte), không xét số âm. Khi chọn phép lôgic, phép toán được áp dụng riêng cho từng cặp bit ở cùng cột. Máy tính thật cộng các cột gần như cùng lúc; ở đây mỗi cột làm chậm lại để bạn kịp nhìn.

## Hướng dẫn

1. **Dãy đèn.** Bấm vào từng bóng đèn để bật, tắt. Đèn thức là 1, đèn ngủ là 0. Cộng các số dưới đèn đang thức sẽ được số thập phân.
2. **Đổi sang nhị phân.** Bấm **Tiến** để chia kẹo từng lần. Thừa một viên thì viết 1, chia hết thì viết 0.
3. **Cộng nhị phân.** Máy cộng từng cột từ phải sang trái. Số nhớ màu đỏ bay lên cột kế bên. Thử A = 255, B = 1 để thấy bit thứ 9.
4. **Phép lôgic.** Chọn AND, OR, XOR hoặc NOT. Hàng đang dùng trong bảng bên phải được tô vàng.

## Câu hỏi gợi mở

- Khi số A tăng thêm 1, đèn ngoài cùng bên phải luôn đổi trạng thái. Đèn thứ hai đổi sau mấy lần tăng?
- Với cùng A và B, kết quả của phép nào không bao giờ lớn hơn A, cũng không bao giờ lớn hơn B?
- A XOR A bằng bao nhiêu? Thử đặt B bằng A.

## Tự kiểm tra

**Câu 1.** Viết số 25 trong hệ nhị phân.

<details>
<summary>Xem đáp án</summary>

1. Chia liên tiếp cho 2: 25 = 2 · 12 dư 1; 12 = 2 · 6 dư 0; 6 = 2 · 3 dư 0; 3 = 2 · 1 dư 1; 1 = 2 · 0 dư 1.
2. Viết các số dư theo thứ tự ngược lại: 11001.
3. Kiểm tra: 16 + 8 + 1 = 25.

<p class="kq">Đáp số: 11001</p>

</details>

**Câu 2.** Tính 11001 + 10110 trong hệ nhị phân, rồi kiểm tra bằng hệ thập phân.

<details>
<summary>Xem đáp án</summary>

1. Cộng từ phải sang trái: 1 + 0 = 1; 0 + 1 = 1; 0 + 1 = 1; 1 + 0 = 1; 1 + 1 = 10, viết 0 nhớ 1; cột cuối viết 1.
2. Kết quả: 101111.
3. Kiểm tra: 25 + 22 = 47 và 32 + 8 + 4 + 2 + 1 = 47.

<p class="kq">Đáp số: 101111</p>

</details>

**Câu 3.** Hai công tắc mắc nối tiếp với một bóng đèn. Coi công tắc đóng là 1, đèn sáng là 1. Đèn sáng ứng với phép toán lôgic nào của hai công tắc? Nếu mắc song song thì sao?

<details>
<summary>Xem đáp án</summary>

- Nối tiếp: đèn chỉ sáng khi cả hai công tắc cùng đóng, đó là phép **AND**.
- Song song: đèn sáng khi có ít nhất một công tắc đóng, đó là phép **OR**.

</details>
