# NetWiz — Hệ thống hỗ trợ giảng dạy và học tập môn Mạng máy tính

> **Đề tài:** BTL-23 · **Nhóm Zero** · **Học phần:** Phát triển Ứng dụng Web Cơ bản (CSE122)  
> **Phiên bản:** `v6.3.1` · **Giao diện mặc định:** NetWiz v2 Midnight Cyber (hỗ trợ 4 theme: `midnight`, `fiber`, `matrix`, `light`)  
> **Live Demo (GitHub Pages):** https://shusaura272.github.io/cse122-netwiz-team23/  
> **Thiết kế Figma:** https://www.figma.com/design/K1d7Bd6cJjXd4xnqfUzBCg  
> **Bảng công việc Trello (Public):** https://trello.com/b/pZ53gpBM/netwiz-bai-t%E1%BA%ADp-l%E1%BB%9Bn · **Trang đề tài LMS:** https://vietcodedi.id.vn/projects/topics/23?class=46  
> **Tài liệu ôn bảo vệ & bản đồ code:** [docs/defense-guide.md](docs/defense-guide.md)

---

## 1. Thành viên nhóm thực hiện
| STT | Họ và tên | Vai trò | Màn hình / Hạng mục chính |
|---|---|---|---|
| 1 | **Vũ Minh Phương** | Nhóm trưởng (SV1) | Trang chủ, Xem mô phỏng mẫu, Góp ý chủ đề, Mô phỏng Luồng Gói Tin (AI-1), Topology Editor (AI-2) |
| 2 | **Lưu Quốc Đạt** | Thành viên (SV2) | Dashboard SV, Bài giảng 5 Chương (25 bài, 40 quiz, 5 lab), Tính toán Subnet 32-bit, Thẻ Giao thức, Tô pô mẫu GV, Bài tập & Bài giảng, Chấm bài |
| 3 | **Lê Quang Minh** | Thành viên (SV3) | Dashboard GV, Phân tích lớp, Dashboard Admin, Quản lý người dùng, Cấu hình Thiết bị / Chương / Khóa học / Giao thức, 8 màn hình Dùng chung |

---

## 2. Điểm nhấn học thuật & tính năng chính
- **25 màn hình HTML hoàn chỉnh** chia theo 4 vai trò (**Khách**, **Sinh viên**, **Giảng viên**, **Quản trị viên**) và nhóm dùng chung (`login`, `register`, `forgot-password`, `profile`, `settings`, `notifications`, `403`, `404`).
- **Kho học liệu chuẩn 5 chương giáo trình (`student-lessons.html`):** **25 bài học** chi tiết, **40 câu hỏi trắc nghiệm** kiểm tra nhanh, **5 bài Lab thực hành** có hướng dẫn và **câu hỏi cổng (gate questions)** trong chế độ Lab.
- **Mô phỏng Luồng Gói Tin Từng Bước + AI-1 Narrator (`student-packet-sim.html` & `visitor-packet-preview.html`):**
  - 14 bước trực quan hóa Đóng gói (L7 → L1), chuyển mạch qua Switch L2, định tuyến tại Router R1 (giảm TTL `64 → 63`, đổi MAC mới, giữ nguyên IP) và Mở gói tại Server.
  - 4 kịch bản **HTTP (:80)**, **HTTPS (:443)**, **DNS (UDP :53)**, **ICMP Ping (L3)**; chế độ 2D/3D, terminal mini và **AI-1 Packet Flow Narrator** lưu log vào `aiTutorLogs`.
- **Topology Editor Kéo–Thả SVG + AI-2 Topology Advisor + Chạy gói tin 2D/3D (`student-topology-editor.html` & `teacher-topology-builder.html`):**
  - Kéo thả PC, Switch, Router, Hub, Server; nối/xóa dây cáp; kiểm tra lỗi IP trùng/thiếu/thiết bị cô lập; lưu nháp, lưu chính thức và lưu trữ.
  - **Chạy gói tin trực tiếp trên sơ đồ tự vẽ & chế độ Xem 3D (Three.js render-on-demand):** chọn Nguồn → Đích, tìm đường ngắn nhất (BFS), tự dừng báo đỏ **`LỖI`** tại đúng thiết bị sai (đứt dây, thiếu/trùng IP, khác subnet `/24` thiếu Router L3) kèm nút sửa ngay tại chỗ; chuyển đổi mượt **2D / 3D** xoay 360°.
  - Tích hợp **AI-2 Topology Advisor** theo đủ luồng `Input → Validation → Processing → Result → Explanation → Accept / Edit / Reject → Save` (có cảnh báo quá tải 1 Switch khi `> 40 PC`, ghi log cả `reject` và nút chuyển sang chế độ thủ công).
- **Bảng tính Subnet 32-bit & Nộp bài tập (`student-network-calculation.html`):**
  - Tính Network, Broadcast, Subnet Mask, dải Host, số host khả dụng kèm bảng **32-bit nhị phân** và **3 nút chọn nhanh ví dụ (`/24`, `/26`, `/30`)**.
  - Sinh viên nộp bài có validate inline, khóa nút chống bấm đúp (`try/catch/finally`) và **chỉnh sửa lại bài nộp khi đang ở trạng thái `pending`**.
