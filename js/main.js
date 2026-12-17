(function () {
  const SESSION_KEY = "netwiz_session_v1";
  const THEME_KEY = "netwiz_lab_theme";
  const FX_KEY = "netwiz_fx_enabled";
  const THEMES = ["midnight", "fiber", "matrix", "light"];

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
    palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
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
    arrowRight: '<line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'
  };

  function icon(name, cls = "") {
    const body = ICONS[name] || ICONS.box;
    return `<svg class="svg-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function getRootPrefix() {
    const path = location.pathname.replace(/\\/g, "/");
    return path.includes("/pages/") ? "../../" : "./";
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

  function getLabTheme() {
    return localStorage.getItem(THEME_KEY) || "midnight";
  }

  function setLabTheme(theme) {
    const next = THEMES.includes(theme) ? theme : "midnight";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    document.dispatchEvent(new CustomEvent("netwiz:themechange", { detail: { theme: next } }));
    document.querySelectorAll("[data-set-theme]").forEach((el) => {
      el.classList.toggle("active", el.dataset.setTheme === next);
    });
  }

  function cycleTheme() {
    const cur = getLabTheme();
    const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
    setLabTheme(next);
    const names = { midnight: "NOC Midnight", fiber: "Fiber Optic", matrix: "Emerald Matrix", light: "Classroom Light" };
    toast(`Đã chuyển sang không gian ${names[next]}`, "info");
  }

  function isFxEnabled() {
    const raw = localStorage.getItem(FX_KEY);
    return raw === null ? true : raw === "true";
  }

  let fxRaf = null;
  let cachedParticleColor = "56, 189, 248";

  function refreshParticleColor() {
    cachedParticleColor = getComputedStyle(document.documentElement).getPropertyValue("--particle-color").trim() || "56, 189, 248";
  }

  document.addEventListener("netwiz:themechange", refreshParticleColor);

  function startSignalCanvas() {
    let canvas = document.getElementById("net-signal-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "net-signal-canvas";
      document.body.prepend(canvas);
    }
    const has3D = !!document.getElementById("packetSimMount") || !!document.getElementById("visitorPacketMount");
    const enabled = isFxEnabled() && !has3D;
    canvas.style.display = enabled ? "block" : "none";
    const btn = document.getElementById("fxToggleBtn");
    if (btn) btn.classList.toggle("is-off", !isFxEnabled());

    if (fxRaf) {
      cancelAnimationFrame(fxRaf);
      fxRaf = null;
    }
    if (!enabled) return;

    refreshParticleColor();
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(26, Math.max(14, Math.floor(window.innerWidth / 64)));
    const maxDistSq = 135 * 135;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1.5 + Math.random() * 1.4
    }));

    let lastTick = 0;
    function frame(now) {
      fxRaf = requestAnimationFrame(frame);
      if (document.hidden || now - lastTick < 33) return;
      lastTick = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const col = cachedParticleColor;
      ctx.fillStyle = `rgba(${col}, 0.42)`;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${col}, ${(1 - dSq / maxDistSq) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }
    fxRaf = requestAnimationFrame(frame);
  }

  function setFxEnabled(val) {
    localStorage.setItem(FX_KEY, String(!!val));
    startSignalCanvas();
  }

  function toggleFx() {
    const next = !isFxEnabled();
    setFxEnabled(next);
    toast(next ? "Đã bật hiệu ứng tín hiệu mạng nền" : "Đã tắt hiệu ứng nền", "info");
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
        { href: `${prefix}index.html`, label: "Trang chủ", ico: "home" },
        { href: `${prefix}pages/visitor/visitor-packet-preview.html`, label: "Mô phỏng mẫu", ico: "box" },
        { href: `${prefix}pages/visitor/visitor-topic-feedback.html`, label: "Góp ý chủ đề", ico: "message" }
      ],
      student: [
        { href: `${prefix}pages/student/student-dashboard.html`, label: "Bảng điều khiển SV", ico: "dashboard" },
        { href: `${prefix}pages/student/student-lessons.html`, label: "Bài giảng 5 Chương", ico: "file" },
        { href: `${prefix}pages/student/student-packet-sim.html`, label: "Phòng Lab Gói tin 3D", ico: "activity" },
        { href: `${prefix}pages/student/student-topology-editor.html`, label: "Topology Editor", ico: "network" },
        { href: `${prefix}pages/student/student-network-calculation.html`, label: "Tính toán Subnet", ico: "calc" },
        { href: `${prefix}pages/student/student-protocol-flashcards.html`, label: "Thẻ Giao thức", ico: "book" }
      ],
      teacher: [
        { href: `${prefix}pages/teacher/teacher-dashboard.html`, label: "Bảng điều khiển GV", ico: "dashboard" },
        { href: `${prefix}pages/teacher/teacher-topology-builder.html`, label: "Xây tô pô mẫu", ico: "network" },
        { href: `${prefix}pages/teacher/teacher-exercise-build.html`, label: "Xây bài tập", ico: "file" },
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

  function renderThemePicker(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cur = getLabTheme();
    const fx = isFxEnabled();
    const list = [
      { id: "midnight", name: "NOC Midnight", sub: "Xanh đêm sâu", bg: "linear-gradient(135deg,#050a15,#3b82f6,#06b6d4)" },
      { id: "fiber", name: "Fiber Optic", sub: "Tím chàm sợi quang", bg: "linear-gradient(135deg,#09061a,#8b5cf6,#38bdf8)" },
      { id: "matrix", name: "Emerald Matrix", sub: "Xanh lục phòng server", bg: "linear-gradient(135deg,#02120e,#10b981,#2dd4bf)" },
      { id: "light", name: "Classroom Light", sub: "Nền sáng trình chiếu", bg: "linear-gradient(135deg,#f1f5fb,#2563eb,#0891b2)" }
    ];
    el.innerHTML = `
      <div class="theme-grid mb-3">
        ${list.map((t) => `
          <button type="button" class="theme-option ${cur === t.id ? "active" : ""}" data-set-theme="${t.id}">
            <div class="theme-swatch-bar" style="background:${t.bg}"></div>
            <div class="fw-bold text-sm">${t.name}</div>
            <div class="text-muted" style="font-size:0.74rem;">${t.sub}</div>
          </button>
        `).join("")}
      </div>
      <div class="flex items-center justify-between flex-wrap gap-2">
        <span class="text-sm text-muted">Hiệu ứng hạt tín hiệu mạng nền (Canvas Parallax)</span>
        <button type="button" class="btn btn-secondary btn-sm" id="pickerFxBtn">${fx ? "Đang BẬT — Nhấn để tắt" : "Đang TẮT — Nhấn để bật"}</button>
      </div>
    `;
    el.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => setLabTheme(btn.dataset.setTheme));
    });
    const fxBtn = document.getElementById("pickerFxBtn");
    if (fxBtn) {
      fxBtn.addEventListener("click", () => {
        toggleFx();
        fxBtn.textContent = isFxEnabled() ? "Đang BẬT — Nhấn để tắt" : "Đang TẮT — Nhấn để bật";
      });
    }
  }

  function renderHeaderAndSidebar(options = {}) {
    setLabTheme(getLabTheme());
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
        <nav class="topbar-nav" aria-label="Điều hướng nhanh">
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
          <button class="icon-btn" id="fxToggleBtn" title="Bật / tắt hiệu ứng nền Canvas" aria-label="Bật tắt hiệu ứng">${icon("sparkles", "svg-ico-sm")}</button>
          <button class="icon-btn" id="themeToggleBtn" title="Đổi không gian Phòng Lab (4 chủ đề)" aria-label="Đổi chủ đề">${icon("palette", "svg-ico-sm")}</button>
          <a class="icon-btn" href="${prefix}pages/shared/notifications.html" title="Thông báo" aria-label="Thông báo">${icon("bell", "svg-ico-sm")}<span class="notif-dot"></span></a>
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

      document.getElementById("themeToggleBtn")?.addEventListener("click", cycleTheme);
      document.getElementById("fxToggleBtn")?.addEventListener("click", toggleFx);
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
              return `<a class="sidebar-link ${fname === currentFile ? "active" : ""}" href="${item.href}">
                ${icon(item.ico, "svg-ico-sm")}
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

      document.getElementById("sidebarToggleBtn")?.addEventListener("click", () => sidebarEl.classList.toggle("open"));
    }

    startSignalCanvas();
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
    renderThemePicker,
    setLabTheme,
    getLabTheme,
    setFxEnabled,
    isFxEnabled,
    getCurrentUser,
    setCurrentUser,
    DEFAULT_USERS,
    toast,
    formatDate,
    statusBadge,
    escapeHtml,
    getRootPrefix,
    icon
  };
})();
