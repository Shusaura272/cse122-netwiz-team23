# Bảng Kiểm Kê Màn Hình — NetWiz (BTL-23 CSE122)

| # | Vai trò | Màn hình | Tệp | CRUD / Trạng thái | Người phụ trách |
|---|---|---|---|---|---|
| 1 | Khách | Trang chủ | `index.html` | R | Vũ Minh Phương (SV1) |
| 2 | Khách | Xem mô phỏng mẫu | `pages/visitor/visitor-packet-preview.html` | R | Vũ Minh Phương (SV1) |
| 3 | Khách | Góp ý chủ đề | `pages/visitor/visitor-topic-feedback.html` | C/R (Đang chờ / Đã tiếp nhận) | Vũ Minh Phương (SV1) |
| 4 | Sinh viên | Bảng điều khiển SV | `pages/student/student-dashboard.html` | R | Lưu Quốc Đạt (SV2) |
| 5 | Sinh viên | Topology Editor | `pages/student/student-topology-editor.html` | C/R/U (Lưu nháp / Đã lưu) | Vũ Minh Phương (SV1) |
| 6 | Sinh viên | Packet Flow Simulation | `pages/student/student-packet-sim.html` | C/R (14 bước + AI Log) | Vũ Minh Phương (SV1) |
| 7 | Sinh viên | Bài tập tính toán Subnet | `pages/student/student-network-calculation.html` | C/R/U (Nộp bài) | Lưu Quốc Đạt (SV2) |
| 8 | Sinh viên | Thẻ giao thức & Đố nhanh | `pages/student/student-protocol-flashcards.html` | R | Lưu Quốc Đạt (SV2) |
| 9 | Giảng viên | Bảng điều khiển GV | `pages/teacher/teacher-dashboard.html` | R | Lê Quang Minh (SV3) |
| 10 | Giảng viên | Xây tô pô mẫu | `pages/teacher/teacher-topology-builder.html` | C/R/U | Lưu Quốc Đạt (SV2) |
| 11 | Giảng viên | Xây bài tập | `pages/teacher/teacher-exercise-build.html` | C/R/U/D (Vô hiệu hóa) | Lưu Quốc Đạt (SV2) |
| 12 | Giảng viên | Chấm bài | `pages/teacher/teacher-grading.html` | R/U (Đang chờ / Đạt / Chưa đạt) | Lưu Quốc Đạt (SV2) |
| 13 | Giảng viên | Phân tích lớp | `pages/teacher/teacher-class-analysis.html` | R | Lê Quang Minh (SV3) |
| 14 | Quản trị viên | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | R | Lê Quang Minh (SV3) |
| 15 | Quản trị viên | Quản lý người dùng | `pages/admin/admin-user-management.html` | C/R/U/D (Vô hiệu hóa) | Lê Quang Minh (SV3) |
| 16 | Quản trị viên | Cấu hình thiết bị mẫu | `pages/admin/admin-device-config.html` | C/R/U | Lê Quang Minh (SV3) |
| 17-24 | Dùng chung | Login, Register, Forgot Password, Profile, Settings, Notifications, 403, 404 | `pages/shared/*.html` | Auth / State | Lê Quang Minh (SV3) |
