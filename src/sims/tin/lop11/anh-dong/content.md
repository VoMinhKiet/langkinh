<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Tin học ứng dụng), Kết nối tri thức, Bài 25 "Phần mềm chỉnh sửa ảnh" (trang 116–121), Bài 26 "Công cụ tinh chỉnh màu sắc và công cụ chọn" (122–127), Bài 27 "Công cụ vẽ và một số ứng dụng" (128–132), Bài 28 "Tạo ảnh động" (133–136), Bài 29–31 làm phim (137–154). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Kích thước in (inch) = số điểm ảnh : dpi. Ảnh in đẹp cần khoảng 300 dpi.
- Có vùng chọn thì mọi lệnh chỉ tác động bên trong vùng đó.
- Ảnh động gồm nhiều lớp lần lượt hiện ra, mỗi lớp là một khung hình.

## Lý thuyết

**1. Ảnh số và khổ in**

- Ảnh số là lưới các điểm ảnh (pixel). **Độ phân giải** khi in tính bằng dpi: số điểm trên mỗi inch.
- Kích thước in (inch) = số điểm ảnh : dpi. Ví dụ ảnh ngang 3000 điểm in ở 300 dpi thì rộng 10 inch, tức 25,4 cm.
- Ảnh in đẹp thường cần khoảng 300 dpi.

**2. Chỉnh màu và vùng chọn**

- Các công cụ chỉnh màu: độ sáng và tương phản, cân bằng màu, sắc màu.
- Có **vùng chọn** thì mọi lệnh chỉ tác động bên trong vùng. Công cụ chọn: chữ nhật, elip, tự do, theo màu.

**3. Công cụ vẽ và lớp ảnh**

- **Nhân bản (Clone)**: chép nguyên một chỗ sang chỗ khác. **Healing**: chép rồi tự hòa màu với xung quanh.
- **Lớp ảnh**: lớp trên che lớp dưới, sửa lớp này không ảnh hưởng lớp kia.

**4. Ảnh động**

- Mỗi lớp là một **khung hình**, lần lượt hiện ra trong khoảng thời gian tính bằng mili giây (ms), hết thì lặp lại. Tệp thường có đuôi `.gif`.

**5. Làm phim**

Chuẩn bị tư liệu (ảnh, video, âm thanh), xếp lên dòng thời gian, thêm hiệu ứng chuyển cảnh, phụ đề, lồng tiếng, rồi xuất phim. Xem thêm bài Dựng video của lớp 9.

> Hình trong bài được vẽ đơn giản để thấy tác dụng của từng công cụ, không phải giao diện thật của GIMP.

## Hướng dẫn

1. **Khổ in.** Gõ số điểm ảnh và dpi, so với tờ A4 viền tím.
2. **Vùng chọn.** Thử ba kiểu chọn rồi đổi màu.
3. **Nhân bản.** Chọn nơi lấy mẫu để xóa con chim.
4. **Ảnh động.** Đổi số khung và thời gian mỗi khung.

## Câu hỏi gợi mở

- Vì sao ảnh gửi qua mạng xã hội in ra hay bị mờ?
- Muốn chọn một bông hoa có viền răng cưa thì dùng công cụ nào?

## Tự kiểm tra

**Câu 1.** Ảnh 2400 × 1600 điểm in ở 200 dpi thì rộng bao nhiêu inch?

<details><summary>Xem đáp án</summary>

$2400 : 200 = 12$

<p class="kq">Đáp án: 12 inch</p>
</details>

**Câu 2.** Ảnh động có 8 khung, mỗi khung 250 ms. Một vòng dài bao lâu?

<details><summary>Xem đáp án</summary>

8 × 250 = 2000 ms.

<p class="kq">Đáp án: 2 giây</p>
</details>
