<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 29 "Nhận biết lỗi chương trình" (trang 147–150), Bài 30 "Kiểm thử và gỡ lỗi chương trình" (151–155), Bài 31, 32 thực hành (156–164). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Lỗi cú pháp: Python báo ngay, chưa chạy dòng nào. Lỗi ngoại lệ: đang chạy thì dừng.
- Lỗi ngữ nghĩa: chạy trọn vẹn nhưng kết quả sai, người viết phải tự tìm.
- Thử với nhiều bộ dữ liệu và in giá trị trung gian để biết sai từ đâu.

## Lý thuyết

**1. Ba nhóm lỗi**

- **Lỗi cú pháp**: viết sai luật của ngôn ngữ (thiếu ngoặc, thiếu dấu `:`). Python báo lỗi ngay, chưa chạy dòng nào.
- **Lỗi ngoại lệ**: đang chạy thì gặp chuyện không làm được. Các dòng trước đó đã chạy rồi.
- **Lỗi ngữ nghĩa** (lỗi lôgic): chương trình chạy trọn vẹn nhưng kết quả **sai**. Máy không báo gì, người viết phải tự phát hiện.

**2. Vài mã lỗi hay gặp**

| Mã lỗi | Nghĩa là |
|---|---|
| `SyntaxError` | sai cú pháp |
| `NameError` | dùng tên chưa có |
| `TypeError` | sai kiểu dữ liệu, ví dụ số cộng với xâu |
| `ValueError` | giá trị không đổi được, ví dụ `int('mười')` |
| `IndexError` | chỉ số vượt ra ngoài danh sách |
| `ZeroDivisionError` | chia cho 0 |

**3. Kiểm thử và gỡ lỗi**

- Chuẩn bị **nhiều bộ dữ liệu** đã biết trước đáp án: thông thường, đặc biệt, ở biên (0, số âm, một phần tử).
- **In các giá trị trung gian** để biết sai từ đâu.
- Đọc thông báo lỗi: tên lỗi và số dòng.
- Kiểm thử giúp tìm ra lỗi, chứ không chứng minh được chương trình hoàn toàn đúng.

## Hướng dẫn

1. **Đọc lỗi.** Chọn từng chương trình, đoán dòng lỗi trước rồi bấm **Tiến**.
2. **Sai âm thầm.** So đáp án với thứ máy in ra, rồi đổi cách viết.
3. **In để soi.** Gõ hai số, đọc các dòng in ra.
4. **Kiểm thử.** Thử đủ ba bộ dữ liệu với cả hai cách viết.

## Câu hỏi gợi mở

- Vì sao lỗi ngữ nghĩa khó tìm nhất?
- Với bài tìm số lớn nhất, bạn nghĩ thêm bộ dữ liệu nào nữa?

## Tự kiểm tra

**Câu 1.** `print('3' + 5)` gây ra lỗi gì?

<details><summary>Xem đáp án</summary>

Không cộng được xâu với số.

<p class="kq">Đáp án: TypeError</p>
</details>

**Câu 2.** Chương trình in ra diện tích là số âm, máy không báo lỗi. Đó là nhóm lỗi nào?

<details><summary>Xem đáp án</summary>

Chạy trọn vẹn mà kết quả vô lí.

<p class="kq">Đáp án: Lỗi ngữ nghĩa (lôgic)</p>
</details>
