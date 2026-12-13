# NetWiz — Hệ thống hỗ trợ giảng dạy và học tập môn Mạng máy tính

> **Bài tập lớn (BTL-23) · Học phần: Phát triển Ứng dụng Web Cơ bản (CSE122)**  
> **Loại sản phẩm:** Frontend nhiều trang, 4 vai trò (Khách, Sinh viên, Giảng viên, Quản trị viên), CRUD đầy đủ qua Mock API (`db.json` / JSON Server + LocalStorage fallback), Responsive + Dark/Light Mode.

## 1. Điểm nhấn truyền đạt kiến thức trực quan (Mục 11)
1. **Mô phỏng Luồng Gói Tin Từng Bước (`student-packet-sim.html` & `visitor-packet-preview.html`)**:
   - 14 bước trực quan hóa đóng gói (Encapsulation: L7 → L4 → L3 → L2 → L1), truyền qua Switch SW-1 (L2), Router R1 (mở L2, đọc L3, giảm TTL 64→63, đóng khung Ethernet mới với MAC mới, giữ nguyên IP), Switch SW-2 và mở gói (Decapsulation) tại Server.
   - Hỗ trợ 4 kịch bản: **HTTP (:80)**, **HTTPS (:443)**, **DNS (UDP :53)**, **ICMP Ping (L3)**.
   - Điều khiển đầy đủ: **Bước trước**, **Bước tiếp theo**, **Tự động chạy / Tạm dừng**, **Đặt lại**, chỉnh tốc độ và bấm trực tiếp vào bất kỳ bước nào trong Event List.
   - Tích hợp **AI Packet Flow Narrator** (tùy chọn nâng cao Mục 12) có đầy đủ trạng thái xử lý và phương án dự phòng khi AI không chắc chắn.
2. **Topology Editor Kéo–Thả SVG (`student-topology-editor.html` & `teacher-topology-builder.html`)**:
   - Thêm & kéo thả PC, Switch, Router, Hub, Server; bật chế độ nối dây cáp; sửa Tên/IP/MAC; tự động phát hiện lỗi (chưa gán IP, trùng IP, thiết bị cô lập, dùng Hub).
   - Hỗ trợ lưu nháp (`draft`) và lưu chính thức (`saved`).
3. **Bảng tính Subnet 32-bit & Nộp bài tập (`student-network-calculation.html`)**:
   - Tự động tính Network, Broadcast, Subnet Mask, dải Host và số host khả dụng, kèm bảng minh họa **32-bit nhị phân** tô màu rõ phần Network / phần Host và giải thích công thức từng bước.
4. **Thẻ Giao thức 3D & Minigame Đố nhanh (`student-protocol-flashcards.html`)**:
   - Flashcard lật 3D cho các giao thức & cổng phổ biến (HTTP 80, HTTPS 443, FTP 21, DNS 53, SSH 22, SMTP 25, DHCP 67/68, ICMP) kèm minigame trắc nghiệm 5 câu.

## 2. Cách chạy dự án

### Cách 1: Mở trực tiếp (Không cần cài đặt)
Mở tệp `index.html` bằng trình duyệt (Chrome/Edge/Firefox). Hệ thống tự động sử dụng dữ liệu mẫu từ `js/seed-data.js` lưu vào `LocalStorage`, hỗ trợ CRUD đầy đủ.

### Cách 2: Chạy cùng JSON Server (Mock REST API thật)
```bash
# Terminal 1: Khởi chạy JSON Server đọc db.json ở cổng 3000
npx json-server --watch db.json --port 3000

# Terminal 2: Chạy static web server (ví dụ Live Server hoặc Python)
python -m http.server 8080
```
Sau đó truy cập `http://localhost:8080`. `js/api.js` sẽ tự động phát hiện JSON Server tại `http://localhost:3000` và đồng bộ dữ liệu thật với `db.json`.

## 3. Tài khoản demo
Mật khẩu chung: `123456` (hoặc dùng hộp chọn **Vai trò** trên thanh điều hướng trên cùng):
- **Sinh viên:** `phuong.vm@netwiz.edu.vn`
- **Giảng viên:** `hung.pd@netwiz.edu.vn`
- **Quản trị viên:** `admin@netwiz.edu.vn`

## 4. Cấu trúc thư mục
```
netwiz/
├── index.html
├── db.json
├── README.md
├── docs/
│   ├── project-proposal.md
│   ├── screen-list.md
│   ├── team-assignment.md
│   └── ai-usage-report.md
├── design/
│   └── figma-link.txt
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── seed-data.js
│   ├── api.js
│   ├── main.js
│   └── modules/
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
    ├── student/
    ├── teacher/
    ├── admin/
    └── shared/
```
