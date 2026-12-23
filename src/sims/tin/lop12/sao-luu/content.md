<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phần mềm bảo trì máy tính, Bài 8 và Bài 9. TODO-KIEMTRA: số trang, phần bản gia tăng -->

## Ghi nhớ

- Khi máy hỏng, những gì làm sau lần sao lưu cuối cùng sẽ mất. Sao lưu càng dày thì mất càng ít.
- Bản đầy đủ khôi phục nhanh nhưng tốn chỗ. Bản gia tăng gọn hơn nhưng phải ghép đủ chuỗi.
- Giữ bản sao ở ít nhất hai nơi, trong đó một nơi cách xa máy, và thỉnh thoảng mở thử.

## Lý thuyết

**1. Sao lưu và khôi phục**

**Sao lưu** là chép dữ liệu sang nơi khác. **Khôi phục** là chép ngược lại khi dữ liệu gốc bị mất hoặc hỏng. Trong các việc bảo trì máy, đây là việc không thể bỏ qua: máy hỏng mua lại được, dữ liệu thì không.

**2. Bao lâu sao lưu một lần**

Tự hỏi: nếu mất, ta làm lại được mấy ngày? Câu trả lời chính là chu kì sao lưu. Nhiều hệ điều hành có công cụ tự chép định kì, đặt một lần rồi để máy làm.

**3. Hai kiểu sao lưu**

| | Đầy đủ | Gia tăng |
|---|---|---|
| Mỗi lần chép | tất cả | phần thay đổi từ lần trước |
| Tốn chỗ | nhiều | ít |
| Khi khôi phục | dùng một bản | ghép bản đầu với mọi bản sau |

**4. Chỗ cất**

- Cùng ổ cứng: chỉ giúp khi lỡ xóa nhầm.
- Ổ rời luôn cắm: chống hỏng ổ, không chống được mã độc.
- Ổ rời cất riêng: chống thêm mã độc.
- Đám mây hoặc nhà khác: chống cả cháy, trộm, ngập nước.

> Dung lượng 40 GB và 5 GB là số tự đặt. Bảng ở bước 3 nói về trường hợp thường gặp. Dịch vụ đám mây chỉ cứu được khỏi mã độc khi có giữ phiên bản cũ.

## Hướng dẫn

1. **Mất mấy ngày.** Bấm vào một ngày trên tờ lịch để chọn ngày máy hỏng, rồi đổi chu kì.
2. **Đầy đủ hay gia tăng.** So tổng dung lượng và số bản cần dùng.
3. **Cất ở đâu.** Lần lượt thử ba sự cố.

## Câu hỏi gợi mở

- Đồng bộ thư mục lên mạng có phải là sao lưu không, khi xóa một tệp thì bản kia cũng xóa?
- Dữ liệu nào trong máy của bạn không thể làm lại được?

## Tự kiểm tra

**Câu 1.** Sao lưu cuối ngày 3, 6, 9. Máy hỏng giữa ngày 8. Mất việc của những ngày nào?

<details><summary>Xem đáp án</summary>

Bản gần nhất là cuối ngày 6.

<p class="kq">Đáp án: ngày 7 và ngày 8</p>
</details>

**Câu 2.** Ngày đầu có 40 GB, mỗi ngày thêm 5 GB, sao lưu gia tăng 5 ngày. Tổng các bản sao chiếm bao nhiêu?

<details><summary>Xem đáp án</summary>

$40 + 4 \cdot 5 = 60$ GB

<p class="kq">Đáp án: 60 GB</p>
</details>
