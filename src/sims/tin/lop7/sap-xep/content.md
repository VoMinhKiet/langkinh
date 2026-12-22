<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 7, Kết nối tri thức, Bài 16 (trang 78–82). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Nổi bọt: đổi chỗ hai phần tử liền kề nếu chưa đúng thứ tự, lặp tới khi xong.
- Chọn: với mỗi vị trí, so với từng phần tử phía sau và đổi khi gặp số nhỏ hơn.
- Cả hai đều chia việc lớn thành nhiều việc nhỏ: tìm đúng số cho một vị trí.

## Lý thuyết

**Sắp xếp** là đổi chỗ các phần tử để dãy có thứ tự, chẳng hạn từ nhỏ đến lớn.

**1. Sắp xếp nổi bọt**

Hoán đổi nhiều lần các phần tử **liền kề** nếu chúng chưa đúng thứ tự.

- Với vị trí đầu tiên: so sánh hai phần tử đứng cạnh nhau, đi **từ cuối dãy ngược lên**. Phần tử đứng sau nhỏ hơn phần tử đứng trước thì đổi chỗ. Hết vòng lặp, phần tử **nhỏ nhất nổi lên** vị trí đầu tiên.
- Làm tương tự với vị trí thứ hai, thứ ba... cho đến hết dãy.

**2. Sắp xếp chọn**

Xét từng vị trí từ đầu đến cuối dãy. So sánh phần tử ở vị trí được xét với **từng phần tử phía sau nó**, phần tử nào nhỏ hơn thì hoán đổi ngay.

- Hết vòng lặp thứ nhất, phần tử nhỏ nhất đứng ở vị trí đầu tiên.
- Hết vòng lặp thứ hai, phần tử nhỏ thứ nhì đứng ở vị trí thứ hai. Cứ thế tới trước phần tử cuối cùng.

**3. Chia bài toán thành những bài toán nhỏ hơn**

Cả hai thuật toán đều chia việc lớn "xếp cả dãy" thành nhiều việc nhỏ giống nhau: **tìm đúng số cho một vị trí**. Mỗi việc nhỏ lại gồm những việc nhỏ hơn: so sánh hai số, rồi đổi chỗ nếu cần. Chia nhỏ giúp thuật toán dễ hiểu và dễ thực hiện hơn.

> **Đơn giản hóa:** bọt nước chỉ là hình ảnh để dễ nhớ tên thuật toán. Bọt thật nổi lên không phải vì mang số nhỏ. Lên lớp 11, bạn sẽ gặp một cách viết khác của sắp xếp chọn: tìm xong số nhỏ nhất rồi mới đổi chỗ một lần.

## Hướng dẫn

Hình bên phải là thuật toán viết bằng lời, dòng đang làm được tô vàng.

1. **Nổi bọt.** Vị trí 1 ở trên cùng. Bấm **Tiến** để xem từng cặp bọt cạnh nhau được so sánh, từ đáy bể lên mặt nước.
2. **Chọn.** Khung đỏ là vị trí đang xét. Lá bài nhỏ hơn được đổi ngay về khung đỏ.
3. **Tự thử.** Gõ dãy số của bạn, đổi thuật toán rồi so số lần so sánh và số lần đổi chỗ.

## Câu hỏi gợi mở

- Dãy đã xếp đúng sẵn thì mỗi thuật toán đổi chỗ mấy lần?
- Hai số bằng nhau có bị đổi chỗ không? Vì sao?
- Trong tủ sách ở nhà, bạn sắp sách theo cách nào?

## Tự kiểm tra

**Câu 1.** Dãy 6, 9, 5, 2 sau vòng lặp thứ nhất của sắp xếp nổi bọt là dãy nào?

<details><summary>Xem đáp án</summary>

So 2 với 5: đổi, được 6, 9, 2, 5. So 2 với 9: đổi, được 6, 2, 9, 5. So 2 với 6: đổi, được 2, 6, 9, 5.

<p class="kq">Đáp án: 2, 6, 9, 5</p>
</details>

**Câu 2.** Vẫn dãy 6, 9, 5, 2, sau vòng lặp thứ nhất của sắp xếp chọn là dãy nào?

<details><summary>Xem đáp án</summary>

So 9 với 6: giữ nguyên. So 5 với 6: đổi, được 5, 9, 6, 2. So 2 với 5: đổi, được 2, 9, 6, 5.

<p class="kq">Đáp án: 2, 9, 6, 5</p>
</details>
