# Bảng Kiểm Kê Màn Hình — NetWiz (BTL-23 CSE122)

Tổng cộng **25 màn hình HTML** chia theo 4 vai trò (Khách, Sinh viên, Giảng viên, Quản trị viên) và nhóm Dùng chung.

| # | Vai trò | Màn hình | Tệp | CRUD / Tính năng chính | Trạng thái UI (Loading / Empty / Error) | Người phụ trách |
|---|---|---|---|---|---|---|
| 1 | Khách | Trang chủ | `index.html` | R (Giới thiệu, thống kê, lối vào nhanh 4 vai trò) | Render tĩnh + fallback dữ liệu | Vũ Minh Phương (SV1) |
| 2 | Khách | Xem mô phỏng mẫu | `pages/visitor/visitor-packet-preview.html` | R (Mô phỏng 14 bước HTTP/HTTPS/DNS/ICMP) | Trạng thái bước, chuyển 2D/3D | Vũ Minh Phương (SV1) |
| 3 | Khách | Góp ý chủ đề | `pages/visitor/visitor-topic-feedback.html` | C/R (Gửi góp ý, trạng thái Đang chờ / Đã tiếp nhận) | Loading spinner, Empty state danh sách, Error + nút Thử lại, validate form | Vũ Minh Phương (SV1) |
| 4 | Sinh viên | Bảng điều khiển SV | `pages/student/student-dashboard.html` | R (KPI tiến độ, danh sách bài tập, thông báo) | Empty state khi chưa có bài nộp | Lưu Quốc Đạt (SV2) |
| 5 | Sinh viên | Bài giảng 5 Chương | `pages/student/student-lessons.html` | R (25 bài học, 40 câu quiz, 5 bài lab, lưu tiến độ) | Empty/chọn chương, chấm điểm quiz tức thì | Lưu Quốc Đạt (SV2) |
| 6 | Sinh viên | Topology Editor | `pages/student/student-topology-editor.html` | C/R/U/Lưu trữ + **AI-2 Topology Advisor** (đầy đủ luồng Input → Validate → Processing → Result → Explanation → Accept/Edit/Reject → Save) | Loading khi tải sơ đồ & chạy AI-2; Empty canvas; Error + nút Thử lại / Dùng thủ công | Vũ Minh Phương (SV1) |
| 7 | Sinh viên | Packet Flow Simulation | `pages/student/student-packet-sim.html` | C/R (Lưu phiên mô phỏng, Lab mode có gate questions + **AI-1 Packet Flow Narrator**) | Processing AI-1, cảnh báo & dự phòng thủ công | Vũ Minh Phương (SV1) |
| 8 | Sinh viên | Tính toán Subnet 32-bit | `pages/student/student-network-calculation.html` | C/R/U (Tính Subnet 32-bit, nộp bài validate inline, **Sửa bài nộp khi `pending`**) | Loading bảng lịch sử; Empty chưa có bài nộp; Error IP không hợp lệ & lỗi tải API | Lưu Quốc Đạt (SV2) |
| 9 | Sinh viên | Thẻ giao thức & Đố nhanh | `pages/student/student-protocol-flashcards.html` | R (Flashcard 3D, lọc TCP/UDP/IP, bảng tra cứu, Minigame 5 câu) | Loading spinner khi tải `protocols`; Empty khi lọc 0 kết quả; Error + nút Thử lại | Lưu Quốc Đạt (SV2) |
| 10 | Giảng viên | Bảng điều khiển GV | `pages/teacher/teacher-dashboard.html` | R (KPI lớp học, danh sách bài chờ chấm) | Empty state khi không còn bài chờ chấm | Lê Quang Minh (SV3) |
| 11 | Giảng viên | Xây tô pô mẫu | `pages/teacher/teacher-topology-builder.html` | C/R/U/Lưu trữ tô pô mẫu + **AI-2 Topology Advisor** | Loading, Empty, Error + nút Thử lại | Lưu Quốc Đạt (SV2) |
| 12 | Giảng viên | Bài tập & Bài giảng | `pages/teacher/teacher-exercise-build.html` | C/R/U/Vô hiệu hóa `exercises`; **C/R/U (Sửa)/Lưu trữ `lessons`** | Loading bảng bài giảng; Empty tìm kiếm; Error + Thử lại | Lưu Quốc Đạt (SV2) |
| 13 | Giảng viên | Chấm bài | `pages/teacher/teacher-grading.html` | R/U (Lọc trạng thái, chấm điểm, nhận xét `submissions`) | Empty state theo trạng thái lọc | Lưu Quốc Đạt (SV2) |
| 14 | Giảng viên | Phân tích lớp | `pages/teacher/teacher-class-analysis.html` | R (Tỷ lệ đạt, biểu đồ kỹ năng, bảng xếp hạng SV) | Xử lý chia 0 khi chưa có bài nộp | Lê Quang Minh (SV3) |
| 15 | Quản trị viên | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | R (Tổng quan 12 thực thể, đổi 4 theme, khôi phục dữ liệu mẫu) | Hiển thị chế độ API (JSON Server / LocalStorage) | Lê Quang Minh (SV3) |
| 16 | Quản trị viên | Quản lý người dùng | `pages/admin/admin-user-management.html` | C/R/U/Khóa-Mở `users` + Truy cập đóng vai tài khoản | Empty khi tìm không khớp, validate form | Lê Quang Minh (SV3) |
| 17 | Quản trị viên | Thiết bị & Chương trình | `pages/admin/admin-device-config.html` | **C/R/U/Đổi trạng thái đầy đủ** cho 4 thực thể: `devices`, `chapters`, `courses`, **`protocols`** | Loading spinner, Empty state, Error + nút Thử lại cho cả 4 bảng | Lê Quang Minh (SV3) |
| 18–25 | Dùng chung | Login, Register, Forgot Password, Profile, Settings, Notifications, 403, 404 | `pages/shared/*.html` | Đăng nhập/Đăng ký, cập nhật hồ sơ, đổi 4 theme, đánh dấu đã đọc thông báo, trang lỗi 403/404 | Validate form, empty thông báo, điều hướng phục hồi | Lê Quang Minh (SV3) |
