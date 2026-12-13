/* ==========================================================================
   NetWiz — Teacher Modules (Dashboard, Exercise Builder, Grading, Analysis)
   ========================================================================== */
(function () {
  async function initTeacherDashboard() {
    const [users, exercises, submissions, topologies] = await Promise.all([
      window.NetWizAPI.getAll("users"),
      window.NetWizAPI.getAll("exercises"),
      window.NetWizAPI.getAll("submissions"),
      window.NetWizAPI.getAll("topologies")
    ]);

    const students = users.filter((u) => u.role === "student");
    const pendingSubs = submissions.filter((s) => s.status === "pending");

    document.getElementById("tKpiStudents").textContent = students.length;
    document.getElementById("tKpiExercises").textContent = exercises.filter((e) => e.status === "active").length;
    document.getElementById("tKpiPending").textContent = pendingSubs.length;
    document.getElementById("tKpiTopos").textContent = topologies.filter((t) => t.isTemplate).length;

    const tbody = document.getElementById("tPendingBody");
    if (pendingSubs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="state-box">🎉 Không có bài nộp nào đang chờ chấm!</div></td></tr>`;
    } else {
      tbody.innerHTML = pendingSubs.map((s) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(s.studentName)}</strong></td>
          <td>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</td>
          <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerNetwork)} / ${window.NetWizUI.escapeHtml(s.answerBroadcast)}</td>
          <td>${window.NetWizUI.statusBadge(s.status)}</td>
          <td><a class="btn btn-primary btn-sm" href="teacher-grading.html">Chấm ngay</a></td>
        </tr>
      `).join("");
    }
  }

  async function initTeacherExerciseBuild() {
    const form = document.getElementById("exBuildForm");
    const tbody = document.getElementById("exListBody");
    const searchEl = document.getElementById("exSearchInput");
    const typeFilter = document.getElementById("exTypeFilter");
    let editingId = null;

    async function renderTable() {
      const all = await window.NetWizAPI.getAll("exercises");
      const q = (searchEl.value || "").toLowerCase();
      const tf = typeFilter.value;
      const list = all.filter((e) => {
        const matchQ = !q || e.title.toLowerCase().includes(q) || e.prompt.toLowerCase().includes(q);
        const matchT = tf === "ALL" || e.type === tf;
        return matchQ && matchT;
      });

      if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6"><div class="state-box">Không tìm thấy bài tập nào phù hợp.</div></td></tr>`;
        return;
      }

      tbody.innerHTML = list.map((e) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(e.title)}</strong><div class="text-sm text-muted">${window.NetWizUI.escapeHtml(e.sampleInput)}</div></td>
          <td><span class="badge badge-neutral">${e.type}</span></td>
          <td>${e.difficulty}</td>
          <td class="mono fw-bold">${e.points}đ</td>
          <td>${window.NetWizUI.statusBadge(e.status)}</td>
          <td>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm" data-edit="${e.id}">Sửa</button>
              <button class="btn ${e.status === "active" ? "btn-danger" : "btn-success"} btn-sm" data-toggle="${e.id}">
                ${e.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"}
              </button>
            </div>
          </td>
        </tr>
      `).join("");

      tbody.querySelectorAll("[data-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ex = all.find((x) => String(x.id) === btn.dataset.edit);
          if (!ex) return;
          editingId = ex.id;
          document.getElementById("exTitle").value = ex.title;
          document.getElementById("exType").value = ex.type;
          document.getElementById("exDifficulty").value = ex.difficulty;
          document.getElementById("exPoints").value = ex.points;
          document.getElementById("exSample").value = ex.sampleInput;
          document.getElementById("exPrompt").value = ex.prompt;
          document.getElementById("exExpNet").value = ex.expectedNetwork;
          document.getElementById("exExpBcast").value = ex.expectedBroadcast;
          document.getElementById("exExpHosts").value = ex.expectedHosts;
          document.getElementById("exSubmitBtn").textContent = "💾 Cập nhật bài tập";
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      tbody.querySelectorAll("[data-toggle]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const ex = all.find((x) => String(x.id) === btn.dataset.toggle);
          if (!ex) return;
          const next = ex.status === "active" ? "disabled" : "active";
          await window.NetWizAPI.update("exercises", ex.id, { status: next });
          window.NetWizUI.toast(`Đã chuyển "${ex.title}" sang trạng thái ${next === "active" ? "Hoạt động" : "Vô hiệu hóa"}`, "info");
          renderTable();
        });
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        chapterId: 4,
        title: document.getElementById("exTitle").value.trim(),
        type: document.getElementById("exType").value,
        difficulty: document.getElementById("exDifficulty").value,
        points: Number(document.getElementById("exPoints").value) || 10,
        sampleInput: document.getElementById("exSample").value.trim(),
        prompt: document.getElementById("exPrompt").value.trim(),
        expectedNetwork: document.getElementById("exExpNet").value.trim(),
        expectedBroadcast: document.getElementById("exExpBcast").value.trim(),
        expectedHosts: document.getElementById("exExpHosts").value.trim(),
        status: "active"
      };
      if (!payload.title || !payload.prompt) {
        window.NetWizUI.toast("Vui lòng nhập tiêu đề và đề bài!", "warning");
        return;
      }
      if (editingId) {
        await window.NetWizAPI.update("exercises", editingId, payload);
        window.NetWizUI.toast("Đã cập nhật bài tập thành công!", "success");
        editingId = null;
        document.getElementById("exSubmitBtn").textContent = "➕ Tạo bài tập mới";
      } else {
        await window.NetWizAPI.create("exercises", payload);
        window.NetWizUI.toast("Đã tạo bài tập mới thành công!", "success");
      }
      form.reset();
      renderTable();
    });

    searchEl.addEventListener("input", renderTable);
    typeFilter.addEventListener("change", renderTable);
    renderTable();
  }

  async function initTeacherGrading() {
    const statusFilter = document.getElementById("gradeStatusFilter");
    const listWrap = document.getElementById("gradingList");

    async function render() {
      const all = (await window.NetWizAPI.getAll("submissions")).reverse();
      const sf = statusFilter.value;
      const list = sf === "ALL" ? all : all.filter((s) => s.status === sf);

      if (list.length === 0) {
        listWrap.innerHTML = `<div class="state-box"><div class="state-ico">✅</div><div>Không có bài nộp nào ở trạng thái này.</div></div>`;
        return;
      }

      listWrap.innerHTML = list.map((s) => `
        <div class="card mb-3">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <div>
              <strong>${window.NetWizUI.escapeHtml(s.studentName)}</strong> · <span class="text-muted">${window.NetWizUI.escapeHtml(s.exerciseTitle)}</span>
            </div>
            <div class="flex items-center gap-2">
              ${window.NetWizUI.statusBadge(s.status)}
              <span class="text-sm text-muted">${window.NetWizUI.formatDate(s.createdAt)}</span>
            </div>
          </div>
          <div class="grid-3 mb-2" style="background:var(--bg-subtle);padding:10px 12px;border-radius:8px;">
            <div><span class="text-sm text-muted">Network/KQ1:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerNetwork)}</strong></div>
            <div><span class="text-sm text-muted">Broadcast/KQ2:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerBroadcast)}</strong></div>
            <div><span class="text-sm text-muted">Hosts/KQ3:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerHosts)}</strong></div>
          </div>
          <p class="text-sm text-muted mb-3"><strong>Ghi chú SV:</strong> ${window.NetWizUI.escapeHtml(s.notes || "Không có")}</p>
          <div class="flex flex-wrap items-center gap-2">
            <input type="number" min="0" max="15" step="0.5" class="form-control" style="width:110px;" id="score-${s.id}" value="${s.score ?? 10}" placeholder="Điểm" />
            <select class="form-select" style="width:150px;" id="status-${s.id}">
              <option value="passed" ${s.status === "passed" ? "selected" : ""}>Đạt (Passed)</option>
              <option value="failed" ${s.status === "failed" ? "selected" : ""}>Chưa đạt (Failed)</option>
              <option value="pending" ${s.status === "pending" ? "selected" : ""}>Đang chờ</option>
            </select>
            <input type="text" class="form-control" style="flex:1;min-width:220px;" id="fb-${s.id}" value="${window.NetWizUI.escapeHtml(s.feedback || "")}" placeholder="Nhận xét cho sinh viên..." />
            <button class="btn btn-primary btn-sm" data-save-grade="${s.id}">💾 Lưu chấm điểm</button>
          </div>
        </div>
      `).join("");

      listWrap.querySelectorAll("[data-save-grade]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.saveGrade;
          const score = Number(document.getElementById(`score-${id}`).value);
          const status = document.getElementById(`status-${id}`).value;
          const feedback = document.getElementById(`fb-${id}`).value.trim();
          await window.NetWizAPI.update("submissions", id, { score, status, feedback });
          window.NetWizUI.toast("Đã lưu điểm và nhận xét cho sinh viên!", "success");
          render();
        });
      });
    }

    statusFilter.addEventListener("change", render);
    render();
  }

  async function initTeacherAnalysis() {
    const [submissions, users] = await Promise.all([
      window.NetWizAPI.getAll("submissions"),
      window.NetWizAPI.getAll("users")
    ]);
    const passed = submissions.filter((s) => s.status === "passed").length;
    const failed = submissions.filter((s) => s.status === "failed").length;
    const pending = submissions.filter((s) => s.status === "pending").length;
    const passRate = submissions.length ? Math.round((passed / submissions.length) * 100) : 0;

    document.getElementById("anPassRate").textContent = `${passRate}%`;
    document.getElementById("anPassed").textContent = passed;
    document.getElementById("anFailed").textContent = failed;
    document.getElementById("anPending").textContent = pending;

    const skills = [
      { label: "Phân tầng TCP/IP", pct: 88 },
      { label: "Chia Subnet & IP", pct: 74 },
      { label: "Cổng & Giao thức", pct: 91 },
      { label: "Thiết kế Tô pô LAN", pct: 82 },
      { label: "Định tuyến Router L3", pct: 68 }
    ];
    document.getElementById("skillChart").innerHTML = skills.map((sk) => `
      <div class="bar-row">
        <div class="fw-bold text-sm">${sk.label}</div>
        <div class="progress"><div class="progress-bar" style="width:${sk.pct}%"></div></div>
        <div class="mono fw-bold text-sm">${sk.pct}%</div>
      </div>
    `).join("");

    const students = users.filter((u) => u.role === "student");
    document.getElementById("studentRankBody").innerHTML = students.map((st) => {
      const subs = submissions.filter((s) => s.studentId === st.id);
      const avg = subs.filter((s) => s.score !== null).reduce((a, b, _, arr) => a + b.score / arr.length, 0);
      return `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(st.name)}</strong></td>
          <td class="mono text-sm">${st.studentCode}</td>
          <td>${subs.length} bài</td>
          <td class="mono fw-bold">${avg ? avg.toFixed(1) : "—"}</td>
          <td>${window.NetWizUI.statusBadge(st.status)}</td>
        </tr>
      `;
    }).join("");
  }

  window.NetWizTeacher = {
    initTeacherDashboard,
    initTeacherExerciseBuild,
    initTeacherGrading,
    initTeacherAnalysis
  };
})();
