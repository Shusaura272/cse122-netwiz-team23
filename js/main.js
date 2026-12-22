(function () {
  const SESSION_KEY = "netwiz_session_v1";
  const THEME_KEY = "netwiz_theme_v6";
  const VALID_THEMES = ["midnight", "fiber", "matrix", "light"];

  const ICONS = {
    network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    chart: '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>',
    next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    router: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6M10.01 18H10M15 10v4M17.84 7.17a4 4 0 0 0-5.66 0M20.66 4.34a8 8 0 0 0-11.31 0"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'
  };

  function icon(name, cls = "") {
    return `<svg class="svg-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.box}</svg>`;
  }

  function getRootPrefix() {
    return location.pathname.replace(/\\/g, "/").includes("/pages/") ? "../../" : "./";
  }

  const DEFAULT_USERS = {
    visitor: { id: 0, name: "Khách tham quan", email: "guest@netwiz.edu.vn", role: "visitor", avatar: "KH" },
    student: { id: 1, name: "Vũ Minh Phương", email: "phuong.vm@netwiz.edu.vn", role: "student", studentCode: "SV2024001", className: "CSE122-K66", avatar: "VP" },
    teacher: { id: 5, name: "TS. Phạm Đức Hùng", email: "hung.pd@netwiz.edu.vn", role: "teacher", studentCode: "GV001", className: "Bộ môn Mạng", avatar: "PH" },
    admin: { id: 7, name: "Quản trị viên Hệ thống", email: "admin@netwiz.edu.vn", role: "admin", studentCode: "ADM01", className: "Trung tâm CNTT", avatar: "AD" }
  };

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return DEFAULT_USERS.student;
  }

  function setCurrentUser(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return VALID_THEMES.includes(saved) ? saved : "midnight";
  }

  function setTheme(theme) {
    const next = VALID_THEMES.includes(theme) ? theme : "midnight";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.innerHTML = icon(next === "light" ? "moon" : "sun", "svg-ico-sm");
    document.dispatchEvent(new CustomEvent("netwiz:themechange", { detail: { theme: next } }));
  }

  function toggleTheme() {
    setTheme(getTheme() === "light" ? "midnight" : "light");
  }

  function toast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      container.setAttribute("role", "status");
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function getNavConfig(prefix) {
    return {
      visitor: [
        { href: `${prefix}index.html`, label: "Trang chủ", ico: "home" },
        { href: `${prefix}pages/student/student-lessons.html`, label: "Bài giảng 5 Chương", ico: "file" },
        { href: `${prefix}pages/visitor/visitor-packet-preview.html`, label: "Mô phỏng mẫu", ico: "activity" },
        { href: `${prefix}pages/visitor/visitor-topic-feedback.html`, label: "Góp ý chủ đề", ico: "message" }
      ],
      student: [
        { href: `${prefix}pages/student/student-dashboard.html`, label: "Bảng điều khiển SV", ico: "dashboard" },
        { href: `${prefix}pages/student/student-lessons.html`, label: "Bài giảng 5 Chương", ico: "file" },
        { href: `${prefix}pages/student/student-packet-sim.html`, label: "Mô phỏng Gói tin", ico: "activity" },
        { href: `${prefix}pages/student/student-topology-editor.html`, label: "Topology Editor", ico: "network" },
        { href: `${prefix}pages/student/student-network-calculation.html`, label: "Tính toán Subnet", ico: "calc" },
        { href: `${prefix}pages/student/student-protocol-flashcards.html`, label: "Thẻ Giao thức", ico: "book" }
      ],
      teacher: [
        { href: `${prefix}pages/teacher/teacher-dashboard.html`, label: "Bảng điều khiển GV", ico: "dashboard" },
        { href: `${prefix}pages/teacher/teacher-topology-builder.html`, label: "Xây tô pô mẫu", ico: "network" },
        { href: `${prefix}pages/teacher/teacher-exercise-build.html`, label: "Bài tập & Bài giảng", ico: "file" },
        { href: `${prefix}pages/teacher/teacher-grading.html`, label: "Chấm bài", ico: "check" },
        { href: `${prefix}pages/teacher/teacher-class-analysis.html`, label: "Phân tích lớp", ico: "chart" }
      ],
      admin: [
        { href: `${prefix}pages/admin/admin-dashboard.html`, label: "Bảng điều khiển Admin", ico: "shield" },
        { href: `${prefix}pages/admin/admin-user-management.html`, label: "Quản lý người dùng", ico: "users" },
        { href: `${prefix}pages/admin/admin-device-config.html`, label: "Thiết bị & Chương trình", ico: "cpu" }
      ],
      shared: [
        { href: `${prefix}pages/shared/profile.html`, label: "Hồ sơ cá nhân", ico: "user" },
        { href: `${prefix}pages/shared/notifications.html`, label: "Thông báo", ico: "bell" },
        { href: `${prefix}pages/shared/settings.html`, label: "Cài đặt", ico: "settings" },
        { href: `${prefix}pages/shared/login.html`, label: "Đăng nhập / Đổi TK", ico: "key" }
      ]
    };
  }

  function renderHeaderAndSidebar(options = {}) {
    setTheme(getTheme());
    const prefix = getRootPrefix();
    const user = getCurrentUser();
    const role = options.activeRole || user.role || "student";
    const nav = getNavConfig(prefix);
    const currentFile = location.pathname.replace(/\\/g, "/").split("/").pop() || "index.html";

    const topbarEl = document.getElementById("appTopbar");
    if (topbarEl) {
      const quickLinks = nav[role] || nav.visitor;
      topbarEl.innerHTML = `
        <div class="topbar-left">
          ${document.getElementById("appSidebar") ? `<button class="icon-btn menu-toggle" id="sidebarToggleBtn" aria-label="Mở menu">${icon("menu")}</button>` : ""}
          <a class="brand" href="${prefix}index.html">
            <span class="brand-icon">${icon("network")}</span>
            <span>NetWiz</span>
            <span class="brand-tag">CSE122</span>
          </a>
        </div>
        <nav class="topbar-nav" aria-label="Điều hướng chính">
          ${quickLinks.slice(0, 4).map((item) => {
            const fname = item.href.split("/").pop();
            return `<a href="${item.href}" class="${fname === currentFile ? "active" : ""}">${item.label}</a>`;
          }).join("")}
        </nav>
        <div class="topbar-right">
          <div class="role-switcher">
            <label for="roleSwitchSelect">Vai trò:</label>
            <select id="roleSwitchSelect">
              <option value="visitor" ${role === "visitor" ? "selected" : ""}>Khách</option>
              <option value="student" ${role === "student" ? "selected" : ""}>Sinh viên</option>
              <option value="teacher" ${role === "teacher" ? "selected" : ""}>Giảng viên</option>
              <option value="admin" ${role === "admin" ? "selected" : ""}>Quản trị viên</option>
            </select>
          </div>
          <button class="icon-btn" id="themeToggleBtn" title="Chuyển chế độ Tối (v2) / Sáng" aria-label="Chuyển giao diện">${icon(getTheme() === "light" ? "moon" : "sun", "svg-ico-sm")}</button>
          <a class="icon-btn" href="${prefix}pages/shared/notifications.html" title="Thông báo" aria-label="Thông báo">${icon("bell", "svg-ico-sm")}<span class="notif-dot"></span></a>
          <a class="btn btn-sm btn-secondary" href="${prefix}pages/shared/profile.html">${user.avatar || "NW"}</a>
        </div>
      `;

      document.getElementById("roleSwitchSelect")?.addEventListener("change", (e) => {
        const newRole = e.target.value;
        setCurrentUser(DEFAULT_USERS[newRole]);
        const targets = {
          visitor: `${prefix}index.html`,
          student: `${prefix}pages/student/student-dashboard.html`,
          teacher: `${prefix}pages/teacher/teacher-dashboard.html`,
          admin: `${prefix}pages/admin/admin-dashboard.html`
        };
        location.href = targets[newRole];
      });
      document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    }

    const sidebarEl = document.getElementById("appSidebar");
    if (sidebarEl) {
      const groupTitle = {
        visitor: "Khách tham quan",
        student: "Không gian Sinh viên",
        teacher: "Không gian Giảng viên",
        admin: "Quản trị Hệ thống"
      }[role] || "Điều hướng";

      const renderGroup = (title, items) => `
        <div>
          <div class="sidebar-group-title">${title}</div>
          <div class="sidebar-links">
            ${items.map((item) => {
              const fname = item.href.split("/").pop();
              return `<a class="sidebar-link ${fname === currentFile ? "active" : ""}" href="${item.href}">${icon(item.ico, "svg-ico-sm")}<span>${item.label}</span></a>`;
            }).join("")}
          </div>
        </div>
      `;

      sidebarEl.innerHTML =
        renderGroup(groupTitle, nav[role] || nav.student) +
        (role !== "visitor" ? renderGroup("Khách & Xem trước", nav.visitor) : "") +
        renderGroup("Tài khoản & Hệ thống", nav.shared);

      document.getElementById("sidebarToggleBtn")?.addEventListener("click", () => sidebarEl.classList.toggle("open"));
    }
  }

  function renderLoading(el, text = "Đang tải dữ liệu...") {
    if (el) el.innerHTML = `<div class="state-box"><div class="spinner"></div><div class="text-sm">${text}</div></div>`;
  }

  function renderError(el, onRetry, text = "Không thể tải dữ liệu. Vui lòng thử lại.") {
    if (!el) return;
    el.innerHTML = `<div class="alert alert-danger flex justify-between items-center flex-wrap gap-2"><span>${text}</span><button type="button" class="btn btn-danger btn-sm" data-retry-btn>Thử lại</button></div>`;
    el.querySelector("[data-retry-btn]")?.addEventListener("click", onRetry);
  }

  function formatDate(iso) {
    if (!iso) return "-";
    try {
      return new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso;
    }
  }

  function statusBadge(status) {
    const map = {
      active: ["Hoạt động", "badge-success"],
      published: ["Đã xuất bản", "badge-success"],
      disabled: ["Vô hiệu hóa", "badge-danger"],
      pending: ["Đang chờ", "badge-warning"],
      passed: ["Đạt", "badge-success"],
      failed: ["Chưa đạt", "badge-danger"],
      saved: ["Đã lưu", "badge-success"],
      draft: ["Lưu nháp", "badge-warning"],
      reviewed: ["Đã tiếp nhận", "badge-primary"],
      archived: ["Lưu trữ", "badge-neutral"],
      closed: ["Đã đóng", "badge-neutral"]
    };
    const [label, cls] = map[status] || [status || "Khác", "badge-neutral"];
    return `<span class="badge ${cls}">${label}</span>`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.NetWizUI = {
    renderHeaderAndSidebar,
    renderThemePicker: (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const cur = getTheme();
      const list = [
        { k: "midnight", name: "Midnight Cyber (v2)", desc: "Xanh navy sâu · Cyan phát sáng", sw: "linear-gradient(135deg,#0ea5e9,#2563eb)" },
        { k: "fiber", name: "Fiber Violet", desc: "Tím quang học · Xanh lam", sw: "linear-gradient(135deg,#8b5cf6,#3b82f6)" },
        { k: "matrix", name: "Matrix Emerald", desc: "Xanh ngọc lục bảo · Terminal", sw: "linear-gradient(135deg,#10b981,#0d9488)" },
        { k: "light", name: "Academic Light", desc: "Nền sáng dịu cho đọc dài", sw: "linear-gradient(135deg,#e0f2fe,#2563eb)" }
      ];
      el.innerHTML = `<div class="grid-4">${list.map((t) => `
        <button type="button" class="card card-interactive text-left" data-picktheme="${t.k}" style="cursor:pointer;padding:14px;border-color:${cur === t.k ? "var(--primary)" : "var(--border)"};">
          <div style="height:28px;border-radius:7px;background:${t.sw};margin-bottom:8px;"></div>
          <div class="fw-bold text-sm" style="color:var(--text);">${t.name}</div>
          <div class="text-sm text-muted" style="font-size:0.76rem;">${t.desc}</div>
        </button>`).join("")}</div>`;
      el.querySelectorAll("[data-picktheme]").forEach((b) => {
        b.addEventListener("click", () => {
          setTheme(b.dataset.picktheme);
          window.NetWizUI.renderThemePicker(id);
        });
      });
    },
    getTheme,
    setTheme,
    toggleTheme,
    getCurrentUser,
    setCurrentUser,
    DEFAULT_USERS,
    toast,
    renderLoading,
    renderError,
    formatDate,
    statusBadge,
    escapeHtml,
    getRootPrefix,
    icon
  };

  const LAB_BANNERS = {
    ch2: { chap: 2, title: "Lab Chương 2: Luyện Giao thức & Số cổng", desc: "Lật ôn 8+ thẻ TCP/UDP rồi hoàn thành Minigame đố nhanh đạt từ 4/5 điểm trở lên." },
    ch4: { chap: 4, title: "Lab Chương 4: Chia Subnet 32-bit", desc: "Kiểm chứng 192.168.10.45/26, 172.16.45.130/25, 10.0.0.5/30 và nộp hoàn chỉnh 1 bài tập tính toán." },
    ch5: { chap: 5, title: "Lab Chương 5: Thiết kế mạng 8 PC + 1 Server", desc: "Kéo thả Router + Switch + Server + PC, nối dây, cấu hình IP nhất quán, bấm Kiểm tra lỗi (0 lỗi) và Lưu sơ đồ." }
  };
  document.addEventListener("DOMContentLoaded", () => {
    const lk = new URLSearchParams(location.search).get("lab");
    const info = LAB_BANNERS[lk];
    const header = document.querySelector(".main-content .page-header");
    if (!info || !header) return;
    const bar = document.createElement("div");
    bar.className = "lab-context-banner mb-3";
    bar.innerHTML = `<div><span class="badge badge-primary mr-1">Chế độ Lab</span> <strong>${info.title}:</strong> <span class="text-muted">${info.desc}</span></div><div class="flex gap-2"><a class="btn btn-secondary btn-sm" href="student-lessons.html?chapter=${info.chap}&tab=lab">Phiếu Lab</a><a class="btn btn-primary btn-sm" href="student-lessons.html?chapter=${info.chap}&tab=quiz">Làm Quiz →</a></div>`;
    header.insertAdjacentElement("afterend", bar);
  });
})();
