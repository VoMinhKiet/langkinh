# Lăng Kính

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-9-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-All%20rights%20reserved-lightgrey)

**Tiếng Việt** | [English](#english)

Lăng Kính là ứng dụng web mô phỏng trực quan các môn Khoa học tự nhiên theo chương trình giáo dục phổ thông 2018 của Việt Nam. Giáo viên chiếu mô phỏng lên máy chiếu hoặc TV khi giảng bài, học sinh tự thao tác trên máy tính ở phòng tin.

## Mục lục

- [Mục tiêu thiết kế](#mục-tiêu-thiết-kế)
- [Công nghệ](#công-nghệ)
- [Cài đặt và chạy trên máy (Windows)](#cài-đặt-và-chạy-trên-máy-windows)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Thêm một mô phỏng mới](#thêm-một-mô-phỏng-mới)
- [Hướng dẫn cho giáo viên dùng thử](#hướng-dẫn-cho-giáo-viên-dùng-thử)
- [Chính sách dữ liệu](#chính-sách-dữ-liệu)
- [Tác giả và liên hệ](#tác-giả-và-liên-hệ)
- [Giấy phép](#giấy-phép)

## Mục tiêu thiết kế

| Mục tiêu | Ý nghĩa |
| --- | --- |
| Bám sát SGK | Mỗi mô phỏng gắn với một chủ đề trong chương trình, dùng đúng kí hiệu, đơn vị và thuật ngữ của sách giáo khoa Việt Nam. |
| Giáo viên chỉnh được | Tham số của mô phỏng (vận tốc, khối lượng, chiết suất...) do giáo viên nhập hoặc kéo, ứng dụng tự vẽ lại. |
| Hai kiểu giao diện | "Sinh động" (màu tươi, hoạt hình nhẹ) và "Cổ điển" (nét mảnh, giống hình vẽ trong SGK). Giáo viên tự chọn. |
| Dùng được trong lớp học | Có chế độ trình chiếu (chữ to, tương phản cao). Chạy được khi mạng yếu hoặc mất mạng. |
| Không cần tài khoản | Mở đường dẫn là dùng. |

## Công nghệ

| Phần | Công cụ |
| --- | --- |
| Giao diện | React, TypeScript, Vite |
| Vẽ mô phỏng | Canvas 2D (chuyển động), SVG (quang học, mô hình nguyên tử), 3Dmol.js (phân tử 3D) |
| Công thức | KaTeX |
| Kiểm tra mã | ESLint |

## Cài đặt và chạy trên máy (Windows)

### Yêu cầu

- [Node.js](https://nodejs.org) bản LTS (kèm `npm`)
- [Git](https://git-scm.com)
- [Visual Studio Code](https://code.visualstudio.com) (khuyến nghị)

Kiểm tra bằng lệnh:

```powershell
node --version
git --version
```

### Các bước

```powershell
git clone https://github.com/VoMinhKiet/langkinh.git
cd langkinh
npm install
npm run dev
```

Mở đường dẫn hiện trong terminal (mặc định `http://localhost:5173`). Nhấn `Ctrl + C` trong terminal để dừng.

### Các lệnh thường dùng

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy máy chủ phát triển, tự tải lại khi sửa mã |
| `npm run build` | Đóng gói bản chạy thật vào thư mục `dist` |
| `npm run preview` | Chạy thử bản đã đóng gói |
| `npm run lint` | Kiểm tra mã bằng ESLint |

### Lỗi thường gặp trên Windows

**PowerShell báo "running scripts is disabled on this system" khi chạy `npm`.** Chạy một lần lệnh sau rồi thử lại. Lệnh này chỉ áp dụng cho tài khoản Windows hiện tại và không cần quyền Admin:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Cấu trúc thư mục

Dự án khởi tạo từ mẫu `react-ts` của Vite. Các thư mục dưới đây là quy ước của dự án, được tạo dần khi viết mã.

```text
langkinh/
├─ public/                 Tệp tĩnh (biểu tượng, phông chữ)
├─ src/
│  ├─ main.tsx             Điểm vào của ứng dụng
│  ├─ App.tsx              Khung ứng dụng và định tuyến
│  ├─ shell/               Khung dùng chung cho mọi mô phỏng
│  │                       (vùng vẽ, nút chạy/dừng/đặt lại, bảng tham số,
│  │                        ô công thức, câu hỏi gợi mở)
│  ├─ simulations/         Mỗi mô phỏng một thư mục con
│  │  └─ <ma-bai>/
│  │     ├─ model.ts       Số liệu và công thức, không chứa mã vẽ
│  │     ├─ view.tsx       Hàm vẽ (Canvas, SVG hoặc 3Dmol.js)
│  │     └─ meta.ts        Tên bài, môn, lớp, chủ đề SGK, câu hỏi gợi mở
│  ├─ themes/              Hai giao diện "Sinh động" và "Cổ điển" (biến CSS)
│  └─ catalog.ts           Danh mục tất cả mô phỏng hiển thị ở trang chủ
├─ index.html
├─ package.json
└─ vite.config.ts
```

Nguyên tắc: tách `model.ts` (công thức) khỏi `view.tsx` (hình vẽ). Nhờ vậy có thể đối chiếu công thức với SGK mà không phải đọc mã vẽ.

## Thêm một mô phỏng mới

1. Tạo thư mục `src/simulations/<ma-bai>/`, ví dụ `nem-xien`. Dùng chữ thường, không dấu, nối bằng dấu gạch ngang.
2. Viết `model.ts`: hàm nhận tham số và thời gian, trả về trạng thái. Ghi chú trong mã công thức lấy từ trang nào của SGK nào.
3. Viết `view.tsx`: nhận trạng thái và vẽ lên Canvas, SVG hoặc 3Dmol.js. Màu và nét vẽ lấy từ biến CSS của giao diện, không ghi cứng mã màu.
4. Viết `meta.ts`: tên bài, môn, lớp, chủ đề trong chương trình, danh sách tham số cho giáo viên chỉnh (tên, đơn vị, giá trị nhỏ nhất, lớn nhất, mặc định) và 2 đến 3 câu hỏi gợi mở.
5. Đăng kí mô phỏng trong `src/catalog.ts`.
6. Chạy `npm run lint` và `npm run build`. Cả hai phải không báo lỗi.
7. Trước khi coi là xong, kiểm tra từng mục:
   - Công thức, đơn vị và kí hiệu khớp với SGK.
   - Có nút đặt lại về giá trị mặc định.
   - Hiển thị đúng ở cả hai giao diện.
   - Đọc rõ trong chế độ trình chiếu.
   - Mở được khi tắt mạng.

## Hướng dẫn cho giáo viên dùng thử

**Mở ứng dụng.** Mở đường dẫn do tác giả gửi bằng Chrome, Edge hoặc Firefox. Không cần đăng nhập, không cần cài thêm.

**Dùng trong tiết học.**

1. Chọn môn, lớp và bài ở trang chủ.
2. Kéo thanh hoặc nhập số vào bảng tham số. Hình vẽ cập nhật ngay.
3. Dùng nút chạy, dừng, chạy từng bước và đặt lại để trình bày từng giai đoạn của hiện tượng.
4. Bật **chế độ trình chiếu** trước khi chiếu lên máy chiếu hoặc TV để chữ to và dễ đọc hơn.
5. Đổi giữa giao diện **Sinh động** và **Cổ điển** tùy lớp học.
6. Mỗi bài có 2 đến 3 câu hỏi gợi mở để đặt cho học sinh trước khi đổi tham số.

**Dùng khi không có mạng.** Mở ứng dụng một lần khi có mạng để trình duyệt lưu lại, sau đó dùng được khi mất mạng. Nếu phòng máy không có mạng, liên hệ tác giả để nhận bản chạy độc lập.

**Gửi góp ý.** Điền biểu mẫu góp ý: `<DAN-VAO-LINK-GOOGLE-FORM>`. Hai câu hỏi giúp ích nhất cho tác giả:

- Thầy cô có dùng mô phỏng này trong tiết dạy tới không, ở bài nào?
- So với cách thầy cô đang dạy hoặc các công cụ khác, ứng dụng này khác ở điểm nào?

Nếu thấy công thức, kí hiệu hoặc hình vẽ khác với SGK, xin ghi rõ bài, bộ sách và trang để tác giả đối chiếu.

## Chính sách dữ liệu

- Ứng dụng không yêu cầu tài khoản và không thu thập thông tin cá nhân của học sinh hay giáo viên.
- Ứng dụng không dùng công cụ theo dõi hành vi hoặc quảng cáo.
- Cài đặt như giao diện đã chọn có thể được lưu ngay trên trình duyệt của người dùng (`localStorage`) và không gửi đi đâu.
- Thông tin duy nhất tác giả nhận được là những gì người dùng tự gửi qua biểu mẫu góp ý hoặc email.

Nếu sau này có thêm tài khoản hoặc thu thập dữ liệu, mục này sẽ được cập nhật trước khi áp dụng. Việc thu thập dữ liệu của học sinh sẽ cần sự đồng ý của cha mẹ và tuân thủ quy định bảo vệ dữ liệu cá nhân của Việt Nam.

## Tác giả và liên hệ

**Võ Minh Kiệt**, sinh viên Trường Đại học Công nghệ Thông tin, ĐHQG-HCM (UIT-VNUHCM). Phát triển bởi KMV.

Email: `vominhkiet5018@gmail.com`

## Giấy phép

Bản quyền © 2026 Võ Minh Kiệt (KMV). Bảo lưu mọi quyền. Không được sao chép, phân phối hoặc sử dụng mã nguồn và nội dung của dự án này khi chưa có sự cho phép bằng văn bản của tác giả.

---

<a id="english"></a>

# Lăng Kính (English)

[Tiếng Việt](#lăng-kính) | **English**

Lăng Kính ("prism" in Vietnamese) is a web app of interactive simulations for natural science subjects, aligned with Vietnam's 2018 general education curriculum. Teachers project the simulations while teaching, and students work with them on computers in the school computer lab.

## Design goals

| Goal | Meaning |
| --- | --- |
| Textbook-aligned | Each simulation maps to a curriculum topic and uses the symbols, units and terminology of Vietnamese textbooks. |
| Teacher-adjustable | Teachers type or drag parameters (velocity, mass, refractive index...) and the app redraws. |
| Two visual themes | "Lively" (bright colors, light animation) and "Classic" (thin lines, like textbook figures). Teachers choose. |
| Classroom-ready | Presentation mode (large text, high contrast). Works on a weak or missing network connection. |
| No account needed | Open the link and use it. |

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React, TypeScript, Vite |
| Rendering | Canvas 2D (motion), SVG (optics, atomic models), 3Dmol.js (3D molecules) |
| Formulas | KaTeX |
| Linting | ESLint |

## Getting started (Windows)

Requirements: [Node.js](https://nodejs.org) LTS, [Git](https://git-scm.com), and optionally [Visual Studio Code](https://code.visualstudio.com).

```powershell
git clone https://github.com/VoMinhKiet/langkinh.git
cd langkinh
npm install
npm run dev
```

Open the address shown in the terminal (default `http://localhost:5173`). Press `Ctrl + C` to stop.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the code with ESLint |

**Troubleshooting.** If PowerShell reports "running scripts is disabled on this system" when running `npm`, run the following once, then retry. It affects only the current Windows user and needs no administrator rights:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Project structure and adding a simulation

The project was created from Vite's `react-ts` template. The folders listed in the Vietnamese section above (`shell/`, `simulations/`, `themes/`, `catalog.ts`) are project conventions that are created as the code is written.

To add a simulation:

1. Create `src/simulations/<lesson-id>/` (lowercase, no diacritics, hyphen-separated).
2. Write `model.ts`: pure formulas and state, no drawing code. Note in comments which textbook page each formula comes from.
3. Write `view.tsx`: draw the state with Canvas, SVG or 3Dmol.js. Take colors from the theme's CSS variables, never hard-code them.
4. Write `meta.ts`: title, subject, grade, curriculum topic, adjustable parameters (name, unit, min, max, default) and 2 to 3 guiding questions for teachers.
5. Register it in `src/catalog.ts`.
6. Run `npm run lint` and `npm run build`; both must pass.
7. Before calling it done, check that formulas and symbols match the textbook, a reset button exists, both themes render correctly, presentation mode is legible, and it opens offline.

## For teachers trying the app

Open the link from the author in Chrome, Edge or Firefox. No login or installation is needed. Pick a subject, grade and lesson, change parameters, and use the play, pause, step and reset buttons. Turn on presentation mode before projecting. Open the app once while online so the browser can cache it for offline use. To send feedback, use the form: `<INSERT-GOOGLE-FORM-LINK>`. If a formula, symbol or figure differs from the textbook, please state the lesson, textbook series and page.

## Data policy

- The app requires no account and collects no personal information from students or teachers.
- The app uses no behavioral tracking or advertising.
- Settings such as the chosen theme may be stored in the user's own browser (`localStorage`) and are never sent anywhere.
- The only information the author receives is what users send through the feedback form or by email.

If accounts or data collection are added later, this section will be updated before they take effect. Collecting student data will require parental consent and compliance with Vietnam's personal data protection regulations.

## Author and contact

**Võ Minh Kiệt**, student at the University of Information Technology, VNU-HCM (UIT). Developed by KMV.

Email: `vominhkiet5018@gmail.com`

## License

Copyright © 2026 Võ Minh Kiệt (KMV). All rights reserved. The source code and content of this project may not be copied, distributed or used without the author's prior written permission.
