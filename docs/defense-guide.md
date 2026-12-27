# Tài liệu Chuẩn bị Bảo vệ & Bản đồ Mã nguồn — NetWiz (BTL-23 CSE122 · v6.3.1)

Tài liệu này giúp cả 3 thành viên **Nhóm Zero** (Vũ Minh Phương — `2551271201`, Lưu Quốc Đạt — `2551271131`, Lê Quang Minh — `2551271182`) nắm nhanh vị trí file/hàm để quay video OBS và trả lời/sửa code trực tiếp 5–10 phút trước giảng viên.

---

## 1. Bản đồ Mã nguồn đầy đủ (File → Hàm → Trách nhiệm)

| File | Hàm / Biến chính | Chức năng phụ trách |
|---|---|---|
| `js/api.js` | `NetWizAPI.getAll(entity, queryParams)`, `getById`, `create`, `update`, `remove`, `fetchWithRetry`, `resetDemoData`, `getMode` | Lớp giao tiếp dữ liệu: tự dò JSON Server `localhost:3000` (kèm `fetchWithRetry` tự thử lại khi lỗi mạng/5xx và `URLSearchParams`), fallback tự động sang `LocalStorage` (`netwiz_db_v1`). |
| `js/seed-data.js` | `window.NETWIZ_SEED` | Dữ liệu khởi tạo 12 thực thể đồng bộ với `db.json`. |
| `js/main.js` | `NetWizUI.renderHeaderAndSidebar`, `icon`, `toast`, `renderLoading`, `renderError`, `statusBadge`, `escapeHtml`, `setTheme`, `renderThemePicker` | Topbar, Sidebar theo vai trò, 4 theme (`midnight`, `fiber`, `matrix`, `light`), icon SVG, chống XSS (`escapeHtml`), và A11y `role="status"` + `aria-live="polite"` cho toast. |
| `js/components.js` | `NetWizComponents.SkeletonRows`, `PaginationBar`, `EmptyState` | Tập hợp UI Component thuần tái sử dụng theo tư duy *Props xuống – Event lên* (Bonus Chương 9). |
| `js/modules/lessons.js` | `NetWizLessons.initLessonsPage` | Hiển thị 25 bài học, 40 câu quiz (đã kiểm chứng CRC `1011`, Checksum `0110110101111011`), 5 bài lab từ `js/data/ch1-2.js`, `ch3-4.js`, `ch5.js`, `tlu-extras.js`. |
| `js/modules/packet-sim.js` | `NetWizPacketSim.initPacketSimulator`, `buildScenario`, `LAB_CONFIGS` | Mô phỏng 14 bước TCP/IP (HTTP/HTTPS/DNS/ICMP), 2D/3D, Lab mode có câu hỏi cổng (gate questions), **AI-1 Packet Flow Narrator** lưu `aiTutorLogs`. |
| `js/modules/topology.js` | `initTopologyEditor`, `buildAiProposal`, `runAiAdvisor`, `validateTopology`, `findShortestPath`, `evaluateTopologyPacket`, `runPacketSim`, `set3dMode`, `buildDeviceMesh3d`, `rebuild3dTopology` | Canvas SVG kéo–thả (`800×500`), nối/xóa cáp, kiểm tra lỗi, **AI-2 Topology Advisor** (có log cả `accept`/`reject`/`report`), **chạy gói tin trực tiếp trên sơ đồ tự vẽ** (BFS + dừng báo đỏ `LỖI` tại đúng thiết bị sai, `hopDuration = 520`ms) và nút **Xem 3D / Về 2D** bằng Three.js render-on-demand. |
| `js/modules/student-dashboard.js` | `NetWizStudentDash.initStudentDashboard` | Dashboard SV dùng `Promise.all`, chuẩn hóa điểm trung bình về thang `/10` theo điểm tối đa của từng bài tập, đồng bộ tiến độ 5 chương. |
| `js/modules/subnet-calc.js` | `NetWizSubnet.initSubnetPage`, `calcSubnet`, `renderBitRow`, `renderSubmissions` | Tính Subnet 32-bit bằng phép toán bit, 3 nút chọn nhanh ví dụ (`/24`, `/26`, `/30`), nộp bài validate inline, **sửa bài khi `pending`**, khóa nút submit trong `try/catch/finally` chống bấm đúp. |
| `js/modules/flashcards.js` | `NetWizFlashcards.initFlashcardsPage`, `loadProtocols`, `renderCard`, `startQuiz` | Lật thẻ 3D giao thức đọc từ API (`protocols` active), lọc TCP/UDP/IP, bảng tra cứu, minigame 5 câu, đủ trạng thái `loading / empty / error`. |
| `js/modules/teacher-pages.js` | `initTeacherDashboard`, `initTeacherExerciseBuild`, `initTeacherGrading`, `initTeacherAnalysis` | Dashboard GV, CRUD bài tập & bài giảng (có `try/catch/finally` + đồng bộ bộ lọc lên URL bằng `URLSearchParams` & `history.replaceState`), chấm điểm `submissions` (đủ `loading/error retry`), phân tích lớp (chuẩn hóa thang `/10`). |
| `js/modules/admin-pages.js` | `initAdminDashboard`, `initAdminUsers`, `initAdminDeviceConfig` | Dashboard Admin; Quản lý người dùng có **Skeleton Loading + Phân trang (`PAGE_SIZE = 5`) + đồng bộ `?q=&role=&page=` bằng `URLSearchParams`** + đóng vai tài khoản; CRUD 4 bảng `devices` (có sẵn lọc `#devTypeFilter`), `chapters`, `courses`, `protocols`. |
| `js/modules/visitor-pages.js` | `initVisitorFeedback` | Gửi góp ý chủ đề (`feedbacks`), lọc danh mục, đủ trạng thái `loading / empty / error (+ nút Thử lại)`. |
| `css/style.css` & `css/responsive.css` | `:root`, `[data-theme="..."]`, `.skeleton-line`, `@keyframes nw-shimmer`, `:focus-visible`, `.pagination-bar`, `.grid-2/3/4`, `@media` | Biến màu 4 theme, hiệu ứng Skeleton shimmer thuần CSS (0 `backdrop-filter`), A11y focus-visible, layout dashboard & responsive mobile/tablet. |

