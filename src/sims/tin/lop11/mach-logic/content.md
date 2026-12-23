<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11, Kết nối tri thức, Bài 4 "Bên trong máy tính" (trang 21–26), Bài 5 "Kết nối máy tính với các thiết bị số" (27–31). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- CPU gồm bộ điều khiển và bộ số học, lôgic; RAM mất dữ liệu khi tắt điện.
- Bên trong CPU, mọi việc quy về các phép lôgic trên bit 0 và 1.
- Cộng hai số 1 bit: chữ số tổng là A XOR B, số nhớ là A AND B.

## Lý thuyết

**1. Bên trong thân máy**

- **CPU**: gồm bộ điều khiển (CU) và bộ số học, lôgic (ALU), cùng các thanh ghi và bộ nhớ đệm (cache). Tốc độ tính bằng xung nhịp (GHz) và số nhân.
- **RAM**: đọc, ghi được, tắt điện thì mất. **ROM**: chỉ đọc, tắt điện vẫn còn.
- **Bộ nhớ ngoài**: HDD, SSD, thẻ nhớ. Dung lượng lớn, giữ dữ liệu lâu dài.
- Tất cả gắn trên **bảng mạch chính**.

**2. Mạch lôgic**

Bên trong CPU, mọi việc quy về các phép lôgic trên bit 0 và 1:

| A | B | A AND B | A OR B | A XOR B |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

NOT đảo ngược: NOT 0 = 1, NOT 1 = 0.

**Cộng hai số 1 bit**: chữ số tổng là A XOR B, số nhớ là A AND B. Ghép nhiều mạch như thế thì cộng được số nhiều bit.

**3. Kết nối với thiết bị số**

- Cổng hay gặp: USB, HDMI, VGA, mạng LAN; không dây có Wi-Fi và Bluetooth.
- Có thiết bị cắm là chạy, có thiết bị cần cài trình điều khiển hoặc ghép đôi.
- Thông số **màn hình**: kích thước, độ phân giải, khả năng thể hiện màu, tần số quét, thời gian phản hồi. **Máy in**: độ phân giải (dpi), khổ giấy, tốc độ in, cách kết nối.

## Hướng dẫn

1. **Bộ phận.** Bấm vào nhóm đúng.
2. **Cổng.** Chọn cổng rồi bấm công tắc A, B ngay trên hình.
3. **Cộng 1 bit.** Thử đủ bốn trường hợp.
4. **Cộng 4 bit.** Gõ hai số từ 0 tới 15, bấm **Tiến** để cộng từng cột.
5. **Cắm dây.** Chọn cách nối cho từng thiết bị.

## Câu hỏi gợi mở

- Chỉ dùng AND, OR, NOT có ghép được XOR không?
- Vì sao máy 4 bit cộng 15 + 15 lại cần thêm một bit nữa?

## Tự kiểm tra

**Câu 1.** Tính 1 XOR 1 và 1 OR 1.

<details><summary>Xem đáp án</summary>

XOR: hai bên giống nhau nên bằng 0. OR: có ít nhất một số 1 nên bằng 1.

<p class="kq">Đáp án: 0 và 1</p>
</details>

**Câu 2.** Tính 1011 + 110 ở hệ nhị phân.

<details><summary>Xem đáp án</summary>

1011 là 11, 110 là 6. 11 + 6 = 17, viết là 10001.

<p class="kq">Đáp án: 10001</p>
</details>
