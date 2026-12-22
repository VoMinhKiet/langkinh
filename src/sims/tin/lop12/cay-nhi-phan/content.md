<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 6 "Cây nhị phân" (trang 23–29), Bài 7 "Cây tìm kiếm nhị phân" (30–36), Bài 9 "Các thuật toán duyệt trên cây tìm kiếm nhị phân". TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Cây nhị phân: mỗi nút có nhiều nhất **hai con**; gốc không có cha, lá không có con.
- Cất cây hoàn chỉnh trong mảng: con của nút i ở chỉ số 2i + 1 và 2i + 2.
- Cây tìm kiếm nhị phân: khóa bên trái nhỏ hơn nút, khóa bên phải lớn hơn nút.

## Lý thuyết

**1. Cây nhị phân**

- **Gốc** là nút trên cùng, không có cha. **Lá** là nút không có con. Còn lại là nút nhánh.
- **Chiều cao** của cây là số cạnh từ gốc tới lá sâu nhất.
- Cây **hoàn hảo**: mọi nút nhánh có đủ hai con, các lá cùng mức. Cây **hoàn chỉnh**: các mức đều đầy, riêng mức cuối được phép thiếu ở phía bên phải.

**2. Cất cây trong mảng**

Viết các nút theo từng mức, từ trái sang phải, bắt đầu từ chỉ số 0. Với nút i:

- Con trái ở 2i + 1, con phải ở 2i + 2.
- Cha ở `(i - 1) // 2`.

**3. Ba cách duyệt**

| Cách | Thứ tự |
| --- | --- |
| Duyệt trước | nút, cây con trái, cây con phải |
| Duyệt giữa | cây con trái, nút, cây con phải |
| Duyệt sau | cây con trái, cây con phải, nút |

**4. Cây tìm kiếm nhị phân**

- Khóa của mỗi nút lớn hơn mọi khóa ở cây con trái và nhỏ hơn mọi khóa ở cây con phải. Không có hai khóa trùng nhau.
- **Tìm**: so với nút đang đứng, nhỏ hơn thì rẽ trái, lớn hơn thì rẽ phải, gặp chỗ trống thì kết luận không có.
- **Chèn**: đi như khi tìm, gặp chỗ trống thì đặt nút mới vào đó.
- Duyệt giữa cây tìm kiếm cho dãy khóa **tăng dần**.
- Cây càng thấp thì tìm càng nhanh. Chèn một dãy đã tăng dần thì cây lệch hẳn về một phía, tìm chậm như tìm tuần tự.

> Sách viết mỗi nút bằng một lớp `Node`. Ở đây nút là danh sách `[khóa, cây trái, cây phải]` cho ngắn. Bước Chèn bỏ qua các dòng trả về lặp lại.

## Hướng dẫn

1. **Cha con.** Bấm vào một nút bất kì, xem cách tính chỉ số của cha và con.
2. **Duyệt.** Đổi cách duyệt, để ý dòng `print` đổi chỗ. Số nhỏ cạnh nút là thứ tự được thăm.
3. **Chèn.** So cây của dãy 11, 4, 20, 7, 15 với cây của dãy 1, 2, 3, 4, 5.
4. **Tìm.** Gõ một số hoặc bấm vào một nút của cây.

## Câu hỏi gợi mở

- Vì sao duyệt giữa cây tìm kiếm lại ra dãy tăng dần?
- Cùng các khóa 1, 2, 3 có thể tạo được bao nhiêu cây tìm kiếm khác nhau?

## Tự kiểm tra

**Câu 1.** Cây hoàn chỉnh cất trong mảng 10 phần tử. Nút 4 có những con nào?

<details><summary>Xem đáp án</summary>

Con trái ở 2 × 4 + 1 = 9, còn chỉ số 10 vượt quá mảng.

<p class="kq">Đáp án: Chỉ có con trái, ở chỉ số 9</p>
</details>

**Câu 2.** Chèn lần lượt 10, 1, 2, 11 vào cây rỗng. Khóa 2 nằm ở đâu?

<details><summary>Xem đáp án</summary>

2 nhỏ hơn 10 nên rẽ trái, lớn hơn 1 nên rẽ phải.

<p class="kq">Đáp án: Là con phải của nút 1</p>
</details>

**Câu 3.** Tìm khóa 18 trong cây của bước Tìm phải so với những khóa nào?

<details><summary>Xem đáp án</summary>

18 > 11, 18 < 20, 18 > 15, 18 > 16, rồi gặp chỗ trống.

<p class="kq">Đáp án: 11, 20, 15, 16</p>
</details>
