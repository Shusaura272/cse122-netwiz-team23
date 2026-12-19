# Báo cáo Khai báo Sử dụng Công cụ AI (AI Usage Disclosure)

> **Đề tài:** BTL-23 — NetWiz: Hệ thống hỗ trợ giảng dạy và học tập môn Mạng máy tính (CSE122)  
> **Nhóm thực hiện:** Vũ Minh Phương (SV1 — Nhóm trưởng), Lưu Quốc Đạt (SV2), Lê Quang Minh (SV3)

---

## 1. Công cụ AI đã sử dụng
- **Antigravity / Gemini AI Assistant:** Hỗ trợ thiết kế kiến trúc frontend nhiều trang, rà soát quy chuẩn HTML5/CSS3/Vanilla JS, sinh dữ liệu mẫu `db.json`, hỗ trợ chuyển đổi nội dung từ 5 chương giáo trình Mạng máy tính sang `js/data/`, và rà soát lỗi logic/UI.
- **Figma:** Hỗ trợ dựng wireframe, layout 25 màn hình và bảng thành phần thiết kế (`https://www.figma.com/design/K1d7Bd6cJjXd4xnqfUzBCg`).

---

## 2. Các Prompt chính đã sử dụng
1. **Prompt 1 (Công cụ tính Subnet 32-bit):** Thiết kế màn hình `student-network-calculation.html` với bộ tính IPv4/CIDR thời gian thực, hiển thị 32 bit nhị phân phân màu Network/Host, giải thích công thức từng bước và cho phép sinh viên nộp bài / sửa bài khi đang chờ chấm.
2. **Prompt 2 (Dữ liệu Mock API `db.json`):** Sinh dữ liệu chuẩn JSON Server gồm 12 thực thể (`users`, `courses`, `chapters`, `lessons`, `devices`, `protocols`, `topologies`, `exercises`, `submissions`, `feedbacks`, `notifications`, `aiTutorLogs`) đồng bộ với `js/seed-data.js`.
3. **Prompt 3 (AI-1 Packet Flow Narrator & Mô phỏng 14 bước):** Xây dựng mô phỏng luồng gói tin TCP/IP (HTTP, HTTPS, DNS, ICMP) dạng 2D SVG & 3D, bổ sung chế độ Thực hành Lab có câu hỏi cổng (gate questions) và tính năng AI-1 giải thích từng bước kèm lưu lịch sử vào `aiTutorLogs`.
4. **Prompt 4 (AI-2 Topology Advisor & Hoàn thiện CRUD):** Bổ sung luồng `AI-2 Topology Advisor` trong `js/modules/topology.js` theo đúng chuỗi `Input → Validation → Processing → Result → Explanation → Accept / Edit / Reject → Save` (kèm xử lý cảnh báo/lỗi và chế độ thủ công), đồng thời hoàn thiện CRUD cho `protocols`, `devices`, `chapters`, `courses`, `lessons` và `submissions`.

---

## 3. Phân tách phần AI sinh vs Phần nhóm tự chỉnh sửa

