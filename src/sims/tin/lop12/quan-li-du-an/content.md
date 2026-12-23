<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 1 "Thực hành sử dụng phần mềm quản lí dự án", Bài 1 tới Bài 5. TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Biểu đồ Gantt vẽ mỗi việc thành một thanh ngang: bắt đầu ngày nào, kéo dài bao lâu.
- Một việc chỉ bắt đầu được khi mọi việc phải làm trước nó đã xong.
- Đường găng là chuỗi việc quyết định ngày kết thúc: việc găng trễ bao nhiêu thì dự án trễ bấy nhiêu.

## Lý thuyết

**1. Dự án và công việc**

- **Dự án** có mục tiêu, có ngày bắt đầu và ngày kết thúc, gồm nhiều **công việc**.
- Mỗi công việc có thời lượng (mấy ngày), người làm, và các việc phải xong trước nó.

**2. Biểu đồ Gantt**

- Trục ngang là thời gian, mỗi hàng là một việc.
- Bắt đầu sớm nhất của một việc = lúc kết thúc muộn nhất trong các việc phải xong trước.
- Hai thanh nằm chồng ngày nhau là hai việc làm cùng lúc.

**3. Đường găng**

- Việc nào còn khoảng trống phía sau thì **trễ được** vài ngày mà không ảnh hưởng tới ngày kết thúc.
- Việc không trễ được ngày nào là **việc găng**. Muốn dự án xong sớm hơn thì phải rút ngắn việc găng, rút ngắn việc khác không có tác dụng.

**4. Phần mềm quản lí dự án**

Phần mềm như ProjectLibre tự tính lại cả lịch mỗi khi đổi thời lượng một việc, và nhắc khi một người bị giao hai việc cùng lúc.

> Mô hình đã đơn giản hóa: làm cả cuối tuần, đủ người cho mọi việc, và chỉ có một kiểu quan hệ là xong việc này mới làm việc kia. Dự án hội trại và số ngày do bài tự đặt.

## Hướng dẫn

1. **Biểu đồ Gantt.** Bấm Tiến, xem từng việc trượt vào đúng chỗ.
2. **Đường găng.** Đi ngược từ ngày cuối, xem việc nào chuyển sang đỏ.
3. **Lỡ có việc trễ.** Chọn một việc, cho trễ vài ngày, xem những việc nào bị đẩy theo.

## Câu hỏi gợi mở

- Nếu chỉ có một nhóm bạn vừa mua đồ vừa tập văn nghệ thì lịch này còn đúng không?
- Vì sao nhà thầu xây dựng hay cần tới biểu đồ Gantt?

## Tự kiểm tra

**Câu 1.** Việc A mất 3 ngày. Việc B mất 5 ngày. Việc C phải chờ cả A và B, mất 2 ngày. A và B cùng bắt đầu ngày 1. Dự án xong ở ngày mấy?

<details><summary>Xem đáp án</summary>

C chờ B xong hết ngày 5: $5 + 2 = 7$

<p class="kq">Đáp án: ngày 7</p>
</details>

**Câu 2.** Cũng ở dự án đó, việc A được trễ mấy ngày?

<details><summary>Xem đáp án</summary>

A xong ngày 3, C bắt đầu ngày 6: $5 - 3 = 2$

<p class="kq">Đáp án: 2 ngày</p>
</details>
