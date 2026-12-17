(function () {
  async function initAdminDashboard() {
    window.NetWizUI.renderThemePicker("adminThemePicker");
    const [users, courses, devices, topologies, submissions, feedbacks] = await Promise.all([
      window.NetWizAPI.getAll("users"),
      window.NetWizAPI.getAll("courses"),
      window.NetWizAPI.getAll("devices"),
      window.NetWizAPI.getAll("topologies"),
      window.NetWizAPI.getAll("submissions"),
      window.NetWizAPI.getAll("feedbacks")
    ]);

    document.getElementById("aKpiUsers").textContent = users.length;
    document.getElementById("aKpiCourses").textContent = courses.length;
    document.getElementById("aKpiDevices").textContent = devices.length;
    document.getElementById("aKpiTopos").textContent = topologies.length;
    document.getElementById("aApiMode").textContent = window.NetWizAPI.getMode();

    document.getElementById("adminOverviewBody").innerHTML = `
      <tr><td>Người dùng (SV / GV / Admin)</td><td class="mono fw-bold">${users.length}</td><td>${users.filter((u) => u.status === "active").length} hoạt động</td></tr>
      <tr><td>Khóa học & Học liệu</td><td class="mono fw-bold">${courses.length}</td><td>${courses.filter((c) => c.status === "active").length} đang mở</td></tr>
      <tr><td>Thiết bị mạng mẫu</td><td class="mono fw-bold">${devices.length}</td><td>PC, Switch, Router, Hub, Server</td></tr>
      <tr><td>Bài nộp sinh viên</td><td class="mono fw-bold">${submissions.length}</td><td>${submissions.filter((s) => s.status === "pending").length} chờ chấm</td></tr>
      <tr><td>Góp ý từ khách</td><td class="mono fw-bold">${feedbacks.length}</td><td>${feedbacks.filter((f) => f.status === "pending").length} mới</td></tr>
    `;

    document.getElementById("resetDbBtn")?.addEventListener("click", () => {
      window.NetWizAPI.resetDemoData();
      window.NetWizUI.toast("Đã khôi phục toàn bộ dữ liệu mẫu!", "success");
      setTimeout(() => location.reload(), 450);
    });
  }

  async function initAdminUsers() {
    const form = document.getElementById("userForm");
    const tbody = document.getElementById("userTableBody");
    const searchEl = document.getElementById("userSearch");
    const roleFilter = document.getElementById("userRoleFilter");
    let editId = null;

    async function render() {
      const all = await window.NetWizAPI.getAll("users");
      const q = (searchEl.value || "").toLowerCase();
      const rf = roleFilter.value;
      const list = all.filter((u) => (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) && (rf === "ALL" || u.role === rf));

      tbody.innerHTML = list.length
        ? list.map((u) => `
          <tr>
            <td><strong>${window.NetWizUI.escapeHtml(u.name)}</strong><div class="text-sm text-muted">${window.NetWizUI.escapeHtml(u.studentCode || "")}</div></td>
            <td class="mono text-sm">${window.NetWizUI.escapeHtml(u.email)}</td>
            <td><span class="badge badge-primary">${u.role}</span></td>
            <td class="text-sm">${window.NetWizUI.escapeHtml(u.className || "-")}</td>
            <td>${window.NetWizUI.statusBadge(u.status)}</td>
            <td>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-outline btn-sm" data-u-impersonate="${u.id}">Truy cập</button>
                <button type="button" class="btn btn-secondary btn-sm" data-u-edit="${u.id}">Sửa</button>
                <button type="button" class="btn ${u.status === "active" ? "btn-danger" : "btn-success"} btn-sm" data-u-toggle="${u.id}">${u.status === "active" ? "Khóa" : "Mở"}</button>
              </div>
            </td>
          </tr>`).join("")
        : `<tr><td colspan="6"><div class="state-box">Không tìm thấy tài khoản phù hợp.</div></td></tr>`;

      tbody.querySelectorAll("[data-u-impersonate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const u = all.find((x) => String(x.id) === btn.dataset.uImpersonate);
          if (!u) return;
          window.NetWizUI.setCurrentUser(u);
          const targets = { student: "../student/student-dashboard.html", teacher: "../teacher/teacher-dashboard.html", admin: "admin-dashboard.html" };
          location.href = targets[u.role] || "../../index.html";
        });
      });

      tbody.querySelectorAll("[data-u-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const u = all.find((x) => String(x.id) === btn.dataset.uEdit);
          if (!u) return;
          editId = u.id;
          document.getElementById("uName").value = u.name;
          document.getElementById("uEmail").value = u.email;
          document.getElementById("uRole").value = u.role;
          document.getElementById("uCode").value = u.studentCode || "";
          document.getElementById("uClass").value = u.className || "";
          document.getElementById("uSubmitBtn").textContent = "Cập nhật tài khoản";
        });
      });

      tbody.querySelectorAll("[data-u-toggle]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const u = all.find((x) => String(x.id) === btn.dataset.uToggle);
          if (!u) return;
          await window.NetWizAPI.update("users", u.id, { status: u.status === "active" ? "disabled" : "active" });
          window.NetWizUI.toast(`Đã cập nhật trạng thái ${u.name}`, "info");
          render();
        });
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("uName").value.trim();
      const email = document.getElementById("uEmail").value.trim();
      const role = document.getElementById("uRole").value;
      const studentCode = document.getElementById("uCode").value.trim();
      const className = document.getElementById("uClass").value.trim();
      if (!name || !email) { window.NetWizUI.toast("Vui lòng nhập Họ tên và Email!", "warning"); return; }
      const avatar = name.split(" ").slice(-2).map((w) => w[0] || "").join("").toUpperCase().slice(0, 2);
      if (editId) {
        await window.NetWizAPI.update("users", editId, { name, email, role, studentCode, className, avatar });
        window.NetWizUI.toast("Đã cập nhật tài khoản!", "success");
        editId = null;
        document.getElementById("uSubmitBtn").textContent = "Thêm người dùng";
      } else {
        await window.NetWizAPI.create("users", { name, email, password: "123456", role, studentCode, className, status: "active", avatar });
        window.NetWizUI.toast("Đã tạo tài khoản mới!", "success");
      }
      form.reset();
      render();
    });
    searchEl.addEventListener("input", render);
    roleFilter.addEventListener("change", render);
    render();
  }

  async function initAdminDeviceConfig() {
    const devForm = document.getElementById("deviceForm");
    const devBody = document.getElementById("deviceTableBody");
    const chapBody = document.getElementById("chapterTableBody");

    async function renderDevices() {
      const list = await window.NetWizAPI.getAll("devices");
      devBody.innerHTML = list.map((d) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(d.name)}</strong></td>
          <td><span class="badge badge-primary">${d.type}</span></td>
          <td class="text-sm">${window.NetWizUI.escapeHtml(d.layer)}</td>
          <td class="mono text-sm">${d.defaultIp || "Không có"}</td>
          <td>${d.ports} cổng</td>
          <td>${window.NetWizUI.statusBadge(d.status)}</td>
          <td><button type="button" class="btn btn-sm ${d.status === "active" ? "btn-danger" : "btn-success"}" data-dev-toggle="${d.id}">${d.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"}</button></td>
        </tr>`).join("");
      devBody.querySelectorAll("[data-dev-toggle]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const d = list.find((x) => String(x.id) === btn.dataset.devToggle);
          await window.NetWizAPI.update("devices", d.id, { status: d.status === "active" ? "disabled" : "active" });
          renderDevices();
        });
      });
    }

    async function renderChapters() {
      const chapters = await window.NetWizAPI.getAll("chapters");
      chapBody.innerHTML = chapters.map((c) => `
        <tr>
          <td class="mono fw-bold">#${c.order}</td>
          <td><strong>${window.NetWizUI.escapeHtml(c.title)}</strong><div class="text-sm text-muted">${window.NetWizUI.escapeHtml(c.summary)}</div></td>
          <td>${window.NetWizUI.statusBadge(c.status)}</td>
          <td><button type="button" class="btn btn-sm ${c.status === "active" ? "btn-secondary" : "btn-success"}" data-chap-toggle="${c.id}">${c.status === "active" ? "Lưu trữ" : "Khôi phục"}</button></td>
        </tr>`).join("");
      chapBody.querySelectorAll("[data-chap-toggle]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const c = chapters.find((x) => String(x.id) === btn.dataset.chapToggle);
          await window.NetWizAPI.update("chapters", c.id, { status: c.status === "active" ? "archived" : "active" });
          window.NetWizUI.toast("Đã cập nhật trạng thái chương học.", "info");
          renderChapters();
        });
      });
    }

    async function renderCourses() {
      const courseBody = document.getElementById("courseTableBody");
      if (!courseBody) return;
      const courses = await window.NetWizAPI.getAll("courses");
      courseBody.innerHTML = courses.map((c) => `
        <tr>
          <td class="mono fw-bold">${window.NetWizUI.escapeHtml(c.code)}</td>
          <td><strong>${window.NetWizUI.escapeHtml(c.title)}</strong></td>
          <td>${c.credits} TC</td>
          <td>${window.NetWizUI.statusBadge(c.status)}</td>
          <td><button type="button" class="btn btn-sm ${c.status === "active" ? "btn-danger" : "btn-success"}" data-crs-toggle="${c.id}">${c.status === "active" ? "Đóng khóa" : "Mở lại"}</button></td>
        </tr>`).join("");
      courseBody.querySelectorAll("[data-crs-toggle]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const c = courses.find((x) => String(x.id) === btn.dataset.crsToggle);
          await window.NetWizAPI.update("courses", c.id, { status: c.status === "active" ? "closed" : "active" });
          renderCourses();
        });
      });
    }

    document.getElementById("chapterForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("chapTitle").value.trim();
      const summary = document.getElementById("chapSummary").value.trim();
      if (!title) return;
      const existing = await window.NetWizAPI.getAll("chapters");
      await window.NetWizAPI.create("chapters", { courseId: 1, order: existing.length + 1, title, summary, status: "active" });
      e.target.reset();
      window.NetWizUI.toast("Đã thêm chương học mới.", "success");
      renderChapters();
    });

    devForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("devName").value.trim();
      const type = document.getElementById("devType").value;
      const layer = document.getElementById("devLayer").value.trim();
      const defaultIp = document.getElementById("devIp").value.trim() || null;
      const ports = Number(document.getElementById("devPorts").value) || 4;
      if (!name) return;
      await window.NetWizAPI.create("devices", { name, type, layer, defaultIp, defaultMask: defaultIp ? "255.255.255.0" : null, ports, status: "active", description: "Thiết bị mạng mẫu" });
      devForm.reset();
      window.NetWizUI.toast(`Đã thêm thiết bị mẫu ${name}`, "success");
      renderDevices();
    });
    renderDevices();
    renderChapters();
    renderCourses();
  }

  window.NetWizAdmin = { initAdminDashboard, initAdminUsers, initAdminDeviceConfig };
})();