| Phần AI hỗ trợ sinh khung/mẫu | Phần nhóm tự chỉnh sửa & kiểm chứng |
|---|---|
| Sinh khung kiến trúc frontend nhiều trang, wireframe và layout 25 màn hình (Figma). | Tự đối chiếu yêu cầu BTL-23, tinh chỉnh UI/UX theo theme Midnight Cyber v2, chỉnh responsive mobile/tablet và rà soát vỡ layout từng màn hình. |
| Sinh dữ liệu mẫu `db.json` và `js/seed-data.js` cho 12 thực thể JSON Server. | Tự kiểm tra tính hợp lệ JSON, đồng bộ seed với `db.json`, bổ sung/sửa bản ghi để khớp luồng CRUD thật trên giao diện. |
| Chuyển nội dung 5 chương giáo trình sang `js/data/` và sinh ví dụ mẫu CRC/Checksum/Subnet. | Tự đối chiếu 5 file PDF giáo trình gốc, tự tính tay từng bước XOR và sửa lỗi CRC (`R = 1100` → `1011`), kiểm chứng Checksum `0110110101111011` và công thức IPv4/CIDR. |
| Sinh khung mô phỏng 14 bước TCP/IP, AI-1 Narrator và luồng AI-2 Topology Advisor. | Tự cài đặt thật AI-2 (validate, loading, cảnh báo độ tin cậy, Accept/Edit/Reject, lưu `aiTutorLogs`), sửa nhãn tầng `L7 L7` và kiểm thử từng bước mô phỏng. |
| Sinh mẫu form và thao tác CRUD cho các thực thể. | Tự bổ sung phần còn thiếu (trang `protocols`, nút Sửa cho `devices`/`chapters`/`courses`/`lessons`, sửa bài `pending`), validate inline và test trực tiếp trên trình duyệt. |
| Gợi ý rà soát lỗi logic/UI và hiệu ứng nền. | Tự gỡ hiệu ứng nặng gây giật/lag, gắn cache-bust `?v=7` → `?v=8` trên 25 file HTML, test đủ 25 màn hình ở Desktop `1440×900` & Mobile với 4 theme, không lỗi console. |

---

## 4. Danh sách lỗi thực tế từng gặp và cách khắc phục

| STT | Lỗi thực tế gặp phải | Nguyên nhân | Cách khắc phục đã áp dụng |
|---|---|---|---|
| 1 | **Sai kết quả bài toán CRC** (`R = 1100` thay vì `1011`) | AI tính nhầm phép chia XOR nhị phân khi tạo ví dụ mẫu cho `D = 10100101`, `G = 10011`. | Tự chia tay từng bước XOR kiểm chứng lại, sửa chuẩn thành `R = 1011` và kiểm chứng ví dụ Checksum = `0110110101111011`. |
| 2 | **Giật/lag giao diện khi cuộn trang** | Dùng hiệu ứng `backdrop-filter: blur()` và hiệu ứng nền canvas hạt nặng trên trình duyệt máy yếu. | Gỡ bỏ hoàn toàn `backdrop-filter` và nền hạt nặng, giữ màu nền rắn/gradient nhẹ của theme Midnight Cyber v2. |
| 3 | **Trình duyệt giữ cache cũ trên GitHub Pages** | Đẩy bản sửa CSS/JS lên nhưng GitHub Pages/browser vẫn tải bản cũ không có query string. | Gắn chuỗi cache-bust `?v=7` → `?v=8` trên toàn bộ thẻ `<link>` và `<script>` ở cả 25 file HTML. |
| 4 | **Tài liệu ghi có `AI-2` nhưng code chưa cài đặt** | Ban đầu mới cài `AI-1` ở `packet-sim.js`, còn `topology.js` chưa có giao diện tư vấn tô pô. | Xây dựng thật `AI-2 Topology Advisor` trong `js/modules/topology.js` với đủ bước validate, loading, cảnh báo độ tin cậy, giải thích và áp dụng lên canvas. |
| 5 | **Thiếu thao tác Sửa/CRUD một số thực thể** | `protocols` chưa có trang quản trị; `devices`, `chapters`, `courses`, `lessons` thiếu nút Sửa; `submissions` thiếu sửa bài `pending`. | Bổ sung đầy đủ form Thêm/Sửa/Đổi trạng thái trên `admin-device-config.html`, `teacher-exercise-build.html`, `student-network-calculation.html`. |
| 6 | **Lặp nhãn tầng `L7 L7` và vỡ chữ nút TOC** | Nhãn PDU gắn trùng tiền tố tầng khi hiển thị badge, và nút mục lục sidebar bị xuống dòng lệch. | Rà soát hàm format nhãn trong `packet-sim.js` và chỉnh CSS wrapping cho thanh chọn chế độ Lab / TOC. |

---

## 5. Phân biệt tính năng Mock vs Tính năng Thật