---

## 2. Câu trả lời nhanh 10 giây cho phần Bonus (Chương 7–8–9) & Nâng cao

- **Chương 7 (`async/await`, `Promise.all`, `finally`):** *"Em dùng `async/await` và `Promise.all` để tải dữ liệu song song không làm đơ giao diện; bọc `try/catch/finally` để luôn mở lại nút submit chống bấm đúp."*
- **Chương 8 (`fetchWithRetry`, `URLSearchParams`, Skeleton, Pagination):** *"Em nâng cấp `js/api.js` có `fetchWithRetry` tự thử lại khi lỗi mạng; dùng Skeleton Loading bằng CSS thuần lúc tải bảng; chia trang bằng `.slice()` (5 dòng/trang) và lưu bộ lọc/trang hiện tại lên URL bằng `URLSearchParams` nên bấm F5 không mất lọc."*
- **Chương 9 (Component Thinking, A11y, Security):** *"Em tách các thành phần dùng lại vào `js/components.js` theo nguyên tắc Props xuống – Event lên; chống XSS bằng `escapeHtml`; tối ưu bàn phím bằng `:focus-visible` và `aria-live=\"polite\"` cho thông báo."*
- **Chạy gói tin 2D/3D trên Topology (`TASK-15`):** *"Em coi các thiết bị (`nodes`) và dây cáp (`links`) như đồ thị rồi dùng BFS tìm đường từ Nguồn sang Đích; gặp thiếu/trùng IP, đứt dây hay khác mạng `/24` thiếu Router thì dừng báo đỏ đúng thiết bị lỗi để SV sửa, và có nút Xem 3D bằng Three.js render theo yêu cầu nên không bị lag."*

---

## 3. Hướng dẫn 5 bài sửa code nhanh (5–10 phút) khi bảo vệ

### Bài 1: Thêm bộ lọc trạng thái cho bảng Giao thức (`admin-device-config.html` & `js/modules/admin-pages.js`)
*(Lưu ý: Bảng Thiết bị Mẫu đã có sẵn bộ lọc loại `#devTypeFilter`; nếu thầy yêu cầu thêm bộ lọc mới cho bảng khác, làm tương tự như sau):*
1. Mở `pages/admin/admin-device-config.html`, trong `.card-header` của bảng **Quản lý Giao thức**, thêm thẻ `<select>`:
   ```html
   <select id="protoStatusFilter" class="form-select" style="width:auto;">
     <option value="ALL">Tất cả trạng thái</option>
     <option value="active">Đang hoạt động</option>
     <option value="disabled">Vô hiệu hóa</option>
   </select>
   ```
2. Mở `js/modules/admin-pages.js` trong `initAdminDeviceConfig()`:
   - Lấy `const protoStatusFilter = document.getElementById("protoStatusFilter");`.
   - Trong `renderProtocols()`, sau khi `const all = await window.NetWizAPI.getAll("protocols");`, lọc:
     ```js
     const sf = protoStatusFilter ? protoStatusFilter.value : "ALL";
     const list = sf === "ALL" ? all : all.filter((p) => (p.status || "active") === sf);
     ```
   - Gắn sự kiện `protoStatusFilter?.addEventListener("change", renderProtocols);`.

---

