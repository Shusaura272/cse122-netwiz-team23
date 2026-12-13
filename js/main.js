/* ==========================================================================
   NetWiz — Shared App Shell, Navigation, Role Switcher, Auth, Theme & Toast
   ========================================================================== */
(function () {
  const SESSION_KEY = "netwiz_session_v1";
  const THEME_KEY = "netwiz_theme_v1";

  function getRootPrefix() {
    // Detect depth based on /pages/<folder>/file.html vs /index.html
    const path = location.pathname.replace(/\\/g, "/");
    if (path.includes("/pages/")) return "../../";
    return "./";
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

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function toast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function getNavConfig(prefix) {
    return {
      visitor: [
        { href: `${prefix}index.html`, label: "Trang chủ", ico: "🏠" },
        { href: `${prefix}pages/visitor/visitor-packet-preview.html`, label: "Mô phỏng mẫu", ico: "📦" },
        { href: `${prefix}pages/visitor/visitor-topic-feedback.html`, label: "Góp ý chủ đề", ico: "💬" }
      ],
      student: [
        { href: `${prefix}pages/student/student-dashboard.html`, label: "Bảng điều khiển SV", ico: "📊" },
        { href: `${prefix}pages/student/student-packet-sim.html`, label: "Mô phỏng Gói tin", ico: "🚀" },
        { href: `${prefix}pages/student/student-topology-editor.html`, label: "Topology Editor", ico: "🕸️" },
        { href: `${prefix}pages/student/student-network-calculation.html`, label: "Tính toán Subnet", ico: "🧮" },
        { href: `${prefix}pages/student/student-protocol-flashcards.html`, label: "Thẻ Giao thức", ico: "🃏" }
      ],
      teacher: [
        { href: `${prefix}pages/teacher/teacher-dashboard.html`, label: "Bảng điều khiển GV", ico: "🎓" },
        { href: `${prefix}pages/teacher/teacher-topology-builder.html`, label: "Xây tô pô mẫu", ico: "🛠️" },
        { href: `${prefix}pages/teacher/teacher-exercise-build.html`, label: "Xây bài tập", ico: "📝" },
        { href: `${prefix}pages/teacher/teacher-grading.html`, label: "Chấm bài", ico: "✅" },
        { href: `${prefix}pages/teacher/teacher-class-analysis.html`, label: "Phân tích lớp", ico: "📈" }
      ],
      admin: [
        { href: `${prefix}pages/admin/admin-dashboard.html`, label: "Bảng điều khiển Admin", ico: "🛡️" },
        { href: `${prefix}pages/admin/admin-user-management.html`, label: "Quản lý người dùng", ico: "👥" },
        { href: `${prefix}pages/admin/admin-device-config.html`, label: "Thiết bị & Chương trình", ico: "⚙️" }
      ],
      shared: [
        { href: `${prefix}pages/shared/profile.html`, label: "Hồ sơ cá nhân", ico: "👤" },
        { href: `${prefix}pages/shared/notifications.html`, label: "Thông báo", ico: "🔔" },
        { href: `${prefix}pages/shared/settings.html`, label: "Cài đặt", ico: "🔧" },
        { href: `${prefix}pages/shared/login.html`, label: "Đăng nhập / Đổi TK", ico: "🔑" }
      ]
    };
  }

  function renderHeaderAndSidebar(options = {}) {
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
          ${document.getElementById("appSidebar") ? `<button class="icon-btn menu-toggle" id="sidebarToggleBtn" aria-label="Mở menu">☰</button>` : ""}
          <a class="brand" href="${prefix}index.html">
            <span class="brand-icon">NW</span>
            <span>NetWiz</span>
            <span class="brand-tag">CSE122</span>
          </a>
        </div>
        <nav class="topbar-nav" aria-label="Điều hướng nhanh">
          ${quickLinks.slice(0, 4).map(item => {
            const fname = item.href.split("/").pop();
            return `<a href="${item.href}" class="${fname === currentFile ? "active" : ""}">${item.label}</a>`;
          }).join("")}
        </nav>
        <div class="topbar-right">
          <div class="role-switcher" title="Chuyển nhanh vai trò để kiểm thử các màn hình">
            <label for="roleSwitchSelect">Vai trò:</label>
            <select id="roleSwitchSelect">
              <option value="visitor" ${role === "visitor" ? "selected" : ""}>Khách</option>
              <option value="student" ${role === "student" ? "selected" : ""}>Sinh viên</option>
              <option value="teacher" ${role === "teacher" ? "selected" : ""}>Giảng viên</option>
              <option value="admin" ${role === "admin" ? "selected" : ""}>Quản trị viên</option>
            </select>
          </div>
          <a class="icon-btn" href="${prefix}pages/shared/notifications.html" title="Thông báo" aria-label="Thông báo">
            🔔<span class="notif-dot"></span>
          </a>
          <button class="icon-btn" id="themeToggleBtn" title="Đổi giao diện Sáng / Tối" aria-label="Đổi chế độ màu">🌙</button>
          <a class="btn btn-sm btn-secondary" href="${prefix}pages/shared/profile.html">${user.avatar || "NW"}</a>
        </div>
      `;

      const select = document.getElementById("roleSwitchSelect");
      if (select) {
        select.addEventListener("change", (e) => {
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
      }

      const themeBtn = document.getElementById("themeToggleBtn");
      if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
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
            ${items.map(item => {
              const fname = item.href.split("/").pop();
              return `<a class="sidebar-link ${fname === currentFile ? "active" : ""}" href="${item.href}">
                <span class="nav-ico">${item.ico}</span>
                <span>${item.label}</span>
              </a>`;
            }).join("")}
          </div>
        </div>
      `;

      sidebarEl.innerHTML =
        renderGroup(groupTitle, nav[role] || nav.student) +
        (role !== "visitor" ? renderGroup("Khách & Xem trước", nav.visitor) : "") +
        renderGroup("Tài khoản & Hệ thống", nav.shared);

      const toggleBtn = document.getElementById("sidebarToggleBtn");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => sidebarEl.classList.toggle("open"));
      }
    }

    initTheme();
  }

  function formatDate(iso) {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso;
    }
  }

  function statusBadge(status) {
    const map = {
      active: ["Hoạt động", "badge-success"],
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
    getCurrentUser,
    setCurrentUser,
    DEFAULT_USERS,
    toast,
    formatDate,
    statusBadge,
    escapeHtml,
    getRootPrefix
  };
})();
