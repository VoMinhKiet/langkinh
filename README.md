# Lăng Kính

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-All%20rights%20reserved-lightgrey)

**Tiếng Việt** | [English](#english)

Lăng Kính là ứng dụng web mô phỏng trực quan các môn Khoa học tự nhiên theo chương trình giáo dục phổ thông 2018 của Việt Nam. Giáo viên chiếu mô phỏng lên máy chiếu hoặc TV khi giảng bài, học sinh tự thao tác trên máy tính ở phòng tin.

## Mục lục

- [Mục tiêu thiết kế](#mục-tiêu-thiết-kế)
- [Công nghệ](#công-nghệ)
- [Trạng thái hiện tại](#trạng-thái-hiện-tại)
- [Cài đặt và chạy trên máy (Windows)](#cài-đặt-và-chạy-trên-máy-windows)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Thêm một mô phỏng mới](#thêm-một-mô-phỏng-mới)
- [Đưa lên GitHub Pages](#đưa-lên-github-pages)
- [Hướng dẫn cho giáo viên dùng thử](#hướng-dẫn-cho-giáo-viên-dùng-thử)
- [Chính sách dữ liệu](#chính-sách-dữ-liệu)
- [Tác giả và liên hệ](#tác-giả-và-liên-hệ)
- [Giấy phép](#giấy-phép)

## Mục tiêu thiết kế

| Mục tiêu | Ý nghĩa |
| --- | --- |
| Bám sát SGK | Mỗi mô phỏng gắn với một chủ đề trong chương trình, dùng đúng kí hiệu, đơn vị và thuật ngữ của sách giáo khoa Việt Nam. |
| Giáo viên chỉnh được | Tham số của mô phỏng (vận tốc, khối lượng, chiết suất...) do giáo viên nhập hoặc kéo, ứng dụng tự vẽ lại. |
| Hai kiểu giao diện | "Sinh động" (màu tươi, hiệu ứng nhẹ) và "Cổ điển" (bảng xanh viết phấn như lớp học Việt Nam, đứng yên, không hiệu ứng). Chọn trong bảng Cài đặt (biểu tượng bánh răng); hiệu ứng tắt được. |
| Dùng được trong lớp học | Có chế độ trình chiếu (phím **P**): chữ to, tương phản cao, nét dày, cả bài mô phỏng vừa một màn hình 1366×768. Chạy khi mất mạng đang được làm (xem [Trạng thái hiện tại](#trạng-thái-hiện-tại)). |
| Không cần tài khoản | Mở đường dẫn là dùng. |

## Công nghệ

| Phần | Công cụ |
| --- | --- |
| Giao diện | React 19, TypeScript (strict), Vite, `react-router` (HashRouter) |
| Vẽ mô phỏng | Canvas 2D (chuyển động, đồ thị), SVG (biểu tượng, hình minh họa) |
| Nội dung bài | `content.md` hiển thị bằng `marked` |
| Kiểm tra mã | ESLint |
| Dự kiến, chưa có | Vitest (kiểm thử công thức), PWA (chạy khi mất mạng), KaTeX (công thức), 3Dmol.js (phân tử 3D) |

## Trạng thái hiện tại

Đang phát triển: mới có khung ứng dụng và một bài demo (quả bóng rơi).

| Đã có | Chưa có |
| --- | --- |
| Trang chủ hỏi lớp một lần rồi chỉ hiện bài của lớp đó, lọc theo môn, ô tìm bài trong mọi lớp (gõ không dấu cũng được), mục Vừa xem | Bài mô phỏng thật theo SGK (bài demo còn là bản nháp, chưa đối chiếu SGK) |
| Khung mô phỏng chung: chạy, tạm dừng, đặt lại, chọn tốc độ, thanh trượt và ô nhập số (nhận cả dấu phẩy lẫn dấu chấm), đồ thị theo thời gian, số hiển thị | Nút chạy từng bước, phím tắt điều khiển, nút về mặc định |
| Hai giao diện, bảng Cài đặt (giao diện, hiệu ứng, tự chạy, âm thanh), nhân vật Lăng gợi ý | Chạy khi mất mạng (PWA) |
| Chế độ trình chiếu, phím **P**, nhớ lựa chọn trong trình duyệt | Kiểm thử tự động (Vitest) |
| Cấu hình build và workflow GitHub Pages | Bật Pages và đưa lên mạng (tác giả tự làm) |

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

Bản chạy thật có đường dẫn gốc `/langkinh/` nên `npm run preview` mở ở `http://localhost:4173/langkinh/`.

### Lỗi thường gặp trên Windows

**PowerShell báo "running scripts is disabled on this system" khi chạy `npm`.** Chạy một lần lệnh sau rồi thử lại. Lệnh này chỉ áp dụng cho tài khoản Windows hiện tại và không cần quyền Admin:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Cấu trúc thư mục

Dự án khởi tạo từ mẫu `react-ts` của Vite và tổ chức theo **MVVM**, chia theo tầng. Mỗi tầng có vai trò riêng, phụ thuộc đi một chiều: View → ViewModel → Model.

```text
langkinh/
├─ public/                   Tệp tĩnh (favicon.svg)
├─ data/catalog/             Danh mục bài theo chương trình GDPT 2018 (JSON, hiện còn trống)
├─ .github/workflows/        deploy.yml: lint, build và đưa lên GitHub Pages
├─ src/
│  ├─ main.tsx               Điểm vào, áp tùy chọn đã lưu (giao diện, trình chiếu...) trước khi vẽ
│  ├─ app/                   Phần vỏ ứng dụng (trang chủ, định tuyến, giao diện)
│  │  ├─ models/             registry.ts (danh mục bài), catalogGroup.ts (nhóm, lọc, tìm bài), mon.ts (môn),
│  │  │                      preferences.ts + storage.ts (tùy chọn, localStorage có bọc try/catch), sound.ts
│  │  ├─ viewmodels/         useTrangChu, useRegistry, useSim, usePersistentState, useTheme,
│  │  │                      useProjectorMode (phím P), useEffectsMode, useAutoPlay, useSoundMode...
│  │  └─ views/              pages/ (HomePage, SimPage, NotFoundPage), components/ (Header, SettingsMenu, HinhBai...)
│  ├─ engine/                Khung dùng chung cho mọi mô phỏng
│  │  ├─ models/             Kiểu SimDefinition, SimMeta, ParamDef, Palette; bước thời gian, lịch sử đồ thị, ticks, decimal.ts
│  │  ├─ viewmodels/         SimRunner (vòng lặp + bước cố định), useCanvasRenderer, readThemeColor...
│  │  └─ views/              Vùng vẽ, thanh điều khiển, bảng tham số, đồ thị, số hiển thị, nhân vật Lăng
│  ├─ sims/                  Mỗi mô phỏng một thư mục: <môn>/<lớp>/<tên-bài>/
│  │  └─ vatly/lop10/demo-bong-roi/
│  │     ├─ meta.ts          Thông tin nhẹ của bài: mã, tên, môn, lớp, chủ đề, tham số, câu hỏi gợi mở, hình minh họa
│  │     ├─ model.ts         Công thức và trạng thái, không chứa mã vẽ, không import React
│  │     ├─ viewModel.ts     Nối model với khung: ghép meta, công thức, hình vẽ, đồ thị, số hiển thị
│  │     ├─ view.ts          Hàm vẽ canvas (view.tsx nếu dùng SVG)
│  │     └─ content.md       Lý thuyết, hướng dẫn, câu hỏi gợi mở, tự kiểm tra
│  └─ styles/                themes.css (biến màu hai giao diện và chế độ trình chiếu), index.css, engine.css,
│                            fx.css (hiệu ứng Sinh động), codien.css (trang trí bảng xanh)
├─ index.html
├─ package.json
└─ vite.config.ts
```

Vai trò của từng tầng:

| Tầng | Chứa gì | Không được làm |
| --- | --- | --- |
| Model | Dữ liệu, công thức, trạng thái mô phỏng (TypeScript thuần) | Import React, chạm DOM hay canvas |
| ViewModel | Hook hoặc hàm giữ trạng thái giao diện, biến đổi model cho View | Chứa JSX |
| View | JSX và mã vẽ canvas/SVG, chỉ hiển thị | Chứa công thức |

`meta.ts` được giữ nhẹ (không import công thức hay hình vẽ) để trang chủ liệt kê bài mà chưa phải tải cả bài; phần còn lại của bài chỉ được tải khi học sinh mở bài.

Nguyên tắc: tách `model.ts` (công thức) khỏi `view.ts` (hình vẽ). Nhờ vậy có thể đối chiếu công thức với SGK mà không phải đọc mã vẽ, và thêm bài mới chỉ cần tạo thư mục bài, không sửa khung `engine/`.

## Thêm một mô phỏng mới

1. Tạo thư mục `src/sims/<môn>/<lớp>/<tên-bài>/`, ví dụ `src/sims/vatly/lop10/nem-xien/`. Dùng chữ thường, không dấu, nối bằng dấu gạch ngang.
2. Viết `model.ts`: hàm nhận tham số và thời gian, trả về trạng thái. Ghi chú trong mã công thức lấy từ trang nào của SGK nào.
3. Viết `view.ts`: nhận trạng thái và vẽ lên canvas (hoặc `view.tsx` cho SVG). Màu lấy từ bảng màu `palette` (đọc từ biến CSS bằng `readThemeColor`), không ghi cứng mã màu; độ dày nét nhân với `palette.line` để dày hơn khi trình chiếu.
4. Viết `meta.ts`: mã bài, tên, môn, lớp, chủ đề trong chương trình, danh sách tham số cho giáo viên chỉnh (tên, đơn vị, giá trị nhỏ nhất, lớn nhất, mặc định), 2 đến 3 câu hỏi gợi mở, khóa hình minh họa `hinh` (tùy chọn, vẽ SVG trong `HinhBai.tsx`) và `chuaDuyet: true` khi nội dung còn là bản nháp chưa đối chiếu SGK.
5. Viết `viewModel.ts`: ghép `meta`, công thức, hình vẽ, đồ thị và số hiển thị bằng `defineSim`.
6. Viết `content.md` với 5 mục: Ghi nhớ (đúng 3 gạch đầu dòng, luôn hiện ở đầu), Lý thuyết, Hướng dẫn, Câu hỏi gợi mở, Tự kiểm tra. Dùng "bạn" hoặc bỏ đại từ, không gọi người dùng là "em", vì giáo viên cũng dùng app.
7. Đăng kí mô phỏng trong `src/app/models/registry.ts`: thêm một dòng gồm `meta` và hàm `load` (nạp `viewModel.ts` bằng `import()`).
8. Chạy `npm run lint` và `npm run build`. Cả hai phải không báo lỗi.
9. Trước khi coi là xong, kiểm tra từng mục:
   - Công thức, đơn vị và kí hiệu khớp với SGK.
   - Có nút đặt lại. Số hiển thị dùng dấu phẩy thập phân.
   - Hiển thị đúng ở cả hai giao diện.
   - Đọc rõ trong chế độ trình chiếu.
   - Mở được khi tắt mạng (sau khi có PWA).

## Đưa lên GitHub Pages

Ứng dụng được build và đưa lên mạng tự động bằng GitHub Actions (`.github/workflows/deploy.yml`) mỗi khi có commit mới trên nhánh `main`. Địa chỉ: `https://<tài khoản>.github.io/langkinh/`.

Thử bản build ở máy trước khi đẩy lên:

```powershell
npm run build
npm run preview
```

Mở đường dẫn `http://localhost:4173/langkinh/` (có `/langkinh/` ở cuối).

### Việc tác giả phải tự làm

1. Đẩy code lên GitHub (`git push origin main`).
2. Vào repo → **Settings → Pages → Source: GitHub Actions**.
3. Vào tab **Actions** xem workflow (cài đặt, `npm run lint`, `npm run build`, đưa lên Pages) chạy xanh, rồi mở đường dẫn ở trên.
4. GitHub Pages miễn phí chỉ dành cho repo **public**. Repo private cần gói trả phí, hoặc chuyển sang Cloudflare Pages.

## Hướng dẫn cho giáo viên dùng thử

**Mở ứng dụng.** Mở đường dẫn do tác giả gửi bằng Chrome, Edge hoặc Firefox. Không cần đăng nhập, không cần cài thêm.

**Dùng trong tiết học.**

1. Chọn lớp ở trang chủ (app nhớ lại cho lần sau), rồi chọn môn và bài. Xem nhiều khối thì chọn "Mọi lớp".
2. Kéo thanh hoặc nhập số vào bảng tham số. Hình vẽ cập nhật ngay.
3. Dùng nút chạy, tạm dừng, đặt lại và chọn tốc độ chậm để trình bày từng giai đoạn của hiện tượng.
4. Bật **chế độ trình chiếu** (nút trên đầu trang hoặc phím **P**) trước khi chiếu lên máy chiếu hoặc TV: chữ to, tương phản cao, cả bài vừa một màn hình.
5. Đổi giữa giao diện **Sinh động** và **Cổ điển** trong bảng Cài đặt (biểu tượng bánh răng).
6. Mỗi bài có 2 đến 3 câu hỏi gợi mở để đặt cho học sinh trước khi đổi tham số.

**Dùng khi không có mạng.** Mở ứng dụng một lần khi có mạng. Khi thấy thông báo "Đã sẵn sàng dùng khi mất mạng", từ đó mở lại được dù tắt Wi-Fi. Có thể cài lên màn hình chính từ menu của trình duyệt ("Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính"). Khi có bản mới sẽ hiện thông báo "Có bản mới – tải lại".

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
| Two visual themes | "Lively" (bright colors, light effects) and "Classic" (a green chalkboard like Vietnamese classrooms, static, no effects). Chosen in the Settings panel (gear icon); effects can be turned off. |
| Classroom-ready | Presentation mode (key **P**): large text, high contrast, thicker strokes, a whole simulation fits one 1366×768 screen. Offline use is in progress. |
| No account needed | Open the link and use it. |

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript (strict), Vite, `react-router` (HashRouter) |
| Rendering | Canvas 2D (motion, graphs), SVG (icons, illustrations) |
| Lesson content | `content.md` rendered with `marked` |
| Linting | ESLint |
| Planned, not yet present | KaTeX, 3Dmol.js |

**Status.** Work in progress: the app shell and one demo simulation (a bouncing ball) exist. Offline support, automated tests, step-by-step play and real textbook-based lessons are still to come.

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

The project was created from Vite's `react-ts` template and follows **MVVM**, split by layer: `src/app/` (application shell), `src/engine/` (shared simulation framework), `src/sims/<subject>/<grade>/<lesson>/` (one folder per simulation) and `src/styles/` (themes). Each layer has `models/`, `viewmodels/` and `views/`; dependencies go one way: View → ViewModel → Model. The Model holds formulas and state in plain TypeScript (no React, no DOM), the ViewModel holds UI state and contains no JSX, and the View only displays.

To add a simulation:

1. Create `src/sims/<subject>/<grade>/<lesson>/` (lowercase, no diacritics, hyphen-separated), for example `src/sims/vatly/lop10/nem-xien/`.
2. Write `model.ts`: pure formulas and state, no drawing code. Note in comments which textbook page each formula comes from.
3. Write `view.ts` (or `view.tsx` for SVG): draw the state. Take colors from the `palette` (read from CSS variables via `readThemeColor`), never hard-code them; multiply line widths by `palette.line` so strokes thicken in presentation mode.
4. Write `meta.ts`: id, title, subject, grade, curriculum topic, adjustable parameters (name, unit, min, max, default) and 2 to 3 guiding questions. Keep it light: no imports of formulas or drawing code.
5. Write `viewModel.ts`: combine `meta`, formulas, drawing, graphs and readouts with `defineSim`.
6. Write `content.md` with four sections: Theory, Guide, Guiding questions, Self-check. Address the user as "bạn" or drop the pronoun, never "em", because teachers use the app too.
7. Register it in `src/app/models/registry.ts` with one entry holding `meta` and a `load` function (`import()` of `viewModel.ts`), so the lesson is only downloaded when opened.
8. Run `npm run lint` and `npm run build`; both must pass.
9. Before calling it done, check that formulas and symbols match the textbook, a reset button exists, numbers use decimal commas, both themes render correctly, presentation mode is legible, and (once PWA exists) it opens offline.

## For teachers trying the app

Open the link from the author in Chrome, Edge or Firefox. No login or installation is needed. Pick a subject, grade and lesson, change parameters, and use the play, pause and reset buttons and the speed selector. Turn on presentation mode (button or key **P**) before projecting. Offline use is not available yet; an internet connection is currently required. To send feedback, use the form: `<INSERT-GOOGLE-FORM-LINK>`. If a formula, symbol or figure differs from the textbook, please state the lesson, textbook series and page.

## GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) lints, builds and deploys the app to GitHub Pages on every push to `main`, served under `/langkinh/`. The author must push, then enable **Settings → Pages → Source: GitHub Actions**; free Pages needs a public repository.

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
