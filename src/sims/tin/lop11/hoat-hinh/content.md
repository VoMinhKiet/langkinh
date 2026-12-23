<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, chuyên đề làm phim hoạt hình, Bài 6 tới Bài 10. TODO-KIEMTRA: số trang, cách gọi khung khóa -->

## Ghi nhớ

- Phim có ba phần: mở đầu, phần giữa có rắc rối, kết thúc giải quyết rắc rối. Lập bảng phân cảnh trước khi vẽ.
- Người vẽ đặt các khung khóa, máy tính ra những khung chen ở giữa.
- Khung chiếu lâu như nhau, nên khung càng cách xa thì vật chạy càng nhanh.

## Lý thuyết

**1. Bảng phân cảnh**

Mỗi ô của bảng là một cảnh: vẽ phác, ghi ai làm gì, lời thoại, nhạc. Sửa một ô trong bảng chỉ mất vài phút, sửa một cảnh đã làm xong thì mất rất lâu.

**2. Khung khóa và khung chen giữa**

- **Khung khóa**: khung do người vẽ đặt, thường ở chỗ bắt đầu, kết thúc hoặc đổi hướng.
- **Khung chen giữa**: khung nằm giữa hai khung khóa, phần mềm tự tính vị trí.

Khi ta kéo nhân vật trong phần mềm làm phim, phần mềm ghi lại vị trí theo thời gian rồi chiếu lại, cũng là một dãy khung như vậy.

**3. Nhịp chuyển động**

| Nhịp | Các khung | Hợp với |
|---|---|---|
| Đều | cách bằng nhau | băng chuyền, mây trôi |
| Nhanh dần | dày rồi thưa | vật rơi, xe khởi hành |
| Chậm dần | thưa rồi dày | xe phanh, bóng lăn hết đà |

> Đường nảy trong hình là đường cong vẽ cho giống, không tính theo khối lượng hay lực cản. Nhịp nhanh dần dùng công thức bình phương cho dễ thấy.

## Hướng dẫn

1. **Phân cảnh.** So sánh khi đủ ba phần và khi bỏ phần giữa.
2. **Khóa và chen.** Tăng số khung chen giữa, xem chuyển động mịn hơn.
3. **Nhanh, chậm dần.** Đổi nhịp rồi nhìn khoảng cách giữa các khung.
4. **Tự làm cú nảy.** Kéo hình thoi ở đỉnh lên xuống.

## Câu hỏi gợi mở

- Quả bóng bay lên rồi rơi xuống. Nửa đầu và nửa sau nên dùng nhịp nào?
- Chỉ đặt hai khung khóa ở hai đầu thì có làm được cảnh bóng dội vào tường rồi quay lại không?

## Tự kiểm tra

**Câu 1.** Hai khung khóa cách nhau 12 ô, chen giữa 3 khung, nhịp đều. Khung thứ hai đi được mấy ô?

<details><summary>Xem đáp án</summary>

Có 5 khung nên có 4 khoảng, mỗi khoảng $12 : 4 = 3$ ô

<p class="kq">Đáp án: 3 ô</p>
</details>

**Câu 2.** Cũng như trên nhưng nhịp nhanh dần, $x = 12 \cdot t^2$. Khung thứ hai đi được mấy ô?

<details><summary>Xem đáp án</summary>

$t = \frac{1}{4}$ nên $x = 12 \cdot \frac{1}{16} = 0,75$ ô

<p class="kq">Đáp án: 0,75 ô</p>
</details>
