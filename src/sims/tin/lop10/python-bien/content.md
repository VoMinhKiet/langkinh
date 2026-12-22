<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 16 (trang 86–90), Bài 17 (91–96), Bài 18 (97–100). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Lệnh print() đưa dữ liệu ra màn hình; chữ trong dấu nháy được in nguyên văn.
- Lệnh gán tính vế phải trước rồi cất kết quả vào biến ở vế trái.
- Lệnh input() luôn trả về xâu, muốn tính toán phải đổi bằng int() hoặc float().

## Lý thuyết

**Python** là một ngôn ngữ lập trình bậc cao: câu lệnh viết gần với tiếng Anh thường ngày nên dễ đọc, dễ hiểu. Máy chạy chương trình **từng dòng, từ trên xuống dưới**.

**Lệnh print()** đưa dữ liệu ra màn hình. Trong ngoặc có thể có nhiều thứ, cách nhau bằng dấu phẩy.

- `print('2 + 3')` in đúng những chữ nằm giữa hai dấu nháy: `2 + 3`.
- `print(2 + 3)` tính trước rồi mới in: `5`.

**Biến** là tên của một vùng nhớ dùng để lưu giá trị. Bạn có thể hình dung biến là chiếc hộp có dán tên. Biến xuất hiện khi có **lệnh gán**:

`<biến> = <biểu thức>`

Máy tính **vế phải trước**, rồi cất kết quả vào biến ở vế trái. Vì vậy `a = a + 1` hoàn toàn hợp lệ: lấy giá trị cũ của `a`, cộng 1, cất lại vào `a`. Giá trị cũ mất đi.

Gán nhiều biến cùng lúc: `a, b = b, a` đổi giá trị của hai biến cho nhau.

**Quy tắc đặt tên biến:** chỉ gồm chữ cái tiếng Anh, chữ số và dấu gạch dưới `_`; không bắt đầu bằng chữ số; phân biệt chữ hoa với chữ thường; không trùng từ khóa như `if`, `for`, `while`.

**Các kiểu dữ liệu cơ bản**

| Kiểu | Tên trong Python | Ví dụ |
|---|---|---|
| Số nguyên | `int` | `15` |
| Số thực | `float` | `1.62` |
| Xâu kí tự | `str` | `'Lan'` |
| Lôgic | `bool` | `True`, `False` |

Lệnh `type()` cho biết kiểu của một giá trị. Lưu ý `10` là số còn `'10'` là xâu: `10 + 10` được `20`, nhưng `'10' + '10'` được `'1010'`.

**Các phép toán với số**

| Phép toán | Ý nghĩa | Ví dụ | Kết quả |
|---|---|---|---|
| `+` `-` `*` | Cộng, trừ, nhân | `7 * 2` | `14` |
| `/` | Chia, luôn ra số thực | `7 / 2` | `3.5` |
| `//` | Lấy thương nguyên | `7 // 2` | `3` |
| `%` | Lấy số dư | `7 % 2` | `1` |
| `**` | Lũy thừa | `2 ** 3` | `8` |

Thứ tự tính: trong ngoặc trước, rồi `**`, rồi `*` `/` `//` `%`, cuối cùng là `+` `-`.

**Lệnh input()** hiện lời nhắc rồi đợi người dùng gõ. Kết quả **luôn là xâu kí tự**, kể cả khi gõ số. Muốn tính toán thì đổi kiểu: `int()` đổi sang số nguyên, `float()` đổi sang số thực. Ngược lại, `str()` đổi thành xâu.

> **Đơn giản hóa:** hình vẽ coi biến là chiếc hộp chứa giá trị cho dễ nhớ. Thật ra trong Python, biến giống cái nhãn dán vào giá trị hơn. Số thực trong Python viết bằng dấu chấm (`1.62`), khác với sách Toán viết dấu phẩy (1,62).

## Hướng dẫn

Hình bên phải là chương trình, dòng tô vàng là dòng vừa chạy. Hình bên trái là các hộp biến và màn hình. Bấm **Tiến** hoặc **Lùi** để đi từng dòng, bấm **Chạy** để máy tự đi.

1. **Lệnh print.** Đoán trước màn hình sẽ hiện gì, rồi bấm Tiến để kiểm tra.
2. **Hộp biến.** Nhìn hộp `a` ở dòng 4: giá trị cũ bị thay bằng giá trị mới. Ở dòng 6, hai hộp đổi giá trị cho nhau.
3. **Kiểu dữ liệu.** Đọc dòng chữ nhỏ dưới mỗi hộp. So `x + x` với `y + y`.
4. **Lệnh input.** Kéo thanh trượt để đổi số người dùng gõ vào. Để ý hộp `n` trước và sau dòng 3.
5. **Tính toán.** Thử số âm, thử số thứ hai bằng 0 xem Python báo gì.

## Câu hỏi gợi mở

- Sau hai lệnh `a = 5` và `b = a`, nếu gán tiếp `a = 9` thì `b` có đổi không?
- Muốn biết một số có chia hết cho 3 hay không thì dùng phép toán nào?
- Vì sao `print(1 / 2 * 2)` ra `1.0` chứ không phải `1`?

## Tự kiểm tra

**Câu 1.** Sau ba lệnh dưới đây, `x` bằng bao nhiêu?

`x = 4` rồi `y = x * 2` rồi `x = y - x`

<details>
<summary>Xem đáp án</summary>

1. `x = 4`.
2. `y = 4 * 2 = 8`.
3. Vế phải tính trước: `8 - 4 = 4`, cất vào `x`.

<p class="kq">Đáp án: x = 4</p>

</details>

**Câu 2.** Người dùng gõ 7. Lệnh `n = input()` rồi `print(n * 2)` hiện ra gì?

<details>
<summary>Xem đáp án</summary>

`input()` cho xâu `'7'`. Nhân xâu với 2 là lặp xâu hai lần nên được `'77'`. Muốn ra 14 phải viết `n = int(input())`.

<p class="kq">Đáp án: 77</p>

</details>

**Câu 3.** Tên nào dùng làm tên biến được: `lop10`, `10lop`, `lop 10`, `for`, `_tong`?

<details>
<summary>Xem đáp án</summary>

`10lop` bắt đầu bằng chữ số, `lop 10` có dấu cách, `for` là từ khóa nên đều không được.

<p class="kq">Đáp án: lop10 và _tong</p>

</details>

**Câu 4.** Tính `17 // 5`, `17 % 5` và `17 / 5`.

<details>
<summary>Xem đáp án</summary>

17 chia 5 được 3, dư 2. Phép `/` cho số thực 3.4.

<p class="kq">Đáp án: 3, 2 và 3.4</p>

</details>