| Nhóm tính năng | Thực hiện **Thật** trên Frontend | Phần **Mock / Giả lập** |
|---|---|---|
| **Tính toán Subnet 32-bit** | Thuật toán bitwise 32-bit (`IP & Mask`, `Network \| Wildcard`, `2^(32-prefix)-2`), hiển thị 32 bit nhị phân chạy trực tiếp trong `subnet-calc.js`. | Không mock — tính toán hoàn toàn chính xác trên client. |
| **Mô phỏng Gói tin & Topology SVG** | Vẽ SVG tương tác, kéo thả tọa độ node, nối/xóa cáp, kiểm tra lỗi IP trùng/thiếu/cô lập, chế độ Lab có câu hỏi cổng. | Không mock — tương tác DOM/SVG chạy thật trên trình duyệt. |
| **Lưu trữ dữ liệu & CRUD** | Đầy đủ thao tác C/R/U/Đổi trạng thái, validate form inline, lọc/tìm kiếm, cập nhật UI tức thì. | Dùng **JSON Server (`localhost:3000`)** đọc `db.json` hoặc tự fallback sang **`LocalStorage`** khi chạy tĩnh trên GitHub Pages. |
| **AI-1 Narrator & AI-2 Topology Advisor** | Luồng UX đầy đủ (Input, Validation, Processing, cảnh báo độ tin cậy, Explanation, Accept/Edit/Reject, lưu log vào `aiTutorLogs`). | Sinh nội dung giải thích và bố cục tô pô bằng **bộ quy tắc nghiệp vụ mạng (rule-based)** trên client, không gọi API LLM trả phí. |
| **Xác thực & Phân quyền** | Chuyển vai trò, đăng nhập/đăng ký, khóa/mở tài khoản, màn hình 403/404. | Lưu phiên đăng nhập bằng `LocalStorage` (`netwiz_session_v1`), không có backend JWT/OAuth thật. |

---

## 6. Quy trình kiểm chứng sản phẩm của nhóm
1. **Kiểm tra cú pháp JavaScript & JSON:** Kiểm tra cú pháp toàn bộ file `.js` và kiểm tra tính hợp lệ JSON của `db.json` trước khi commit.
2. **Đối chiếu kiến thức giáo trình:** Soát lại các công thức IPv4/CIDR, quy tắc IP giữ nguyên / MAC đổi mới qua Router, giảm TTL `64 → 63`, số cổng TCP/UDP, phép chia CRC (`1011`) và Checksum (`0110110101111011`) với 5 file PDF giáo trình gốc.
3. **Kiểm thử trực tiếp trên trình duyệt (Desktop `1440×900` & Mobile):**
   - Kiểm tra 25 màn hình HTML không lỗi console, không vỡ layout, chuyển đổi mượt 4 theme (`midnight`, `fiber`, `matrix`, `light`).
   - Kiểm thử đầy đủ luồng AI-2 trên `student-topology-editor.html`, CRUD 4 thực thể trên `admin-device-config.html`, sửa `lessons` trên `teacher-exercise-build.html`, sửa bài `pending` trên `student-network-calculation.html` và trạng thái loading/empty/error trên `student-protocol-flashcards.html`.

---

## 7. Bài học rút ra khi sử dụng AI hỗ trợ học tập
- **Không tin tuyệt đối vào phép tính nhị phân của AI:** Luôn tự tính tay và kiểm chứng lại các ví dụ toán học (CRC, Checksum, Subnetting) vì mô hình ngôn ngữ dễ nhầm bit ở các bước trung gian.
- **Tài liệu và mã nguồn phải khớp 100%:** Không ghi tính năng vào tài liệu (như `AI-2`) nếu chưa cài đặt thật và kiểm thử trên giao diện.
- **Ưu tiên hiệu năng và khả năng đọc hiểu:** Yêu cầu AI viết mã Vanilla JS rõ ràng, không lạm dụng hiệu ứng nặng, để cả 3 thành viên đều nắm vững cấu trúc hàm và tự tin sửa code trực tiếp khi bảo vệ.
