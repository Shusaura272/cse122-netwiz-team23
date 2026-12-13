# Phân công Nhóm 3 Sinh viên — NetWiz (BTL-23 · CSE122)

## Danh sách thành viên
| Mã vai trò | Họ và tên | Vai trò nhóm | Mảng phụ trách chính |
|---|---|---|---|
| **SV1** | **Vũ Minh Phương** | Nhóm trưởng | Khách + Sinh viên (Topology Editor, Packet Flow Simulator) + Khởi tạo repo/README |
| **SV2** | **Lưu Quốc Đạt** | Thành viên | Sinh viên (Dashboard, Subnet, Flashcards) + Giảng viên (Xây tô pô, Bài tập, Chấm bài) + `db.json` / `api.js` |
| **SV3** | **Lê Quang Minh** | Thành viên | Giảng viên (Dashboard, Phân tích lớp) + Quản trị viên + Màn hình dùng chung + CSS Responsive & Tích hợp |

---

## Bảng Công Việc (Tương ứng mục "Bảng công việc của nhóm" trên LMS / Trello)

| Mã Task | Tên công việc | Người phụ trách | Tệp / Màn hình | Nhánh Git (`branch`) |
|---|---|---|---|---|
| **TASK-01** | Khởi tạo cấu trúc dự án, hệ thống thiết kế CSS & Responsive | Lê Quang Minh (SV3) | `css/style.css`, `css/responsive.css`, `js/main.js` | `feature/design-system-layout` |
| **TASK-02** | Xây dựng dữ liệu mẫu `db.json` & lớp Mock API (`api.js`) | Lưu Quốc Đạt (SV2) | `db.json`, `js/seed-data.js`, `js/api.js` | `feature/mock-api-db` |
| **TASK-03** | Xây dựng giao diện Khách (Trang chủ, Xem mẫu, Góp ý) | Vũ Minh Phương (SV1) | `index.html`, `visitor-packet-preview.html`, `visitor-topic-feedback.html` | `feature/visitor-pages` |
| **TASK-04** | Xây dựng Mô phỏng Luồng Gói Tin 14 bước + AI Narrator | Vũ Minh Phương (SV1) | `student-packet-sim.html`, `js/modules/packet-sim.js` | `feature/packet-flow-sim` |
| **TASK-05** | Xây dựng Topology Editor kéo–thả SVG & kiểm tra lỗi | Vũ Minh Phương (SV1) | `student-topology-editor.html`, `js/modules/topology.js` | `feature/topology-editor` |
| **TASK-06** | Xây dựng Bảng điều khiển SV, Bảng tính Subnet 32-bit & Flashcards | Lưu Quốc Đạt (SV2) | `student-dashboard.html`, `student-network-calculation.html`, `student-protocol-flashcards.html` | `feature/student-subnet-flashcards` |
| **TASK-07** | Xây dựng chức năng Giảng viên (Tô pô mẫu, Bài tập, Chấm bài) | Lưu Quốc Đạt (SV2) | `teacher-topology-builder.html`, `teacher-exercise-build.html`, `teacher-grading.html` | `feature/teacher-authoring-grading` |
| **TASK-08** | Xây dựng Dashboard GV & Phân tích năng lực lớp | Lê Quang Minh (SV3) | `teacher-dashboard.html`, `teacher-class-analysis.html` | `feature/teacher-analytics` |
| **TASK-09** | Xây dựng phân hệ Quản trị viên (Dashboard, Users, Thiết bị) | Lê Quang Minh (SV3) | `admin-dashboard.html`, `admin-user-management.html`, `admin-device-config.html` | `feature/admin-management` |
| **TASK-10** | Xây dựng 8 màn hình dùng chung (Auth, Profile, Settings, 403/404) | Lê Quang Minh (SV3) | `pages/shared/*.html` | `feature/shared-auth-pages` |
| **TASK-11** | Kiểm thử đa trình duyệt, triển khai GitHub Pages & Tài liệu | Vũ Minh Phương (SV1) | `README.md`, `docs/*` | `docs/readme-and-deploy` |
| **TASK-12** | Quay Video OBS giảng giải từng màn hình & hoàn thiện Figma | Cả nhóm (SV1, SV2, SV3) | `design/figma-link.txt`, Video OBS | `docs/obs-and-figma` |
