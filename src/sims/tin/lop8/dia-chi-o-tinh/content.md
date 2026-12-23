<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 8, Kết nối tri thức, Bài 5 (trang 21–26). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Địa chỉ tương đối như B4 tự thay đổi khi chép công thức.
- Địa chỉ tuyệt đối như `$E$2` không đổi khi chép công thức.
- Số dùng chung cho mọi hàng nên để ở một ô riêng và viết địa chỉ tuyệt đối.

## Lý thuyết

Khi sao chép một ô có công thức, địa chỉ trong công thức có thể đổi hoặc giữ nguyên. Điều đó tùy vào cách viết địa chỉ.

**1. Địa chỉ tương đối**, viết bình thường như `B4`. Khi chép công thức, địa chỉ **tự thay đổi** để giữ nguyên vị trí tương đối giữa ô chứa công thức và ô được dùng.

Chép `=B4*C4` từ ô D4 xuống ô D6 (xuống hai hàng) được `=B6*C6`.

**2. Địa chỉ tuyệt đối**, có dấu `$` trước tên cột và trước số hàng như `$E$2`. Khi chép công thức, địa chỉ **không đổi**.

Chép `=D4*$E$2` từ ô E4 xuống ô E6 được `=D6*$E$2`.

| | Tương đối | Tuyệt đối |
|---|---|---|
| Cách viết | `E2` | `$E$2` |
| Khi chép xuống 1 hàng | thành `E3` | vẫn là `$E$2` |
| Dùng khi | mỗi hàng dùng số của hàng đó | mọi hàng dùng chung một ô |

**Cách gõ dấu `$`:** gõ thẳng từ bàn phím, hoặc chọn địa chỉ trong công thức rồi nhấn phím **F4**.

**Vì sao nên để thuế suất trong một ô riêng?** Khi thuế suất thay đổi, chỉ cần sửa một ô, cả cột tính lại. Nếu gõ thẳng `10%` vào từng công thức thì phải sửa từng ô.

> **Đơn giản hóa:** bảng trong bài chỉ có bốn phần mềm với số liệu tự đặt. Phần mềm bảng tính còn cho viết `$E2` hoặc `E$2` để chỉ giữ cột hoặc chỉ giữ hàng.

## Hướng dẫn

Bấm **Tiến** để đi từng cảnh. Ô có viền màu là ô được dùng trong công thức đang chọn. Dòng cuối thay địa chỉ bằng con số.

1. **Tương đối.** Theo dõi công thức ở cột Doanh thu khi chép xuống.
2. **Chép bị sai.** Chép `=D4*E2` mà quên dấu `$`. Xem ô viền màu đi lạc xuống đâu.
3. **Tuyệt đối.** Thêm `$` rồi chép lại.
4. **Tự thử.** Đổi kiểu địa chỉ, thuế suất và số liệu của phần mềm "Vẽ nhanh".

## Câu hỏi gợi mở

- Ô E6 ở bước 2 không báo lỗi mà vẫn sai. Loại sai nào nguy hiểm hơn: báo lỗi hay không báo lỗi?
- Muốn làm bảng cửu chương bằng một công thức duy nhất thì cần giữ chặt hàng nào, cột nào?
- Trong bảng điểm của lớp mình, những ô nào nên dùng địa chỉ tuyệt đối?

## Tự kiểm tra

**Câu 1.** Ô F5 có công thức `=E5*$F$2`. Chép sang ô F8 thì được công thức gì?

<details><summary>Xem đáp án</summary>

Xuống ba hàng: E5 thành E8, còn `$F$2` giữ nguyên.

<p class="kq">Đáp án: =E8*\$F\$2</p>
</details>

**Câu 2.** Ô C1 có công thức `=A1*B1`. Chép sang ô D2 thì được công thức gì?

<details><summary>Xem đáp án</summary>

Từ C1 sang D2 là sang phải một cột và xuống một hàng, nên A1 thành B2, B1 thành C2.

<p class="kq">Đáp án: =B2*C2</p>
</details>