- **Áp dụng kiến thức nâng cao Chương 7–8–9 CSE122 (Bonus):**
  - `fetchWithRetry` (tự thử lại khi lỗi mạng/5xx) & `URLSearchParams` trong `js/api.js`, đồng bộ bộ lọc tìm kiếm/phân trang lên URL (`history.replaceState`) trên trang Bài tập & Quản lý Người dùng.
  - Tách UI Components tái sử dụng trong `js/components.js` (`SkeletonRows`, `PaginationBar`, `EmptyState`), hiệu ứng **Skeleton Loading** thuần CSS (`@keyframes nw-shimmer`), **Phân trang (`Pagination`)** 5 dòng/trang, và tối ưu **Accessibility** (`:focus-visible`, `role="status"`, `aria-live="polite"`).
- **Thẻ Giao thức 3D & Minigame (`student-protocol-flashcards.html`):**
  - Lật thẻ 3D ôn số cổng TCP/UDP/IP, bảng tra cứu nhanh, minigame 5 câu, đầy đủ trạng thái `loading / empty / error`.
- **CRUD đầy đủ trên 12 thực thể (`db.json`):** Người dùng, Khóa học (`courses`), Chương học (`chapters`), Bài giảng (`lessons`), Thiết bị mẫu (`devices`), Giao thức (`protocols`), Tô pô (`topologies`), Bài tập (`exercises`), Bài nộp (`submissions`), Góp ý (`feedbacks`), Thông báo (`notifications`), Nhật ký AI (`aiTutorLogs`).

---

## 3. Cách chạy dự án

### Cách 1: Mở trực tiếp bằng trình duyệt (Không cần cài đặt)
Mở tệp `index.html` trực tiếp (hoặc qua Live Server / GitHub Pages). Hệ thống tự động nạp dữ liệu mẫu từ `js/seed-data.js` vào `LocalStorage` và hoạt động đầy đủ CRUD.

### Cách 2: Chạy cùng JSON Server (Mock REST API tại cổng 3000)
```bash
# Terminal 1: Khởi chạy JSON Server đọc db.json ở cổng 3000
npx json-server --watch db.json --port 3000

# Terminal 2: Khởi chạy static web server
python -m http.server 8080
```
Truy cập `http://localhost:8080`. `js/api.js` sẽ tự động phát hiện JSON Server tại `http://localhost:3000` và đồng bộ dữ liệu thật với `db.json` (tự fallback sang `LocalStorage` nếu JSON Server chưa bật).

---

## 4. Tài khoản demo
Mật khẩu chung: `123456` (hoặc dùng hộp chuyển **Vai trò** ngay trên thanh topbar):
- **Sinh viên:** `phuong.vm@netwiz.edu.vn`
- **Giảng viên:** `hung.pd@netwiz.edu.vn`
- **Quản trị viên:** `admin@netwiz.edu.vn`

---

## 5. Cấu trúc thư mục
```text
netwiz/
├── index.html
├── db.json
├── README.md
├── .gitignore
├── assets/
│   ├── images/
│   ├── icons/
│   └── data/
├── design/
│   ├── figma-link.txt
│   ├── mockup-board.html
│   └── mockups/
│       ├── README.md
│       ├── packet-sim-mockup.svg
│       └── topology-editor-mockup.svg
├── docs/
│   ├── project-proposal.md
│   ├── screen-list.md
│   ├── team-assignment.md
│   ├── ai-usage-report.md
│   └── defense-guide.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── seed-data.js
│   ├── api.js
│   ├── main.js
│   ├── components.js
│   ├── data/
│   │   ├── ch1-2.js
│   │   ├── ch3-4.js
│   │   ├── ch5.js
│   │   └── tlu-extras.js
│   └── modules/
│       ├── lessons.js
│       ├── packet-sim.js
│       ├── topology.js
│       ├── subnet-calc.js
│       ├── flashcards.js
│       ├── student-dashboard.js
│       ├── teacher-pages.js
│       ├── admin-pages.js
│       └── visitor-pages.js
└── pages/
    ├── visitor/
    │   ├── visitor-packet-preview.html
    │   └── visitor-topic-feedback.html
    ├── student/
    │   ├── student-dashboard.html
    │   ├── student-lessons.html
    │   ├── student-packet-sim.html
    │   ├── student-topology-editor.html
    │   ├── student-network-calculation.html
    │   └── student-protocol-flashcards.html
    ├── teacher/
    │   ├── teacher-dashboard.html
    │   ├── teacher-topology-builder.html
    │   ├── teacher-exercise-build.html
    │   ├── teacher-grading.html
    │   └── teacher-class-analysis.html
    ├── admin/
    │   ├── admin-dashboard.html
    │   ├── admin-user-management.html
    │   └── admin-device-config.html
    └── shared/
        ├── login.html
        ├── register.html
        ├── forgot-password.html
        ├── profile.html
        ├── settings.html
        ├── notifications.html
        ├── 403.html
        └── 404.html
```
