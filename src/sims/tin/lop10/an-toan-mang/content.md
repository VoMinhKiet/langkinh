<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 9 "An toàn trong không gian mạng" (trang 46–51), Bài 10 "Thực hành khai thác tài nguyên trên Internet" (52–55), Bài 11 "Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền" (56–62). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Virus gắn vào phần mềm khác, worm tự lây, trojan là nội gián không tự lây.
- Bộ m kí tự, mật khẩu dài n thì có $m^n$ khả năng, nên càng dài càng khó đoán.
- Sao chép, phát tán khi chưa được phép là vi phạm bản quyền; trích dẫn phải ghi nguồn.

## Lý thuyết

**1. Một số nguy cơ trên mạng**

Tin giả, lừa đảo, lộ thông tin cá nhân, bắt nạt trên mạng, nghiện mạng. Khi bị bắt nạt: không trả lời, giữ lại bằng chứng, chia sẻ với bố mẹ, thầy cô, báo công an nếu nghiêm trọng.

**2. Phần mềm độc hại**

| Loại | Đặc điểm |
|---|---|
| **Virus** | Đoạn mã độc gắn vào phần mềm khác, phát tác khi tệp nhiễm được chạy |
| **Worm** (sâu) | Phần mềm hoàn chỉnh, tự lây qua lỗ hổng bảo mật hoặc lừa người dùng cài đặt |
| **Trojan** | Phần mềm nội gián, không tự lây: spyware lấy tin, keylogger ghi bàn phím, backdoor mở cửa sau, rootkit chiếm quyền cao nhất |

Phòng chống: thận trọng khi chép tệp, không mở liên kết lạ, giữ kín mật khẩu, cập nhật hệ điều hành, dùng phần mềm chống virus.

**3. Mật khẩu**

Bộ kí tự có m kí tự, mật khẩu dài n thì số khả năng là $m^n$. Mỗi kí tự thêm vào làm số khả năng tăng m lần.

**4. Tôn trọng bản quyền**

Tác phẩm, phần mềm đều có tác giả. Sao chép, phát tán, bẻ khóa khi chưa được phép là vi phạm pháp luật. Khi trích dẫn phải ghi rõ nguồn.

> **Đơn giản hóa:** 12 máy nối thành lưới. Mỗi ngày virus theo tệp sang thêm một máy, sâu bò sang mọi máy kề bên. Kẻ xấu thử 10 tỉ mật khẩu mỗi giây. Đây là các con số giả định. Mật khẩu là từ quen thuộc còn bị đoán ra nhanh hơn nhiều.

## Hướng dẫn

1. **Lây lan.** Chọn loại, bấm **Tiến** qua từng ngày. Tăng số máy đã cập nhật rồi chạy lại.
2. **Mật khẩu.** Đổi độ dài và loại kí tự, đọc thời gian dò.
3. **Bản quyền.** Đọc thẻ rồi bấm vào nhóm đúng.

## Câu hỏi gợi mở

- Vì sao chỉ cần một máy không cập nhật là cả phòng máy gặp nguy hiểm?
- Mật khẩu "matkhau123" có an toàn không, dù dài 10 kí tự?

## Tự kiểm tra

**Câu 1.** Loại nào tự lây qua lỗ hổng mà không cần ai mở tệp?

<details><summary>Xem đáp án</summary>

Virus cần tệp được mở, trojan cần người dùng cài.

<p class="kq">Đáp án: Worm (sâu máy tính)</p>
</details>

**Câu 2.** Mật khẩu gồm 4 chữ số có bao nhiêu khả năng?

<details><summary>Xem đáp án</summary>

$10^4 = 10000$

<p class="kq">Đáp án: 10 000</p>
</details>
