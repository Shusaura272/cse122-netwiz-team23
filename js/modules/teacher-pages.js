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
    tbody.innerHTML = pendingSubs.length
      ? pendingSubs.map((s) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(s.studentName)}</strong></td>
          <td>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</td>
          <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerNetwork)} / ${window.NetWizUI.escapeHtml(s.answerBroadcast)}</td>
          <td>${window.NetWizUI.statusBadge(s.status)}</td>
          <td><a class="btn btn-primary btn-sm" href="teacher-grading.html">Chấm ngay</a></td>
        </tr>`).join("")
      : `<tr><td colspan="5"><div class="state-box">Không có bài nộp nào đang chờ chấm.</div></td></tr>`;
  }

  async function initTeacherExerciseBuild() {
    const form = document.getElementById("exBuildForm");
    const tbody = document.getElementById("exListBody");
    const searchEl = document.getElementById("exSearchInput");
    const typeFilter = document.getElementById("exTypeFilter");
    const exSubmitBtn = document.getElementById("exSubmitBtn");
    let editingId = null;

    const validTypes = ["ALL", "subnet", "protocol", "packet-flow"];
    const initParams = new URLSearchParams(window.location.search);
    const initQ = initParams.get("q");
    const initType = initParams.get("type");
    if (initQ) searchEl.value = initQ;
    if (initType && validTypes.includes(initType)) typeFilter.value = initType;

    function syncFilterUrl() {
      const params = new URLSearchParams();
      const qVal = (searchEl.value || "").trim();
      const tVal = typeFilter.value;
      if (qVal) params.set("q", qVal);
      if (tVal && tVal !== "ALL") params.set("type", tVal);
      const qs = params.toString();
      history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
    }

    async function renderTable() {
      tbody.innerHTML = `<tr><td colspan="6"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải danh sách bài tập...</div></div></td></tr>`;
      try {
        const all = await window.NetWizAPI.getAll("exercises");
        const q = (searchEl.value || "").toLowerCase();
        const tf = typeFilter.value;
        const list = all.filter((e) => (!q || e.title.toLowerCase().includes(q) || e.prompt.toLowerCase().includes(q)) && (tf === "ALL" || e.type === tf));

        tbody.innerHTML = list.length
          ? list.map((e) => `
            <tr>
              <td><strong>${window.NetWizUI.escapeHtml(e.title)}</strong><div class="text-sm text-muted mono">${window.NetWizUI.escapeHtml(e.sampleInput)}</div></td>
              <td><span class="badge badge-neutral">${e.type}</span></td>
              <td>${e.difficulty}</td>
              <td class="mono fw-bold">${e.points}đ</td>
              <td>${window.NetWizUI.statusBadge(e.status)}</td>
              <td>
                <div class="flex gap-2">
                  <button type="button" class="btn btn-secondary btn-sm" data-edit="${e.id}">Sửa</button>
                  <button type="button" class="btn ${e.status === "active" ? "btn-danger" : "btn-success"} btn-sm" data-toggle="${e.id}">${e.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"}</button>
                </div>
              </td>
            </tr>`).join("")
          : `<tr><td colspan="6"><div class="state-box">Không tìm thấy bài tập phù hợp.</div></td></tr>`;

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
            document.getElementById("exSubmitBtn").textContent = "Cập nhật bài tập";
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });

        tbody.querySelectorAll("[data-toggle]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const ex = all.find((x) => String(x.id) === btn.dataset.toggle);
            if (!ex) return;
            await window.NetWizAPI.update("exercises", ex.id, { status: ex.status === "active" ? "disabled" : "active" });
            window.NetWizUI.toast(`Đã cập nhật trạng thái "${ex.title}"`, "info");
            renderTable();
          });
        });
      } catch {
        tbody.innerHTML = `<tr><td colspan="6"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách bài tập.</span><button type="button" class="btn btn-danger btn-sm" id="retryExBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryExBtn")?.addEventListener("click", renderTable);
      }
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
      if (!payload.title || !payload.prompt) { window.NetWizUI.toast("Vui lòng nhập tiêu đề và đề bài!", "warning"); return; }
      if (exSubmitBtn) {
        exSubmitBtn.disabled = true;
        exSubmitBtn.textContent = "Đang lưu...";
      }
      try {
        if (editingId) {
          await window.NetWizAPI.update("exercises", editingId, payload);
          editingId = null;
          window.NetWizUI.toast("Đã cập nhật bài tập!", "success");
        } else {
          await window.NetWizAPI.create("exercises", payload);
          window.NetWizUI.toast("Đã tạo bài tập mới!", "success");
        }
        form.reset();
        renderTable();
      } catch {
        window.NetWizUI.toast("Có lỗi khi lưu bài tập. Vui lòng thử lại!", "danger");
      } finally {
        if (exSubmitBtn) {
          exSubmitBtn.disabled = false;
          exSubmitBtn.textContent = editingId ? "Cập nhật bài tập" : "Tạo bài tập mới";
        }
      }
    });
    searchEl.addEventListener("input", () => { syncFilterUrl(); renderTable(); });
    typeFilter.addEventListener("change", () => { syncFilterUrl(); renderTable(); });
    renderTable();

    const lesBody = document.getElementById("lessonListBody");
    const lesForm = document.getElementById("lessonBuildForm");
    if (lesBody && lesForm) {
      let editingLessonId = null;
      const lesSubmitBtn = document.getElementById("lesSubmitBtn");
      const lesCancelBtn = document.getElementById("lesCancelBtn");

      function resetLessonForm() {
        editingLessonId = null;
        lesForm.reset();
        document.getElementById("lesDuration").value = "25 phút";
        if (lesSubmitBtn) lesSubmitBtn.textContent = "Thêm bài giảng";
        if (lesCancelBtn) lesCancelBtn.style.display = "none";
      }

      lesCancelBtn?.addEventListener("click", resetLessonForm);

      async function renderLessons() {
        lesBody.innerHTML = `<tr><td colspan="5"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải danh sách bài giảng...</div></div></td></tr>`;
        try {
          const list = await window.NetWizAPI.getAll("lessons");
          lesBody.innerHTML = list.length
            ? list.map((l) => `
              <tr>
                <td><strong>${window.NetWizUI.escapeHtml(l.title)}</strong></td>
                <td>Chương ${l.chapterId}</td>
                <td>${window.NetWizUI.escapeHtml(l.duration || "20 phút")}</td>
                <td>${window.NetWizUI.statusBadge(l.status)}</td>
                <td>
                  <div class="flex gap-2 flex-wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-les-edit="${l.id}">Sửa</button>
                    <button type="button" class="btn btn-sm ${l.status === "published" ? "btn-secondary" : "btn-success"}" data-les-toggle="${l.id}">${l.status === "published" ? "Lưu trữ" : "Xuất bản"}</button>
                  </div>
                </td>
              </tr>`).join("")
            : `<tr><td colspan="5"><div class="state-box">Chưa có bài giảng nào.</div></td></tr>`;

          lesBody.querySelectorAll("[data-les-edit]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const l = list.find((x) => String(x.id) === btn.dataset.lesEdit);
              if (!l) return;
              editingLessonId = l.id;
              document.getElementById("lesTitle").value = l.title || "";
              document.getElementById("lesChapter").value = String(l.chapterId || 1);
              document.getElementById("lesDuration").value = l.duration || "20 phút";
              if (lesSubmitBtn) lesSubmitBtn.textContent = "Cập nhật bài giảng";
              if (lesCancelBtn) lesCancelBtn.style.display = "inline-flex";
              lesForm.scrollIntoView({ behavior: "smooth", block: "center" });
            });
          });

          lesBody.querySelectorAll("[data-les-toggle]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const l = list.find((x) => String(x.id) === btn.dataset.lesToggle);
              if (!l) return;
              await window.NetWizAPI.update("lessons", l.id, { status: l.status === "published" ? "archived" : "published" });
              window.NetWizUI.toast("Đã cập nhật trạng thái bài giảng.", "info");
              renderLessons();
            });
          });
        } catch {
          lesBody.innerHTML = `<tr><td colspan="5"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách bài giảng.</span><button type="button" class="btn btn-danger btn-sm" id="retryLesBtn">Thử lại</button></div></td></tr>`;
          document.getElementById("retryLesBtn")?.addEventListener("click", renderLessons);
        }
      }
      lesForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("lesTitle").value.trim();
        if (!title) { window.NetWizUI.toast("Vui lòng nhập tiêu đề bài giảng!", "warning"); return; }
        const payload = {
          chapterId: Number(document.getElementById("lesChapter").value) || 1,
          title,
          duration: document.getElementById("lesDuration").value.trim() || "20 phút"
        };
        if (lesSubmitBtn) {
          lesSubmitBtn.disabled = true;
          lesSubmitBtn.textContent = "Đang lưu...";
        }
        try {
          if (editingLessonId) {
            await window.NetWizAPI.update("lessons", editingLessonId, payload);
            window.NetWizUI.toast("Đã cập nhật bài giảng.", "success");
          } else {
            await window.NetWizAPI.create("lessons", { ...payload, type: "reading", status: "published" });
            window.NetWizUI.toast("Đã thêm bài giảng mới.", "success");
          }
          resetLessonForm();
          renderLessons();
        } catch {
          window.NetWizUI.toast("Có lỗi khi lưu bài giảng. Vui lòng thử lại!", "danger");
        } finally {
          if (lesSubmitBtn) {
            lesSubmitBtn.disabled = false;
            lesSubmitBtn.textContent = editingLessonId ? "Cập nhật bài giảng" : "Thêm bài giảng";
          }
        }
      });
      renderLessons();
    }
  }

  async function initTeacherGrading() {
    const statusFilter = document.getElementById("gradeStatusFilter");
    const listWrap = document.getElementById("gradingList");

    async function render() {
      listWrap.innerHTML = `<div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải danh sách bài nộp...</div></div>`;
      try {
        const all = (await window.NetWizAPI.getAll("submissions")).reverse();
        const sf = statusFilter.value;
        const list = sf === "ALL" ? all : all.filter((s) => s.status === sf);

        listWrap.innerHTML = list.length
          ? list.map((s) => `
            <div class="card mb-3">
              <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
                <div><strong>${window.NetWizUI.escapeHtml(s.studentName)}</strong> · <span class="text-muted">${window.NetWizUI.escapeHtml(s.exerciseTitle)}</span></div>
                <div class="flex items-center gap-2">${window.NetWizUI.statusBadge(s.status)}<span class="text-sm text-muted">${window.NetWizUI.formatDate(s.createdAt)}</span></div>
              </div>
              <div class="grid-3 mb-2" style="background:var(--surface-subtle);padding:10px 12px;border-radius:8px;">
                <div><span class="text-sm text-muted">Network/KQ1:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerNetwork)}</strong></div>
                <div><span class="text-sm text-muted">Broadcast/KQ2:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerBroadcast)}</strong></div>
                <div><span class="text-sm text-muted">Hosts/KQ3:</span> <strong class="mono">${window.NetWizUI.escapeHtml(s.answerHosts)}</strong></div>
              </div>
              <p class="text-sm text-muted mb-3"><strong>Ghi chú SV:</strong> ${window.NetWizUI.escapeHtml(s.notes || "Không có")}</p>
              <div class="flex flex-wrap items-center gap-2">
                <input type="number" min="0" max="15" step="0.5" class="form-control" style="width:110px;" id="score-${s.id}" value="${s.score ?? 10}" />
                <select class="form-select" style="width:150px;" id="status-${s.id}">
                  <option value="passed" ${s.status === "passed" ? "selected" : ""}>Đạt (Passed)</option>
                  <option value="failed" ${s.status === "failed" ? "selected" : ""}>Chưa đạt (Failed)</option>
                  <option value="pending" ${s.status === "pending" ? "selected" : ""}>Đang chờ</option>
                </select>
                <input type="text" class="form-control" style="flex:1;min-width:220px;" id="fb-${s.id}" value="${window.NetWizUI.escapeHtml(s.feedback || "")}" placeholder="Nhận xét cho sinh viên..." />
                <button type="button" class="btn btn-primary btn-sm" data-save-grade="${s.id}">Lưu chấm điểm</button>
              </div>
            </div>`).join("")
          : `<div class="state-box">Không có bài nộp nào ở trạng thái này.</div>`;

        listWrap.querySelectorAll("[data-save-grade]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const id = btn.dataset.saveGrade;
            await window.NetWizAPI.update("submissions", id, {
              score: Number(document.getElementById(`score-${id}`).value),
              status: document.getElementById(`status-${id}`).value,
              feedback: document.getElementById(`fb-${id}`).value.trim()
            });
            window.NetWizUI.toast("Đã lưu điểm và nhận xét!", "success");
            render();
          });
        });
      } catch {
        listWrap.innerHTML = `<div class="alert alert-danger flex justify-between items-center"><span>Không thể tải danh sách bài nộp.</span><button type="button" class="btn btn-danger btn-sm" id="retryGradeBtn">Thử lại</button></div>`;
        document.getElementById("retryGradeBtn")?.addEventListener("click", render);
      }
    }
    statusFilter.addEventListener("change", render);
    render();
  }

  async function initTeacherAnalysis() {
    const [submissions, users, exercises] = await Promise.all([
      window.NetWizAPI.getAll("submissions"),
      window.NetWizAPI.getAll("users"),
      window.NetWizAPI.getAll("exercises")
    ]);
    const exMap = new Map(exercises.map((e) => [String(e.id), e]));
    const passed = submissions.filter((s) => s.status === "passed").length;
    const failed = submissions.filter((s) => s.status === "failed").length;
    const pending = submissions.filter((s) => s.status === "pending").length;
    document.getElementById("anPassRate").textContent = `${submissions.length ? Math.round((passed / submissions.length) * 100) : 0}%`;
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
      </div>`).join("");

    document.getElementById("studentRankBody").innerHTML = users.filter((u) => u.role === "student").map((st) => {
      const subs = submissions.filter((s) => s.studentId === st.id);
      const graded = subs.filter((s) => s.score !== null && s.score !== undefined);
      const avg = graded.length
        ? `${(graded.reduce((a, s) => {
          const maxPts = Number(exMap.get(String(s.exerciseId))?.points) || 10;
          return a + Math.min(10, (Number(s.score) / maxPts) * 10);
        }, 0) / graded.length).toFixed(1)} / 10`
        : "-";
      return `<tr><td><strong>${window.NetWizUI.escapeHtml(st.name)}</strong></td><td class="mono text-sm">${st.studentCode}</td><td>${subs.length} bài</td><td class="mono fw-bold">${avg}</td><td>${window.NetWizUI.statusBadge(st.status)}</td></tr>`;
    }).join("");
  }

  window.NetWizTeacher = { initTeacherDashboard, initTeacherExerciseBuild, initTeacherGrading, initTeacherAnalysis };
})();
