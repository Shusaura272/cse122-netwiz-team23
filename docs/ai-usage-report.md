# Báo cáo Khai báo Sử dụng Công cụ AI (AI Usage Disclosure)

## 1. Công cụ đã sử dụng
- Antigravity / Gemini AI Assistant (hỗ trợ kiến trúc, sinh mã nguồn mẫu HTML/CSS/JS và dữ liệu `db.json`).

## 2. Các Prompt chính đã dùng (theo Mục 14)
1. **Prompt 1 (Bài giảng & công cụ chia subnet):** Thiết kế giao diện `student-network-calculation.html` gồm bảng tính subnet có minh họa bit 32-bit, giải thích cách xác định Network/Broadcast và số host hợp lệ.
2. **Prompt 2 (Tạo dữ liệu `db.json`):** Sinh dữ liệu JSON Server hợp lệ cho 10 thực thể (`users`, `courses`, `chapters`, `lessons`, `topologies`, `devices`, `protocols`, `exercises`, `submissions`, `aiTutorLogs`), mỗi thực thể 5–8 bản ghi.
3. **Prompt 3 (Tư vấn thiết kế tô pô):** Hướng dẫn từng bước xây dựng tô pô mạng văn phòng 8 máy + 1 server, giải thích lý do chọn Switch/Router và kiểm tra kết nối.
4. **Prompt 4 (Mô phỏng luồng gói tin trực quan):** Thiết kế mô phỏng 14 bước truyền gói tin TCP/IP (HTTP/HTTPS/DNS/ICMP) dạng SVG tương tác, bấm nút bước tiến/lùi để gói tin di chuyển từng bước.

## 3. Phần tự kiểm chứng & hiểu rõ để bảo vệ
- Kiểm tra tính hợp lệ JSON của `db.json` và đối chiếu công thức tính Subnet (`IP & Mask`, `Network | Wildcard`, `2^(32-prefix) - 2`).
- Kiểm tra logic mô phỏng gói tin: xác nhận Switch chỉ đọc MAC (L2), Router mở tới L3 để định tuyến, giảm TTL từ 64 → 63 và thay mới MAC nguồn/đích trong khi giữ nguyên IP nguồn/đích.
- Phân biệt rõ tính năng Mock vs Thật: CRUD lưu qua JSON Server (`localhost:3000`) hoặc fallback sang `LocalStorage`; AI Packet Narrator mô phỏng theo quy tắc nghiệp vụ có trạng thái lỗi & chế độ thủ công.
