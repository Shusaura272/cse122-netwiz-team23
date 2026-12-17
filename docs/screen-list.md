# Bảng Kiểm Kê Màn Hình — NetWiz (BTL-23 CSE122)

| # | Vai trò | Màn hình | Tệp | CRUD / Trạng thái | Người phụ trách |
|---|---|---|---|---|---|
| 1 | Khách | Trang chủ | `index.html` | R | Vũ Minh Phương (SV1) |
| 2 | Khách | Xem mô phỏng mẫu | `pages/visitor/visitor-packet-preview.html` | R | Vũ Minh Phương (SV1) |
| 3 | Khách | Góp ý chủ đề | `pages/visitor/visitor-topic-feedback.html` | C/R (Đang chờ / Đã tiếp nhận) | Vũ Minh Phương (SV1) |
| 4 | Sinh viên | Bảng điều khiển SV | `pages/student/student-dashboard.html` | R | Lưu Quốc Đạt (SV2) |
| 5 | Sinh viên | Bài giảng Lý thuyết 5 Chương | `pages/student/student-lessons.html` | R + Checkpoint Quiz + Tiến độ | Lưu Quốc Đạt (SV2) |
| 6 | Sinh viên | Topology Editor | `pages/student/student-topology-editor.html` | C/R/U/Lưu trữ + AI-2 Advisor | Vũ Minh Phương (SV1) |
| 7 | Sinh viên | Packet Flow Simulation | `pages/student/student-packet-sim.html` | C/R (Lưu phiên + AI-1 Narrator) | Vũ Minh Phương (SV1) |
| 8 | Sinh viên | Bài tập tính toán Subnet | `pages/student/student-network-calculation.html` | C/R/U (Nộp bài + Validate inline) | Lưu Quốc Đạt (SV2) |
| 9 | Sinh viên | Thẻ giao thức & Đố nhanh | `pages/student/student-protocol-flashcards.html` | R | Lưu Quốc Đạt (SV2) |
| 10 | Giảng viên | Bảng điều khiển GV | `pages/teacher/teacher-dashboard.html` | R | Lê Quang Minh (SV3) |
| 11 | Giảng viên | Xây tô pô mẫu | `pages/teacher/teacher-topology-builder.html` | C/R/U/Lưu trữ | Lưu Quốc Đạt (SV2) |
| 12 | Giảng viên | Bài tập & Bài giảng | `pages/teacher/teacher-exercise-build.html` | C/R/U/Vô hiệu hóa / Lưu trữ | Lưu Quốc Đạt (SV2) |
| 13 | Giảng viên | Chấm bài | `pages/teacher/teacher-grading.html` | R/U (Đang chờ / Đạt / Chưa đạt) | Lưu Quốc Đạt (SV2) |
| 14 | Giảng viên | Phân tích lớp | `pages/teacher/teacher-class-analysis.html` | R | Lê Quang Minh (SV3) |
| 15 | Quản trị viên | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | R + Chế độ Sáng/Tối | Lê Quang Minh (SV3) |
| 16 | Quản trị viên | Quản lý người dùng | `pages/admin/admin-user-management.html` | C/R/U/Vô hiệu hóa + Truy cập TK | Lê Quang Minh (SV3) |
| 17 | Quản trị viên | Cấu hình thiết bị & Chương trình | `pages/admin/admin-device-config.html` | C/R/U/Lưu trữ (Devices, Chapters, Courses) | Lê Quang Minh (SV3) |
| 18-25 | Dùng chung | Login, Register, Forgot Password, Profile, Settings, Notifications, 403, 404 | `pages/shared/*.html` | Auth / State | Lê Quang Minh (SV3) |
