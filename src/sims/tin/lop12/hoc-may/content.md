<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 25 "Làm quen với Học máy" (trang 134–138). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Học máy: máy tự rút ra cách làm **từ dữ liệu**, không cần người viết sẵn từng quy tắc.
- **Có giám sát**: dữ liệu có nhãn, máy học để đoán nhãn của dữ liệu mới.
- **Không giám sát**: dữ liệu không có nhãn, máy tự tìm các nhóm giống nhau.

## Lý thuyết

**1. Học máy là gì**

- **Học máy** là một lĩnh vực của trí tuệ nhân tạo: nghiên cứu các phương pháp giúp máy tính học từ dữ liệu để dự đoán hoặc quyết định, không cần lập trình từng quy tắc cụ thể.
- Quá trình cho máy học từ dữ liệu gọi là **huấn luyện**. Kết quả là một **mô hình** dùng để đoán dữ liệu mới.

**2. Hai cách học**

| | Học có giám sát | Học không giám sát |
| --- | --- | --- |
| Dữ liệu | Có **nhãn** (đáp án ghi sẵn) | Không có nhãn |
| Máy làm gì | Đoán nhãn của dữ liệu mới | Tìm nhóm, tìm điểm bất thường |
| Ví dụ | Lọc thư rác, nhận dạng ảnh, chữ viết | Chia nhóm khách hàng, gom tin cùng chủ đề |

**3. Vai trò của học máy**

Lọc thư rác, chẩn đoán bệnh, phân tích thị trường, nhận dạng tiếng nói, nhận dạng chữ viết, dịch tự động.

**4. Máy có thể sai**

Dữ liệu quá ít hoặc sai lệch thì máy đoán sai theo. Vì vậy người dùng vẫn phải kiểm tra lại.

> Ba cách làm trong bài (hỏi các con gần nhất, đếm từ, dời tâm nhóm) là ví dụ đơn giản để dễ hình dung, ngoài phạm vi sách giáo khoa. Số đo con vật, thư và khách hàng là số liệu giả định. Hệ thống thật dùng nhiều dữ liệu và phép tính phức tạp hơn nhiều.

## Hướng dẫn

1. **Có nhãn.** Bấm **Tiến** tới khi con vật lạ hiện ra, rồi kéo nó trên hình. Đổi số con được hỏi.
2. **Lọc thư.** Xem bảng đếm từ dài dần. Chọn các thư mới, thử tìm thư làm máy đoán sai.
3. **Không nhãn.** Đổi số nhóm và chỗ đặt tâm ban đầu.
4. **Đố vui.** Bấm vào nhóm đúng.

## Câu hỏi gợi mở

- Muốn máy phân biệt thêm cả chó thì cần thêm gì?
- Vì sao máy chia được nhóm khách mà không biết đặt tên cho nhóm?

## Tự kiểm tra

**Câu 1.** Có 1000 ảnh, mỗi ảnh ghi sẵn "ngựa" hoặc "không phải ngựa". Dùng cách học nào?

<details><summary>Xem đáp án</summary>

Dữ liệu đã có nhãn.

<p class="kq">Đáp án: Học có giám sát</p>
</details>

**Câu 2.** Hỏi 5 con gần nhất: 2 con mèo, 3 con thỏ. Máy đoán con gì?

<details><summary>Xem đáp án</summary>

Lấy theo số đông.

<p class="kq">Đáp án: Thỏ</p>
</details>

**Câu 3.** Cửa hàng muốn chia khách thành các nhóm mua sắm giống nhau, chưa biết trước có nhóm nào. Dùng cách học nào?

<details><summary>Xem đáp án</summary>

Dữ liệu không có nhãn.

<p class="kq">Đáp án: Học không giám sát</p>
</details>
