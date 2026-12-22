<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 11 "Khái niệm đồ thị" (trang 49–55), Bài 12 "Biểu diễn đồ thị" (56–60), Bài 14 "Kĩ thuật duyệt đồ thị theo chiều sâu" (65–70), Bài 16 "Kĩ thuật duyệt đồ thị theo chiều rộng" (75–78). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Đồ thị gồm các **đỉnh** và các **cạnh** nối chúng; số cạnh nối với một đỉnh là bậc của đỉnh đó.
- Lưu đồ thị bằng **danh sách kề** hoặc **ma trận kề**.
- Duyệt sâu (DFS) đi tới cùng rồi mới lùi; duyệt rộng (BFS) thăm gần trước, xa sau.

## Lý thuyết

**1. Khái niệm**

- **Đồ thị** gồm tập các đỉnh và tập các cạnh, mỗi cạnh nối hai đỉnh. Mạng giao thông, mạng bạn bè đều là đồ thị.
- Hai đỉnh có cạnh nối gọi là **kề nhau**. **Bậc** của đỉnh là số cạnh nối với nó.
- Đồ thị **vô hướng**: cạnh đi được cả hai chiều. Đồ thị **có hướng**: cạnh chỉ đi một chiều.
- **Đường đi** từ đỉnh này tới đỉnh kia là dãy các đỉnh liên tiếp kề nhau.

**2. Lưu trong máy tính**

| Cách | Viết thế nào | Hợp khi |
| --- | --- | --- |
| Danh sách kề | `ke[u]` là danh sách các đỉnh kề với u | ít cạnh, đỡ tốn bộ nhớ |
| Ma trận kề | `a[u][v] = 1` nếu có cạnh từ u tới v, không thì bằng 0 | nhiều cạnh, cần xem nhanh có cạnh hay không |

Đồ thị vô hướng có ma trận kề đối xứng.

**3. Duyệt theo chiều sâu (DFS)**

- Thăm đỉnh u, đánh dấu, rồi đi ngay tới một đỉnh kề chưa thăm. Hết đường thì lùi về đỉnh trước.
- Viết bằng đệ quy, hoặc dùng một **ngăn xếp**.

**4. Duyệt theo chiều rộng (BFS)**

- Thăm đỉnh xuất phát (mức 0), rồi các đỉnh kề nó (mức 1), rồi tới mức 2...
- Dùng một **hàng đợi**: đỉnh gặp trước được xét trước.
- Mức của một đỉnh là số cạnh ít nhất để đi từ đỉnh xuất phát tới nó.

> Ví dụ trong bài có 6 đỉnh, cạnh không có trọng số. Thứ tự thăm còn phụ thuộc thứ tự ghi trong danh sách kề.

## Hướng dẫn

1. **Đỉnh, cạnh.** Bấm vào từng đỉnh, xem bậc và các đỉnh kề.
2. **Lưu đồ thị.** Đổi danh sách kề sang ma trận kề, vô hướng sang có hướng.
3. **Theo sâu**, **Theo rộng.** Bấm vào một đỉnh để xuất phát từ đó. Số nhỏ cạnh đỉnh: ở bước Theo sâu là thứ tự thăm, ở bước Theo rộng là mức.
4. Chọn bản đồ **Tách hai khối**, xem những đỉnh nào không tới được.

## Câu hỏi gợi mở

- Không đánh dấu đỉnh đã thăm thì chuyện gì xảy ra?
- Muốn tìm đường qua ít trạm xe buýt nhất thì nên duyệt sâu hay duyệt rộng?

## Tự kiểm tra

**Câu 1.** Đồ thị vô hướng có 7 cạnh. Tổng bậc của mọi đỉnh là bao nhiêu?

<details><summary>Xem đáp án</summary>

Mỗi cạnh được tính ở cả hai đầu của nó: 2 × 7.

<p class="kq">Đáp án: 14</p>
</details>

**Câu 2.** Đồ thị ở bước Theo sâu, xuất phát từ 0. Sau 0, 1, 3 thì tới đỉnh nào?

<details><summary>Xem đáp án</summary>

Các đỉnh kề của 3 là 1, 2, 5. Đỉnh 1 đã thăm nên đi tới 2.

<p class="kq">Đáp án: Đỉnh 2</p>
</details>

**Câu 3.** Duyệt rộng dùng ngăn xếp hay hàng đợi?

<details><summary>Xem đáp án</summary>

Đỉnh gặp trước phải được xét trước.

<p class="kq">Đáp án: Hàng đợi</p>
</details>
