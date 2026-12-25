# Lăng Kính

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?logo=pwa&logoColor=white)
![License](https://img.shields.io/badge/license-All%20rights%20reserved-lightgrey)

**Tiếng Việt** | [English](#english)

Lăng Kính là web mô phỏng cho học sinh lớp 6 đến lớp 12, soạn theo chương trình giáo dục phổ thông 2018. Giáo viên chiếu mô phỏng khi giảng bài, học sinh tự kéo, tự thử trên máy tính hoặc điện thoại.

**Dùng thử: https://vominhkiet.github.io/langkinh/** (miễn phí, không cần tài khoản)

![Trang chủ: chọn lớp từ 6 đến 12](docs/anh/trang-chu.png)

> **Đang thử nghiệm.** Nội dung các bài còn là bản nháp, chưa đối chiếu xong với sách giáo khoa. Khi app và sách khác nhau, hãy theo sách.

## Mục lục

- [Có gì trong app](#có-gì-trong-app)
- [Danh sách bài](#danh-sách-bài)
- [Dùng trên lớp và ở nhà](#dùng-trên-lớp-và-ở-nhà)
- [Góp ý](#góp-ý)
- [Dữ liệu cá nhân](#dữ-liệu-cá-nhân)
- [Chạy trên máy](#chạy-trên-máy)
- [Cấu trúc mã nguồn](#cấu-trúc-mã-nguồn)
- [Thêm một mô phỏng](#thêm-một-mô-phỏng)
- [Tác giả](#tác-giả)
- [Giấy phép](#giấy-phép)

## Có gì trong app

- **Dạy theo từng bước.** Mỗi bài chia thành vài bước, có một câu lời kể nói điều đang xảy ra trên hình. Hiểu bước này rồi mới bấm sang bước sau.
- **Năm tia, năm việc.** Mỗi trang bài chia thành các tia màu như ánh sáng qua lăng kính: Xem, Thử, Sáng tạo, Hiểu, Kiểm tra. Mỗi lúc chỉ mở một tia nên màn hình không bị dồn chữ.
- **Chỉnh được tham số.** Kéo thanh trượt, tự gõ số, và ở nhiều bài thì kéo thẳng vật trên hình.
- **Hai góc nhìn.** Nhiều bài mở được hình thứ hai bên cạnh, ví dụ nhìn sóng từ trên xuống và nhìn ngang.
- **Sân sáng tạo.** 12 bài Tin học có chỗ làm theo ý mình: lái robot, nối mạch logic, vẽ hình bằng vòng lặp, viết trang web nhỏ. Bài có sân mang nhãn "Có sân sáng tạo" ở trang chủ.
- **Phòng thí nghiệm hóa học.** Chọn hai chất trong hơn 220 chất vô cơ và hữu cơ rồi trộn: xem hiện tượng, phương trình, chất thu được và vì sao. Cặp không phản ứng cũng có lời giải thích.
- **Góc lập trình.** Chọn Python, C++ hoặc Java rồi học 18 bài, từ nhập xuất tới con trỏ và struct: xem máy chạy từng dòng, xem ví dụ đời thường, làm 10 câu mỗi bài. Viết và chạy code ngay trong app, kể cả khi mất mạng. Điện thoại có bàn phím riêng để gõ code.
- **Hai giao diện.** Sinh động (màu tươi) và Cổ điển (bảng xanh, phấn trắng).
- **Chế độ máy chiếu.** Chữ và nét phóng theo độ phân giải của máy chiếu, bảng bên cạnh thu lại để nhường chỗ cho hình.
- **Đồ dùng khi giảng.** Bút vẽ khoanh, gạch, chỉ mũi tên ngay trên hình; con trỏ đổi được thành chấm laser hoặc đèn pin.
- **Đổi theo ý mình.** Bảy màu của tia sáng cho cả app, tủ đồ cho nhân vật Lăng, tốc độ mặc định khi mở bài.
- **Dùng được khi mất mạng** sau lần mở đầu tiên, cài được lên màn hình chính.
- **Mỗi bài có phần chữ đi kèm:** ô Ghi nhớ, lý thuyết, hướng dẫn, câu hỏi gợi mở và tự kiểm tra có đáp án.

![Bài giao thoa sóng, hai góc nhìn cạnh nhau](docs/anh/giao-thoa-song.png)

![Bài vòng lặp Python: chương trình chạy từng dòng, bộ nhớ hiện bên cạnh](docs/anh/python-vong-lap.png)

![Bài sắp xếp lớp 11: các khối 3D đổi chỗ theo đúng dòng lệnh đang sáng](docs/anh/sap-xep.png)

![Giao diện trên điện thoại](docs/anh/dien-thoai.png)

## Danh sách bài

Hiện có 100 bài, bám theo bộ sách Kết nối tri thức với cuộc sống.

| Môn | Lớp 10 | Lớp 11 | Lớp 12 |
| --- | --- | --- | --- |
| Vật lý | Chuyển động thẳng biến đổi đều | Giao thoa sóng | Định luật Boyle |
| Hóa học | Tốc độ phản ứng | Chuẩn độ acid–base | Pin điện hóa |
| Sinh học | Vận chuyển qua màng tế bào | Quang hợp | Di truyền Mendel |
| Toán | Hàm số bậc hai | Đạo hàm và tiếp tuyến | Tích phân |

Riêng **Tin học** có từ lớp 6 đến lớp 12:

| Lớp | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Số bài | 9 | 8 | 8 | 8 | 19 | 16 | 20 |

Các bài Tin gồm thuật toán, bảng tính, Python, SQL, HTML và CSS, mạng máy tính, an toàn trên Internet, học máy, robot, hoạt hình, xử lí ảnh, phân tích dữ liệu và quản lí dự án. Chương trình trong bài chạy ngay trên trình duyệt bằng bộ chạy thử viết riêng, chỉ hiểu phần lệnh mà bài dùng.

## Dùng trên lớp và ở nhà

1. Mở https://vominhkiet.github.io/langkinh/ và chọn lớp. App nhớ lớp cho lần sau.
2. Chọn môn, chọn bài, hoặc gõ tên bài vào ô tìm (không dấu cũng được).
3. Bấm **Chạy**, xem hình và lời kể, rồi bấm **Bước sau**.
4. Trước khi đổi tham số, thử đoán kết quả. Mỗi bài có câu hỏi gợi mở để đặt cho cả lớp.
5. Khi chiếu lên bảng, bật **Chế độ máy chiếu**. Trên điện thoại, nút này nằm trong Cài đặt.

| Phím | Tác dụng |
| --- | --- |
| `Space` | Chạy hoặc tạm dừng |
| `→` `←` | Tiến hoặc lùi một nhịp |
| `R` | Đặt lại |
| `P` | Bật, tắt chế độ máy chiếu |
| `B` | Lấy bút vẽ lên hình, bấm lần nữa để cất |
| `L` | Đổi con trỏ: thường, laser, đèn pin |
| `?` | Mở bảng phím tắt đầy đủ |

**Dùng khi không có mạng.** Mở app một lần khi có mạng và chờ thông báo "Đã sẵn sàng dùng khi mất mạng". Lớp học mạng yếu thì nên mở trước ở nhà.

**Trình duyệt.** App chạy trên Chrome, Edge, Cốc Cốc, Firefox và Safari. Cả 100 bài đã được chạy thử trên Edge, Firefox và WebKit (nhân của Safari), ở cỡ máy tính và cỡ điện thoại. Máy đời cũ như iPhone dừng ở iOS 15 hay Windows 7 dùng Chrome 109 có phần dự phòng riêng nhưng chưa thử được trên máy thật, gặp lỗi thì báo giúp.

## Góp ý

Thấy công thức, kí hiệu hay hình vẽ chưa đúng, hoặc app bị lỗi, bạn mở một [Issue](https://github.com/VoMinhKiet/langkinh/issues) hoặc gửi email cho tác giả. Nên ghi kèm:

- Tên bài và bước đang xem.
- Với lỗi kiến thức: bộ sách, trang sách.
- Với lỗi hiển thị: thiết bị, trình duyệt và ảnh chụp màn hình.

Thầy cô đã dùng bài nào trong tiết dạy cũng rất nên kể lại, kể cả khi thấy chưa hợp.

## Dữ liệu cá nhân

- App không có tài khoản, không hỏi tên, email hay trường.
- Không có quảng cáo, không có công cụ theo dõi người dùng, không đặt cookie.
- App nhớ vài lựa chọn (lớp, giao diện, ba bài mở gần nhất, các bài đã tự đóng dấu xong) ngay trên trình duyệt và không gửi đi đâu. Xem và xóa được trong Cài đặt.
- Form Góp ý ở đầu trang chỉ gửi khi người dùng bấm gửi, không hỏi tên. Câu trả lời lưu trong Google Biểu mẫu.
- Trang web đặt ở GitHub Pages, nơi GitHub ghi lại địa chỉ IP của người truy cập vì lý do an ninh.

Chi tiết ở trang [Bảo mật](https://vominhkiet.github.io/langkinh/#/chinh-sach/bao-mat) trong app.

## Chạy trên máy

Cần [Node.js](https://nodejs.org) bản LTS và [Git](https://git-scm.com).

```powershell
git clone https://github.com/VoMinhKiet/langkinh.git
cd langkinh
npm install
npm run dev
```

Mở `http://localhost:5173/langkinh/`. Nhấn `Ctrl + C` trong terminal để dừng.

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy máy chủ phát triển, tự tải lại khi sửa mã |
| `npm run dev -- --host` | Như trên, mở được từ điện thoại dùng chung Wi-Fi |
| `npm run lint` | Kiểm tra mã bằng ESLint |
| `npm run build` | Kiểm tra kiểu và đóng gói vào thư mục `dist` |
| `npm run preview` | Chạy thử bản đã đóng gói ở `http://localhost:4173/langkinh/` |

**PowerShell báo "running scripts is disabled on this system".** Chạy một lần lệnh sau rồi thử lại. Lệnh chỉ áp dụng cho tài khoản Windows đang dùng và không cần quyền Admin:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

**Đưa lên mạng.** Mỗi lần có commit mới trên nhánh `main`, GitHub Actions chạy lint, build rồi đăng lên GitHub Pages ([deploy.yml](.github/workflows/deploy.yml)). Đường dẫn gốc mặc định là `/langkinh/`. Đặt ở chỗ khác thì đổi bằng biến môi trường `VITE_BASE`, ví dụ `VITE_BASE=/`.

## Cấu trúc mã nguồn

| Phần | Công cụ |
| --- | --- |
| Giao diện | React 19, TypeScript (strict), Vite, `react-router` |
| Hình mô phỏng | Canvas 2D, SVG, không dùng thư viện đồ họa |
| Nội dung bài | `content.md` hiển thị bằng `marked`, công thức vẽ bằng MathML |
| Dùng khi mất mạng | `vite-plugin-pwa` (Workbox) |

Mã tổ chức theo **MVVM**, phụ thuộc một chiều: View → ViewModel → Model.

| Tầng | Chứa gì | Không được làm |
| --- | --- | --- |
| Model | Dữ liệu, công thức, trạng thái mô phỏng, câu kết luận và lời kể (TypeScript thuần) | Import React, chạm DOM hay canvas |
| ViewModel | Hook hoặc hàm giữ trạng thái giao diện, biến đổi model cho View | Chứa JSX |
| View | JSX và mã vẽ canvas, SVG | Chứa công thức hay kết luận |

```text
src/
├─ app/                  Vỏ ứng dụng
│  ├─ models/            registry.ts (danh mục bài), trangChu.ts, preferences.ts, phapLy.ts...
│  ├─ viewmodels/        useTrangChu, useTheme, useProjectorMode, useVuaXem...
│  └─ views/             pages/ và components/
├─ engine/               Khung dùng chung cho mọi mô phỏng
│  ├─ models/            Kiểu SimDefinition, bước thời gian, các tia, sân sáng tạo, bộ chạy thử Python, SQL, HTML, bảng tính
│  ├─ viewmodels/        SimRunner (vòng lặp bước cố định), kéo trên hình, phím tắt
│  └─ views/             SimStage (máy tính), SimStageNho (điện thoại), bảng tham số, đồ thị, khối 3D, phông nền, hàm vẽ dùng lại
├─ sims/                 Mỗi mô phỏng một thư mục: <môn>/<lớp>/<tên-bài>/
│  └─ vatly/lop11/giao-thoa-song/
│     ├─ meta.ts         Thông tin nhẹ: mã, tên, lớp, chủ đề, tham số, các bước dạy, câu hỏi
│     ├─ model.ts        Công thức, trạng thái, lời kể
│     ├─ view.ts         Hàm vẽ canvas
│     ├─ viewModel.ts    Nối model, hình vẽ và nội dung bằng defineSim
│     ├─ san.ts          (tùy bài) Sân sáng tạo, tải riêng khi mở
│     └─ content.md      Ghi nhớ, lý thuyết, hướng dẫn, câu hỏi, tự kiểm tra
└─ styles/               Biến màu của hai giao diện, máy chiếu, điện thoại
```

Trang chủ chỉ tải `meta.ts` của các bài. Phần còn lại của một bài được tải khi mở bài đó.

## Thêm một mô phỏng

1. Tạo thư mục `src/sims/<môn>/<lớp>/<tên-bài>/`, ví dụ `src/sims/vatly/lop10/nem-xien/`. Dùng chữ thường, không dấu, nối bằng dấu gạch ngang.
2. Viết `model.ts`: công thức, trạng thái và lời kể. Ghi chú công thức lấy từ trang nào của SGK nào. Chỗ nào đơn giản hóa thì ghi rõ, cả ở đây lẫn trong `content.md`.
3. Viết `view.ts`: nhận trạng thái và vẽ lên canvas (hoặc `view.tsx` cho SVG). Màu lấy từ `palette`, không ghi cứng mã màu. Độ dày nét nhân với `palette.line` để dày hơn khi chiếu.
4. Viết `meta.ts`: mã bài có tiền tố môn và lớp (`vl10-nem-xien`), tên, môn, lớp, số bài trong SGK (`sgk`, để hiện trên thẻ và xếp thứ tự), chủ đề, tham số, các bước dạy `cacBuoc`, 2 đến 3 câu hỏi gợi mở, khóa hình minh họa `hinh` và `chuaDuyet: true` khi nội dung chưa đối chiếu SGK. File này không import công thức hay hình vẽ.
5. Viết `viewModel.ts`: ghép mọi thứ bằng `defineSim`. Có thể thêm lời kể (`loiKe`), kéo trên hình (`keo`), hình thứ hai (`hinhPhu`), đồ thị (`graphs`), số hiển thị (`readouts`), phông nền (`nen`) và sân sáng tạo (`san`, kèm `coSan: true` trong `meta.ts`). Bài có chương trình chạy từng dòng thì khai báo `dangVao` để hình chuyển xong rồi dòng lệnh mới sang dòng kế.
6. Viết `content.md` với 5 mục: Ghi nhớ (đúng 3 gạch đầu dòng), Lý thuyết, Hướng dẫn, Câu hỏi gợi mở, Tự kiểm tra. Dùng "bạn" hoặc bỏ đại từ, không gọi người dùng là "em", vì giáo viên cũng dùng app.
7. Vẽ hình thẻ trong `HinhBai.tsx` (môn Tin: `dsHinhTin.tsx`).
8. Đăng kí bài trong `src/app/models/registry.ts`: một dòng gồm `meta` và hàm `load` nạp `viewModel.ts` bằng `import()`.
9. Chạy `npm run lint` và `npm run build`, rồi tự kiểm tra:
   - Công thức, đơn vị, kí hiệu khớp SGK. Số hiển thị dùng dấu phẩy thập phân.
   - Hiển thị đúng ở hai giao diện, máy chiếu và điện thoại.
   - Thông tin không chỉ truyền bằng màu, mà có thêm nhãn hoặc hình dạng.

## Tác giả

**Võ Minh Kiệt**, sinh viên Trường Đại học Công nghệ Thông tin, ĐHQG-HCM (UIT). Phát triển bởi KMV.

Email: `vominhkiet5018@gmail.com`

## Giấy phép

Bản quyền © 2026 Võ Minh Kiệt (KMV). Bảo lưu mọi quyền.

Repo để công khai cho mọi người xem mã và góp ý, không phải dự án mã nguồn mở. Không được sao chép, phân phối hoặc sử dụng mã nguồn và nội dung của dự án khi chưa có sự cho phép bằng văn bản của tác giả. Dùng [bản trên mạng](https://vominhkiet.github.io/langkinh/) để học và dạy thì không cần xin phép. Các thư viện đi kèm có giấy phép riêng, liệt kê ở trang [Đơn vị và giấy phép](https://vominhkiet.github.io/langkinh/#/chinh-sach/thong-tin).

---

<a id="english"></a>

# Lăng Kính (English)

[Tiếng Việt](#lăng-kính) | **English**

Lăng Kính ("prism" in Vietnamese) is a web app of interactive simulations for grades 6–12, following Vietnam's 2018 general education curriculum. Teachers project it in class; students explore on a computer or phone. The interface and lessons are in Vietnamese.

**Try it: https://vominhkiet.github.io/langkinh/** (free, no account)

> **Work in progress.** Lesson content is still a draft and has not been fully checked against the textbooks.

## Features

- 100 lessons: 12 in Physics, Chemistry, Biology and Math (one per subject for each of grades 10–12) and 88 in Computer Science (grades 6–12).
- Chemistry lab: pick any two of 220+ inorganic and organic substances and mix them to see what happens, the balanced equation and the products.
- Each lesson is split into steps, with one line of narration describing what is happening.
- Parameters can be changed with sliders, typed in, or dragged directly on the picture in many lessons.
- Twelve Computer Science lessons have a small sandbox: drive a robot, wire logic gates, draw with loops, write a tiny web page.
- Two themes, a projector mode (key `P`) and a dedicated phone layout.
- Teaching tools: draw on the picture (key `B`), laser pointer and spotlight (key `L`). Press `?` for all shortcuts.
- Works offline after the first visit and can be installed as a PWA.
- No accounts, ads, cookies or tracking. Preferences stay in the browser. The site is hosted on GitHub Pages, which logs visitor IP addresses for security.

## Run locally

Requires [Node.js](https://nodejs.org) LTS and [Git](https://git-scm.com).

```bash
git clone https://github.com/VoMinhKiet/langkinh.git
cd langkinh
npm install
npm run dev
```

Open `http://localhost:5173/langkinh/`. Use `npm run lint` to lint and `npm run build` to create a production build in `dist`. Every push to `main` is linted, built and deployed to GitHub Pages by GitHub Actions. Set `VITE_BASE` to serve the app from a different base path.

## Code overview

Built with React 19, TypeScript and Vite. Simulations are drawn with plain Canvas 2D and SVG. The code follows **MVVM** with one-way dependencies (View → ViewModel → Model):

- `src/app/`: application shell (home page, routing, settings, policy pages).
- `src/engine/`: shared simulation framework, including small Python, SQL, HTML/CSS and spreadsheet interpreters that cover only what the lessons need.
- `src/sims/<subject>/<grade>/<lesson>/`: one folder per lesson, holding `meta.ts`, `model.ts`, `view.ts`, `viewModel.ts` and `content.md`.
- `src/styles/`: theme variables and layouts.

## Feedback

Please open an [issue](https://github.com/VoMinhKiet/langkinh/issues) or email the author. For content errors, include the lesson, textbook series and page.

## Author and license

**Võ Minh Kiệt**, student at the University of Information Technology, VNU-HCM (UIT). Email: `vominhkiet5018@gmail.com`

Copyright © 2026 Võ Minh Kiệt (KMV). All rights reserved. The repository is public for viewing and feedback; it is not open source. The source code and content may not be copied, distributed or used without the author's prior written permission. Using the [hosted app](https://vominhkiet.github.io/langkinh/) for learning and teaching needs no permission.
