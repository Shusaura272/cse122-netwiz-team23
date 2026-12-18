# Tài liệu Chuẩn bị Bảo vệ & Bản đồ Mã nguồn — NetWiz (BTL-23 CSE122)

Tài liệu này giúp cả 3 thành viên (Vũ Minh Phương, Lưu Quốc Đạt, Lê Quang Minh) nắm nhanh vị trí file/hàm để quay video OBS và trả lời/sửa code trực tiếp 5–10 phút trước giảng viên.

---

## 1. Bản đồ Mã nguồn (File → Hàm → Trách nhiệm)

| File | Hàm / Biến chính | Chức năng phụ trách |
|---|---|---|
| `js/api.js` | `NetWizAPI.getAll`, `getById`, `create`, `update`, `remove`, `resetDemoData`, `getMode` | Lớp giao tiếp dữ liệu: tự dò JSON Server `localhost:3000`, fallback tự động sang `LocalStorage` (`netwiz_db_v1`). |
| `js/seed-data.js` | `window.NETWIZ_SEED` | Dữ liệu khởi tạo 12 thực thể đồng bộ với `db.json`. |
| `js/main.js` | `NetWizUI.renderHeaderAndSidebar`, `icon`, `toast`, `renderLoading`, `renderError`, `statusBadge`, `escapeHtml`, `setTheme`, `renderThemePicker` | Topbar, Sidebar theo vai trò, hệ thống 4 theme (`midnight`, `fiber`, `matrix`, `light`), icon SVG và banner chế độ Lab. |
| `js/modules/lessons.js` | `NetWizLessons.initLessonsPage` | Hiển thị 25 bài học, 40 câu quiz, 5 bài lab từ `js/data/ch1-2.js`, `ch3-4.js`, `ch5.js`, `tlu-extras.js`. |
| `js/modules/packet-sim.js` | `NetWizPacketSim.initPacketSimulator`, `buildScenario`, `LAB_CONFIGS` | Mô phỏng 14 bước TCP/IP (HTTP/HTTPS/DNS/ICMP), 2D/3D, Lab mode có gate questions, **AI-1 Packet Flow Narrator**. |
| `js/modules/topology.js` | `NetWizTopology.initTopologyEditor`, `buildAiProposal`, `runAiAdvisor`, `validateTopology`, `renderCanvas` | Canvas SVG kéo–thả (`800×500`), nối/xóa cáp, kiểm tra lỗi IP/Hub/cô lập, **AI-2 Topology Advisor** và lưu nháp/lưu trữ. |
| `js/modules/subnet-calc.js` | `NetWizSubnet.initSubnetPage`, `calcSubnet`, `renderBitRow`, `renderSubmissions` | Tính Subnet 32-bit bằng phép toán bit, hiển thị 32 bit màu, nộp bài tập validate inline và **sửa bài khi `pending`**. |
| `js/modules/flashcards.js` | `NetWizFlashcards.initFlashcardsPage`, `loadProtocols`, `renderCard`, `startQuiz` | Lật thẻ 3D giao thức, lọc TCP/UDP/IP, bảng tra cứu, minigame 5 câu, đủ trạng thái `loading / empty / error`. |
| `js/modules/teacher-pages.js` | `initTeacherDashboard`, `initTeacherExerciseBuild`, `initTeacherGrading`, `initTeacherAnalysis` | Dashboard GV, CRUD bài tập (`exercises`) & bài giảng (`lessons`), chấm điểm `submissions`, phân tích tỷ lệ đạt. |
| `js/modules/admin-pages.js` | `initAdminDashboard`, `initAdminUsers`, `initAdminDeviceConfig` | Dashboard Admin, CRUD `users` + đóng vai tài khoản, CRUD 4 bảng `devices`, `chapters`, `courses`, `protocols`. |
| `js/modules/visitor-pages.js` | `initVisitorFeedback` | Gửi góp ý chủ đề mới (`feedbacks`) và xem danh sách góp ý đã tiếp nhận. |
| `css/style.css` & `css/responsive.css` | `:root`, `[data-theme="..."]`, `.card`, `.data-table`, `.grid-2/3/4`, `@media` | Hệ thống biến màu 4 theme, layout dashboard, component dùng chung và responsive mobile/tablet. |

---

## 2. Hướng dẫn 5 bài sửa code nhanh (5–10 phút) khi bảo vệ

### Bài 1: Thêm bộ lọc theo loại thiết bị (`admin-device-config.html` & `js/modules/admin-pages.js`)
1. Mở `pages/admin/admin-device-config.html`, trong `.card-header` của bảng **Danh sách Thiết bị Mẫu**, thêm thẻ `<select>`:
   ```html
   <select id="devTypeFilter" class="form-select" style="width:auto;">
     <option value="ALL">Tất cả loại</option>
     <option value="PC">PC</option>
     <option value="Switch">Switch</option>
     <option value="Router">Router</option>
     <option value="Hub">Hub</option>
     <option value="Server">Server</option>
   </select>
   ```
2. Mở `js/modules/admin-pages.js` trong `initAdminDeviceConfig()`:
   - Lấy `const devTypeFilter = document.getElementById("devTypeFilter");`.
   - Trong `renderDevices()`, sau khi `const all = await window.NetWizAPI.getAll("devices");`, lọc:
     ```js
     const tf = devTypeFilter ? devTypeFilter.value : "ALL";
     const list = tf === "ALL" ? all : all.filter((d) => d.type === tf);
     ```
   - Gắn sự kiện `devTypeFilter?.addEventListener("change", renderDevices);`.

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
Mẫu chuẩn đang dùng xuyên suốt dự án (`NetWizUI.renderLoading` & `NetWizUI.renderError`):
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

### Bài 5: Kiểm tra và chỉnh sửa responsive cho mobile
1. Mở DevTools (`F12`) → bấm **Toggle Device Toolbar** (`Ctrl + Shift + M`) → chọn `375×812` (iPhone) và `768×1024` (iPad).
2. Kiểm tra các điểm dễ tràn ngang:
   - Thanh `.toolbar`: đảm bảo có `flex-wrap: wrap;` và input không đặt `min-width` quá `320px`.
   - Bảng dữ liệu: luôn bọc trong `<div class="table-wrap">` (`overflow-x: auto;`).
   - Lưới `.grid-4`, `.grid-3`, `.grid-2`: trong `css/responsive.css` tại `@media (max-width: 768px)` gom về `grid-template-columns: 1fr;`.
   - Sidebar: ẩn mặc định trên mobile và bật qua nút `#sidebarToggleBtn` (`.sidebar.open`).
3. Sau khi sửa CSS/JS, tăng tham số `?v=8` (hoặc hard reload `Ctrl + Shift + R`) để trình duyệt nạp file mới nhất.