### Bài 2: Chuyển giao diện bảng (`table`) sang dạng thẻ (`card`)
Ví dụ chuyển bảng `Danh sách Thiết bị Mẫu` hoặc `Bảng tra cứu Giao thức` sang dạng lưới thẻ:
1. Trong file HTML, thay `<div class="table-wrap"><table class="data-table">...</table></div>` bằng:
   ```html
   <div id="deviceCardGrid" class="grid-3"></div>
   ```
2. Trong hàm `renderDevices()` của JS, đổi chuỗi `<tr>...</tr>` thành:
   ```js
   gridEl.innerHTML = list.map((d) => `
     <div class="card">
       <div class="flex justify-between items-center mb-2">
         <strong>${window.NetWizUI.escapeHtml(d.name)}</strong>
         <span class="badge badge-primary">${window.NetWizUI.escapeHtml(d.type)}</span>
       </div>
       <div class="text-sm text-muted mb-2">${window.NetWizUI.escapeHtml(d.layer)} · ${d.ports} cổng</div>
       <div class="mono text-sm mb-3">IP: ${window.NetWizUI.escapeHtml(d.defaultIp || "Không có")}</div>
       <div class="flex justify-between items-center">
         ${window.NetWizUI.statusBadge(d.status)}
         <button type="button" class="btn btn-secondary btn-sm" data-dev-edit="${d.id}">Sửa</button>
       </div>
     </div>
   `).join("");
   ```
3. Giữ nguyên phần gắn `querySelectorAll("[data-dev-edit]")` trên `gridEl` để nút Sửa vẫn hoạt động.

---

### Bài 3: Thêm một trường dữ liệu mới vào form + validate
Ví dụ thêm trường **Băng thông (Mbps)** (`devSpeed`) vào form thiết bị mẫu:
1. Trong `pages/admin/admin-device-config.html`, thêm một `.form-group`:
   ```html
   <div class="form-group">
     <label class="form-label" for="devSpeed">Tốc độ cổng (Mbps)</label>
     <input id="devSpeed" type="number" class="form-control" value="1000" min="10" max="100000" />
   </div>
   ```
2. Trong `js/modules/admin-pages.js`, tại handler `devForm.addEventListener("submit", ...)`:
   ```js
   const speedMbps = Number(document.getElementById("devSpeed").value);
   if (isNaN(speedMbps) || speedMbps < 10) {
     window.NetWizUI.toast("Tốc độ cổng phải từ 10 Mbps trở lên!", "warning");
     return;
   }
   ```
3. Đưa `speedMbps` vào object gửi lên `NetWizAPI.create("devices", { ..., speedMbps })` và `NetWizAPI.update(...)`, rồi hiển thị thêm ở bảng.

---

### Bài 4: Xử lý khi API trả về mảng rỗng hoặc lỗi mạng
Mẫu chuẩn đang dùng xuyên suốt dự án (`NetWizUI.renderLoading` / `NetWizComponents.SkeletonRows` & `NetWizUI.renderError`):
```js
async function loadData() {
  window.NetWizUI.renderLoading(containerEl, "Đang tải dữ liệu...");
  try {
    const list = await window.NetWizAPI.getAll("protocols");
    if (!list.length) {
      containerEl.innerHTML = `<div class="state-box">Chưa có dữ liệu nào để hiển thị.</div>`;
      return;
    }
    renderList(list);
  } catch {
    window.NetWizUI.renderError(containerEl, loadData, "Mất kết nối máy chủ. Vui lòng thử lại.");
  }
}
```
- Để test nhanh trạng thái lỗi khi demo: tạm ném `throw new Error("Mock network error");` ngay trước `getAll(...)` để giảng viên thấy khung báo lỗi + nút **Thử lại** hoạt động.

---

### Bài 5: Kiểm tra Responsive & Quy trình Commit nhanh khi sửa live
1. Mở DevTools (`F12`) → bấm **Toggle Device Toolbar** (`Ctrl + Shift + M`) → chọn `375×812` (iPhone) và `768×1024` (iPad).
2. Kiểm tra: `.toolbar` có `flex-wrap: wrap;`, bảng bọc trong `.table-wrap`, `.grid-4/.grid-3/.grid-2` gom về 1 cột ở `@media (max-width: 768px)` trong `css/responsive.css`, sidebar bật qua `#sidebarToggleBtn`.
3. Mẹo chỉnh nhanh trên Topology Editor: tìm `const hopDuration = 520;` trong `js/modules/topology.js` để tăng/giảm tốc độ chạy gói tin.
4. Quy trình commit & push ngay sau khi sửa live:
   ```bash
   git status
   git add <duong-dan-file-vua-sua>
   git commit -m "fix: mo ta ngan gon thay doi vua sua"
   git push origin <ten-nhanh>
   ```
