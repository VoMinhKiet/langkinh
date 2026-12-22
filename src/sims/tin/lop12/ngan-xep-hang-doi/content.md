<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 1 "Mô hình dữ liệu ngăn xếp và hàng đợi" (trang 5–8), Bài 2 "Kiểu dữ liệu ngăn xếp" (9–12), Bài 4 "Kiểu dữ liệu hàng đợi" (16–19). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Ngăn xếp chỉ đưa vào và lấy ra ở **đỉnh**: vào sau thì ra trước (LIFO).
- Hàng đợi đưa vào ở **cuối**, lấy ra ở **đầu**: vào trước thì ra trước (FIFO).
- Trong Python, cả hai đều dùng danh sách: `S.pop()` lấy ở cuối, `Q.pop(0)` lấy ở đầu.

## Lý thuyết

**1. Ngăn xếp (stack)**

- Như chồng đĩa: chỉ đặt thêm và lấy ra ở trên cùng. Chỗ đó gọi là **đỉnh**.
- Quy tắc **vào sau, ra trước**: Last In First Out, viết tắt LIFO.

| Phép toán | Viết bằng danh sách |
| --- | --- |
| Tạo ngăn xếp rỗng | `S = []` |
| push: đưa x vào đỉnh | `S.append(x)` |
| pop: lấy phần tử ở đỉnh ra | `S.pop()` |
| top: xem phần tử ở đỉnh | `S[len(S) - 1]` |
| Có rỗng không | `len(S) == 0` |

**2. Hàng đợi (queue)**

- Như hàng người chờ mua: người mới đứng vào **cuối**, người ở **đầu** được phục vụ trước.
- Quy tắc **vào trước, ra trước**: First In First Out, viết tắt FIFO.

| Phép toán | Viết bằng danh sách |
| --- | --- |
| Tạo hàng đợi rỗng | `Q = []` |
| enqueue: đưa x vào cuối | `Q.append(x)` |
| dequeue: lấy phần tử ở đầu ra | `Q.pop(0)` |
| front: xem phần tử ở đầu | `Q[0]` |

**3. Nhanh hay chậm**

- `S.append(x)`, `S.pop()` nhanh, không phụ thuộc số phần tử: O(1).
- `Q.pop(0)` chậm hơn: lấy phần tử đầu ra thì mọi phần tử sau phải dồn lên một chỗ, nên là O(n).

**4. Một ứng dụng: kiểm tra cặp ngoặc**

- Gặp `(` thì cất vào ngăn xếp. Gặp `)` thì lấy một dấu `(` ra để ghép cặp.
- Biểu thức đúng khi không lần nào thiếu dấu mở và cuối cùng ngăn xếp rỗng.

> Sách viết các phép toán thành hàm `push(S, x)`, `pop(S)`... Bài này viết thẳng lệnh của danh sách cho ngắn, tên phép toán ghi ở chú thích.

## Hướng dẫn

1. Bấm **Tiến** để chạy từng dòng.
2. **Ngăn xếp**, **Hàng đợi**: cùng đưa 5, 8, 2 vào, xem số nào ra trước. Thử lấy ra nhiều lần hơn số lần đưa vào.
3. **Đảo dãy.** Đổi ngăn xếp thành hàng đợi, chỉ một dòng lệnh thay đổi.
4. **Cặp ngoặc.** Đoán đúng hay sai trước khi chạy.

## Câu hỏi gợi mở

- Nút Quay lại của trình duyệt dùng ngăn xếp hay hàng đợi?
- Vì sao lời gọi hàm lồng nhau được cất bằng ngăn xếp?

## Tự kiểm tra

**Câu 1.** Ngăn xếp S rỗng. Đưa lần lượt 1, 2, 3 vào, lấy ra một lần, rồi đưa 4 vào. Đọc S từ đáy lên đỉnh.

<details><summary>Xem đáp án</summary>

Lấy ra được 3. Còn 1, 2, thêm 4 lên đỉnh.

<p class="kq">Đáp án: 1, 2, 4</p>
</details>

**Câu 2.** Hàng đợi Q rỗng. Đưa lần lượt 1, 2, 3 vào, lấy ra một lần, rồi đưa 4 vào. Đọc Q từ đầu tới cuối.

<details><summary>Xem đáp án</summary>

Lấy ra được 1. Còn 2, 3, thêm 4 vào cuối.

<p class="kq">Đáp án: 2, 3, 4</p>
</details>

**Câu 3.** Muốn lấy phần tử ở đáy ngăn xếp có n phần tử thì phải lấy ra mấy lần?

<details><summary>Xem đáp án</summary>

Phải lấy hết các phần tử nằm trên nó, rồi mới tới nó.

<p class="kq">Đáp án: n lần</p>
</details>
