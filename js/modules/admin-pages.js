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
    const paginationEl = document.getElementById("userPagination");
    const params = new URLSearchParams(window.location.search);
    const PAGE_SIZE = 5;
    let editId = null;
    let currentPage = Math.max(1, Number(params.get("page")) || 1);
    searchEl.value = params.get("q") || "";
    roleFilter.value = params.get("role") || "ALL";
    if (!["ALL", "student", "teacher", "admin"].includes(roleFilter.value)) roleFilter.value = "ALL";

    async function render() {
      tbody.innerHTML = window.NetWizComponents ? window.NetWizComponents.SkeletonRows(6, 4) : `<tr><td colspan="6"><div class="state-box">Đang tải danh sách người dùng...</div></td></tr>`;
      try {
        const all = await window.NetWizAPI.getAll("users");
        const q = (searchEl.value || "").toLowerCase();
        const rf = roleFilter.value;
        const list = all.filter((u) => (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) && (rf === "ALL" || u.role === rf));
        const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
        currentPage = Math.min(Math.max(1, currentPage), totalPages);
        const start = (currentPage - 1) * PAGE_SIZE;
        const pageList = list.slice(start, start + PAGE_SIZE);

        tbody.innerHTML = pageList.length
          ? pageList.map((u) => `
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
        : `<tr><td colspan="6">${window.NetWizComponents && window.NetWizComponents.EmptyState ? window.NetWizComponents.EmptyState({ title: "Không tìm thấy tài khoản phù hợp.", description: "Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc vai trò." }) : `<div class="state-box">Không tìm thấy tài khoản phù hợp.</div>`}</td></tr>`;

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

        if (paginationEl) {
          paginationEl.innerHTML = window.NetWizComponents && window.NetWizComponents.PaginationBar ? window.NetWizComponents.PaginationBar({ page: currentPage, totalPages, totalItems: list.length, pageSize: PAGE_SIZE }) : "";
          paginationEl.querySelectorAll("[data-page]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const nextPage = Number(btn.dataset.page);
              if (!Number.isFinite(nextPage) || btn.disabled) return;
              currentPage = Math.min(Math.max(1, nextPage), totalPages);
              render();
            });
          });
        }
        const nextParams = new URLSearchParams();
        nextParams.set("q", searchEl.value || "");
        nextParams.set("role", roleFilter.value || "ALL");
        nextParams.set("page", String(currentPage));
        history.replaceState(null, "", `${window.location.pathname}?${nextParams.toString()}`);
      } catch {
        tbody.innerHTML = `<tr><td colspan="6"><div class="alert alert-danger flex justify-between items-center flex-wrap gap-2"><span>Không thể tải danh sách người dùng. Vui lòng thử lại.</span><button type="button" class="btn btn-danger btn-sm" id="retryUsersBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryUsersBtn")?.addEventListener("click", render);
        if (paginationEl) paginationEl.innerHTML = "";
      }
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
    searchEl.addEventListener("input", () => { currentPage = 1; render(); });
    roleFilter.addEventListener("change", () => { currentPage = 1; render(); });
    render();
  }

  async function initAdminDeviceConfig() {
    const devForm = document.getElementById("deviceForm");
    const devBody = document.getElementById("deviceTableBody");
    const devTypeFilter = document.getElementById("devTypeFilter");
    const chapForm = document.getElementById("chapterForm");
    const chapBody = document.getElementById("chapterTableBody");
    const crsForm = document.getElementById("courseForm");
    const crsBody = document.getElementById("courseTableBody");
    const protoForm = document.getElementById("protocolForm");
    const protoBody = document.getElementById("protocolTableBody");

    let editDevId = null;
    let editChapId = null;
    let editCrsId = null;
    let editProtoId = null;

    function resetDevForm() {
      editDevId = null;
      devForm.reset();
      document.getElementById("devLayer").value = "L2 (Data Link)";
      document.getElementById("devPorts").value = "24";
      document.getElementById("devSubmitBtn").textContent = "Lưu thiết bị mẫu";
      document.getElementById("devCancelBtn").style.display = "none";
    }

    function resetChapForm() {
      editChapId = null;
      chapForm?.reset();
      const btn = document.getElementById("chapSubmitBtn");
      const cancel = document.getElementById("chapCancelBtn");
      if (btn) btn.textContent = "Thêm chương";
      if (cancel) cancel.style.display = "none";
    }

    function resetCrsForm() {
      editCrsId = null;
      crsForm?.reset();
      const cred = document.getElementById("crsCredits");
      if (cred) cred.value = "3";
      const btn = document.getElementById("crsSubmitBtn");
      const cancel = document.getElementById("crsCancelBtn");
      if (btn) btn.textContent = "Thêm khóa học";
      if (cancel) cancel.style.display = "none";
    }

    function resetProtoForm() {
      editProtoId = null;
      protoForm?.reset();
      const layerEl = document.getElementById("protoLayer");
      if (layerEl) layerEl.value = "Application (L7)";
      const btn = document.getElementById("protoSubmitBtn");
      const cancel = document.getElementById("protoCancelBtn");
      if (btn) btn.textContent = "Thêm giao thức";
      if (cancel) cancel.style.display = "none";
    }

    async function renderDevices() {
      devBody.innerHTML = `<tr><td colspan="7"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải thiết bị mẫu...</div></div></td></tr>`;
      try {
        const all = await window.NetWizAPI.getAll("devices");
        const tf = devTypeFilter ? devTypeFilter.value : "ALL";
        const list = tf === "ALL" ? all : all.filter((d) => d.type === tf);
        devBody.innerHTML = list.length
          ? list.map((d) => `
            <tr>
              <td><strong>${window.NetWizUI.escapeHtml(d.name)}</strong></td>
              <td><span class="badge badge-primary">${window.NetWizUI.escapeHtml(d.type)}</span></td>
              <td class="text-sm">${window.NetWizUI.escapeHtml(d.layer)}</td>
              <td class="mono text-sm">${window.NetWizUI.escapeHtml(d.defaultIp || "Không có")}</td>
              <td>${d.ports} cổng</td>
              <td>${window.NetWizUI.statusBadge(d.status)}</td>
              <td>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-secondary btn-sm" data-dev-edit="${d.id}">Sửa</button>
                  <button type="button" class="btn btn-sm ${d.status === "active" ? "btn-danger" : "btn-success"}" data-dev-toggle="${d.id}">${d.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"}</button>
                </div>
              </td>
            </tr>`).join("")
          : `<tr><td colspan="7"><div class="state-box">Chưa có thiết bị mẫu nào.</div></td></tr>`;

        devBody.querySelectorAll("[data-dev-edit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const d = list.find((x) => String(x.id) === btn.dataset.devEdit);
            if (!d) return;
            editDevId = d.id;
            document.getElementById("devName").value = d.name || "";
            document.getElementById("devType").value = d.type || "PC";
            document.getElementById("devLayer").value = d.layer || "";
            document.getElementById("devIp").value = d.defaultIp || "";
            document.getElementById("devPorts").value = d.ports || 1;
            document.getElementById("devSubmitBtn").textContent = "Cập nhật thiết bị";
            document.getElementById("devCancelBtn").style.display = "inline-flex";
            devForm.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        });

        devBody.querySelectorAll("[data-dev-toggle]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const d = list.find((x) => String(x.id) === btn.dataset.devToggle);
            if (!d) return;
            await window.NetWizAPI.update("devices", d.id, { status: d.status === "active" ? "disabled" : "active" });
            window.NetWizUI.toast(`Đã cập nhật trạng thái thiết bị ${d.name}.`, "info");
            renderDevices();
          });
        });
      } catch {
        devBody.innerHTML = `<tr><td colspan="7"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách thiết bị.</span><button type="button" class="btn btn-danger btn-sm" id="retryDevBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryDevBtn")?.addEventListener("click", renderDevices);
      }
    }

    async function renderChapters() {
      chapBody.innerHTML = `<tr><td colspan="4"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải chương học...</div></div></td></tr>`;
      try {
        const chapters = await window.NetWizAPI.getAll("chapters");
        chapBody.innerHTML = chapters.length
          ? chapters.map((c) => `
            <tr>
              <td class="mono fw-bold">#${c.order}</td>
              <td><strong>${window.NetWizUI.escapeHtml(c.title)}</strong><div class="text-sm text-muted">${window.NetWizUI.escapeHtml(c.summary)}</div></td>
              <td>${window.NetWizUI.statusBadge(c.status)}</td>
              <td>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-secondary btn-sm" data-chap-edit="${c.id}">Sửa</button>
                  <button type="button" class="btn btn-sm ${c.status === "active" ? "btn-secondary" : "btn-success"}" data-chap-toggle="${c.id}">${c.status === "active" ? "Lưu trữ" : "Khôi phục"}</button>
                </div>
              </td>
            </tr>`).join("")
          : `<tr><td colspan="4"><div class="state-box">Chưa có chương học nào.</div></td></tr>`;

        chapBody.querySelectorAll("[data-chap-edit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = chapters.find((x) => String(x.id) === btn.dataset.chapEdit);
            if (!c) return;
            editChapId = c.id;
            document.getElementById("chapTitle").value = c.title || "";
            document.getElementById("chapSummary").value = c.summary || "";
            document.getElementById("chapSubmitBtn").textContent = "Cập nhật chương";
            document.getElementById("chapCancelBtn").style.display = "inline-flex";
          });
        });

        chapBody.querySelectorAll("[data-chap-toggle]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const c = chapters.find((x) => String(x.id) === btn.dataset.chapToggle);
            if (!c) return;
            await window.NetWizAPI.update("chapters", c.id, { status: c.status === "active" ? "archived" : "active" });
            window.NetWizUI.toast("Đã cập nhật trạng thái chương học.", "info");
            renderChapters();
          });
        });
      } catch {
        chapBody.innerHTML = `<tr><td colspan="4"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách chương học.</span><button type="button" class="btn btn-danger btn-sm" id="retryChapBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryChapBtn")?.addEventListener("click", renderChapters);
      }
    }

    async function renderCourses() {
      if (!crsBody) return;
      crsBody.innerHTML = `<tr><td colspan="5"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải khóa học...</div></div></td></tr>`;
      try {
        const courses = await window.NetWizAPI.getAll("courses");
        crsBody.innerHTML = courses.length
          ? courses.map((c) => `
            <tr>
              <td class="mono fw-bold">${window.NetWizUI.escapeHtml(c.code)}</td>
              <td><strong>${window.NetWizUI.escapeHtml(c.title)}</strong></td>
              <td>${c.credits} TC</td>
              <td>${window.NetWizUI.statusBadge(c.status)}</td>
              <td>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-secondary btn-sm" data-crs-edit="${c.id}">Sửa</button>
                  <button type="button" class="btn btn-sm ${c.status === "active" ? "btn-danger" : "btn-success"}" data-crs-toggle="${c.id}">${c.status === "active" ? "Đóng khóa" : "Mở lại"}</button>
                </div>
              </td>
            </tr>`).join("")
          : `<tr><td colspan="5"><div class="state-box">Chưa có khóa học nào.</div></td></tr>`;

        crsBody.querySelectorAll("[data-crs-edit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = courses.find((x) => String(x.id) === btn.dataset.crsEdit);
            if (!c) return;
            editCrsId = c.id;
            document.getElementById("crsCode").value = c.code || "";
            document.getElementById("crsTitle").value = c.title || "";
            document.getElementById("crsCredits").value = c.credits || 3;
            document.getElementById("crsSubmitBtn").textContent = "Cập nhật khóa";
            document.getElementById("crsCancelBtn").style.display = "inline-flex";
          });
        });

        crsBody.querySelectorAll("[data-crs-toggle]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const c = courses.find((x) => String(x.id) === btn.dataset.crsToggle);
            if (!c) return;
            await window.NetWizAPI.update("courses", c.id, { status: c.status === "active" ? "closed" : "active" });
            window.NetWizUI.toast(`Đã cập nhật trạng thái khóa ${c.code}.`, "info");
            renderCourses();
          });
        });
      } catch {
        crsBody.innerHTML = `<tr><td colspan="5"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách khóa học.</span><button type="button" class="btn btn-danger btn-sm" id="retryCrsBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryCrsBtn")?.addEventListener("click", renderCourses);
      }
    }

    async function renderProtocols() {
      if (!protoBody) return;
      protoBody.innerHTML = `<tr><td colspan="7"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải danh mục giao thức...</div></div></td></tr>`;
      try {
        const list = await window.NetWizAPI.getAll("protocols");
        protoBody.innerHTML = list.length
          ? list.map((p) => `
            <tr>
              <td><strong>${window.NetWizUI.escapeHtml(p.name)}</strong></td>
              <td class="mono fw-bold" style="color:var(--primary);">${window.NetWizUI.escapeHtml(p.port)}</td>
              <td><span class="badge badge-neutral">${window.NetWizUI.escapeHtml(p.transport)}</span></td>
              <td class="text-sm">${window.NetWizUI.escapeHtml(p.layer)}</td>
              <td class="text-sm text-muted">${window.NetWizUI.escapeHtml(p.description)}</td>
              <td>${window.NetWizUI.statusBadge(p.status || "active")}</td>
              <td>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-secondary btn-sm" data-proto-edit="${p.id}">Sửa</button>
                  <button type="button" class="btn btn-sm ${(p.status || "active") === "active" ? "btn-danger" : "btn-success"}" data-proto-toggle="${p.id}">${(p.status || "active") === "active" ? "Vô hiệu hóa" : "Kích hoạt"}</button>
                </div>
              </td>
            </tr>`).join("")
          : `<tr><td colspan="7"><div class="state-box">Chưa có giao thức nào.</div></td></tr>`;

        protoBody.querySelectorAll("[data-proto-edit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const p = list.find((x) => String(x.id) === btn.dataset.protoEdit);
            if (!p) return;
            editProtoId = p.id;
            document.getElementById("protoName").value = p.name || "";
            document.getElementById("protoPort").value = p.port || "";
            document.getElementById("protoTransport").value = p.transport || "TCP";
            document.getElementById("protoLayer").value = p.layer || "Application (L7)";
            document.getElementById("protoDesc").value = p.description || "";
            document.getElementById("protoExample").value = p.example || "";
            document.getElementById("protoSubmitBtn").textContent = "Cập nhật giao thức";
            document.getElementById("protoCancelBtn").style.display = "inline-flex";
          });
        });

        protoBody.querySelectorAll("[data-proto-toggle]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const p = list.find((x) => String(x.id) === btn.dataset.protoToggle);
            if (!p) return;
            const nextStatus = (p.status || "active") === "active" ? "disabled" : "active";
            await window.NetWizAPI.update("protocols", p.id, { status: nextStatus });
            window.NetWizUI.toast(`Đã cập nhật trạng thái giao thức ${p.name}.`, "info");
            renderProtocols();
          });
        });
      } catch {
        protoBody.innerHTML = `<tr><td colspan="7"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh mục giao thức.</span><button type="button" class="btn btn-danger btn-sm" id="retryProtoBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryProtoBtn")?.addEventListener("click", renderProtocols);
      }
    }

    document.getElementById("devCancelBtn")?.addEventListener("click", resetDevForm);
    devTypeFilter?.addEventListener("change", renderDevices);
    document.getElementById("chapCancelBtn")?.addEventListener("click", resetChapForm);
    document.getElementById("crsCancelBtn")?.addEventListener("click", resetCrsForm);
    document.getElementById("protoCancelBtn")?.addEventListener("click", resetProtoForm);

    chapForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("chapTitle").value.trim();
      const summary = document.getElementById("chapSummary").value.trim();
      if (!title) { window.NetWizUI.toast("Vui lòng nhập tên chương học!", "warning"); return; }
      if (editChapId) {
        await window.NetWizAPI.update("chapters", editChapId, { title, summary });
        window.NetWizUI.toast("Đã cập nhật chương học.", "success");
      } else {
        const existing = await window.NetWizAPI.getAll("chapters");
        await window.NetWizAPI.create("chapters", { courseId: 1, order: existing.length + 1, title, summary, status: "active" });
        window.NetWizUI.toast("Đã thêm chương học mới.", "success");
      }
      resetChapForm();
      renderChapters();
    });

    crsForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("crsCode").value.trim().toUpperCase();
      const title = document.getElementById("crsTitle").value.trim();
      const credits = Number(document.getElementById("crsCredits").value) || 3;
      if (!code || !title) { window.NetWizUI.toast("Vui lòng nhập mã học phần và tên khóa học!", "warning"); return; }
      if (editCrsId) {
        await window.NetWizAPI.update("courses", editCrsId, { code, title, credits });
        window.NetWizUI.toast(`Đã cập nhật khóa học ${code}.`, "success");
      } else {
        await window.NetWizAPI.create("courses", { code, title, credits, instructorId: 5, description: title, status: "active" });
        window.NetWizUI.toast(`Đã thêm khóa học ${code}.`, "success");
      }
      resetCrsForm();
      renderCourses();
    });

    protoForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("protoName").value.trim().toUpperCase();
      const port = document.getElementById("protoPort").value.trim();
      const transport = document.getElementById("protoTransport").value;
      const layer = document.getElementById("protoLayer").value.trim() || "Application (L7)";
      const description = document.getElementById("protoDesc").value.trim();
      const example = document.getElementById("protoExample").value.trim() || `${name} port ${port}`;
      if (!name || !port || !description) {
        window.NetWizUI.toast("Vui lòng nhập tên giao thức, số cổng và mô tả!", "warning");
        return;
      }
      if (editProtoId) {
        await window.NetWizAPI.update("protocols", editProtoId, { name, port, transport, layer, description, example });
        window.NetWizUI.toast(`Đã cập nhật giao thức ${name}.`, "success");
      } else {
        await window.NetWizAPI.create("protocols", { name, port, transport, layer, description, example, status: "active" });
        window.NetWizUI.toast(`Đã thêm giao thức ${name}.`, "success");
      }
      resetProtoForm();
      renderProtocols();
    });

    devForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("devName").value.trim();
      const type = document.getElementById("devType").value;
      const layer = document.getElementById("devLayer").value.trim();
      const defaultIp = document.getElementById("devIp").value.trim() || null;
      const ports = Number(document.getElementById("devPorts").value) || 4;
      if (!name) { window.NetWizUI.toast("Vui lòng nhập tên thiết bị!", "warning"); return; }
      if (editDevId) {
        await window.NetWizAPI.update("devices", editDevId, { name, type, layer, defaultIp, defaultMask: defaultIp ? "255.255.255.0" : null, ports });
        window.NetWizUI.toast(`Đã cập nhật thiết bị mẫu ${name}.`, "success");
      } else {
        await window.NetWizAPI.create("devices", { name, type, layer, defaultIp, defaultMask: defaultIp ? "255.255.255.0" : null, ports, status: "active", description: "Thiết bị mạng mẫu" });
        window.NetWizUI.toast(`Đã thêm thiết bị mẫu ${name}.`, "success");
      }
      resetDevForm();
      renderDevices();
    });

    renderDevices();
    renderChapters();
    renderCourses();
    renderProtocols();
  }

  window.NetWizAdmin = { initAdminDashboard, initAdminUsers, initAdminDeviceConfig };
})();
