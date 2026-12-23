<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phần mềm vẽ trang trí. TODO-KIEMTRA: tên bài, số trang; mục lục lấy từ mạng -->

## Ghi nhớ

- Hình phức tạp thường ghép từ hình đơn giản: phần chung của hai hình tròn là một chiếc lá.
- Nhóm các phần của một hình lại trước khi nhân bản, để bản sao nào cũng đầy đủ.
- Muốn có $n$ cánh đều nhau thì mỗi lần xoay $360^\circ : n$ quanh cùng một tâm.

## Lý thuyết

**1. Ghép hình**

Phần mềm vẽ có các lệnh ghép hai hình chồng nhau:

- **Hợp**: giữ cả hai hình, bỏ đường viền ở giữa.
- **Giao**: chỉ giữ phần chung.
- **Hiệu**: lấy hình này khoét đi hình kia.

Hai hình tròn bán kính $R$, tâm cách nhau $d$ thì phần chung dài $2\sqrt{R^2 - \frac{d^2}{4}}$ và rộng $2R - d$.

**2. Nhóm đối tượng**

Các phần nằm chồng lên nhau vẫn là những vật riêng. Nhóm lại thì chọn, kéo, xoay, nhân bản đều tác động lên cả nhóm. Cần sửa một phần thì bỏ nhóm ra.

**3. Nhân bản và xoay đều**

- Dời **tâm xoay** về tâm bông hoa trước khi xoay.
- Góc mỗi lần xoay bằng $360^\circ$ chia cho số cánh.

Hoa văn như vậy trùng với chính nó sau mỗi lần xoay, gọi là có **đối xứng quay**.

> Hình trong bài tô các cánh hơi trong suốt để thấy chỗ đè lên nhau. Bán kính 5 cm là số tự chọn.

## Hướng dẫn

1. **Cắt ra chiếc lá.** Kéo hai tâm lại gần hoặc ra xa, xem lá mập hay gầy.
2. **Nhóm rồi mới nhân.** Thử cả hai lựa chọn.
3. **Xoay đều quanh tâm.** Đổi số cánh, đọc góc xoay.
4. **Tự phối hoa văn.** Kéo cánh trên cùng: kéo ra xa tâm, hoặc kéo ngang cho nghiêng.

## Câu hỏi gợi mở

- Nếu quên dời tâm xoay, để nguyên ở giữa lá, thì xoay 8 lần sẽ ra hình gì?
- Gạch bông, trống đồng có những hoa văn nào làm được bằng cách này?

## Tự kiểm tra

**Câu 1.** Bông hoa 12 cánh đều nhau. Mỗi lần xoay bao nhiêu độ?

<details><summary>Xem đáp án</summary>

$360^\circ : 12 = 30^\circ$

<p class="kq">Đáp án: 30°</p>
</details>

**Câu 2.** Hai hình tròn bán kính 5 cm, tâm cách nhau 8 cm. Chiếc lá dài và rộng bao nhiêu?

<details><summary>Xem đáp án</summary>

Dài $2\sqrt{25 - 16} = 6$ cm, rộng $10 - 8 = 2$ cm

<p class="kq">Đáp án: dài 6 cm, rộng 2 cm</p>
</details>
