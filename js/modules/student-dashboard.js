(function () {
  async function initStudentDashboard() {
    const user = window.NetWizUI.getCurrentUser();
    const recentBody = document.getElementById("recentSubsBody");
    if (recentBody) recentBody.innerHTML = `<tr><td colspan="4"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải dữ liệu...</div></div></td></tr>`;

    try {
      const [exercises, submissions, topologies, chapters] = await Promise.all([
        window.NetWizAPI.getAll("exercises"),
        window.NetWizAPI.getAll("submissions"),
        window.NetWizAPI.getAll("topologies"),
        window.NetWizAPI.getAll("chapters")
      ]);

      const activeEx = exercises.filter((e) => e.status === "active");
      const activeChaps = chapters.filter((c) => c.status === "active");
      const exMap = new Map(exercises.map((e) => [String(e.id), e]));
      const mySubs = submissions.filter((s) => s.studentId === user.id || user.role !== "student");
      const passed = mySubs.filter((s) => s.status === "passed");
      const scored = mySubs.filter((s) => s.score !== null && s.score !== undefined);
      const avgScore = scored.length
        ? (scored.reduce((a, s) => {
          const maxPts = Number(exMap.get(String(s.exerciseId))?.points) || 10;
          return a + Math.min(10, (Number(s.score) / maxPts) * 10);
        }, 0) / scored.length).toFixed(1)
        : "-";
      const myTopos = topologies.filter((t) => (!t.isTemplate || t.authorId === user.id) && t.status !== "archived");

      let doneChaps = [1];
      try { doneChaps = JSON.parse(localStorage.getItem("netwiz_completed_chapters_v1") || "[1]"); } catch {}
      const totalUnits = Math.max(1, activeChaps.length + activeEx.length);
      const doneUnits = doneChaps.filter((id) => activeChaps.some((c) => c.order === id)).length + passed.length;
      const realPct = Math.min(100, Math.round((doneUnits / totalUnits) * 100));

      document.getElementById("stuWelcome").textContent = `Xin chào, ${user.name}`;
      document.getElementById("kpiSubs").textContent = `${mySubs.length} / ${activeEx.length}`;
      document.getElementById("kpiAvg").textContent = avgScore === "-" ? "-" : `${avgScore} / 10`;
      document.getElementById("kpiTopos").textContent = myTopos.length;
      document.getElementById("kpiProgress").textContent = `${realPct}%`;

      document.getElementById("chapterProgressList").innerHTML = activeChaps.map((c) => {
        const isDone = doneChaps.includes(c.order);
        return `
          <a class="bar-row" href="student-lessons.html?chapter=${c.order}" style="color:inherit;">
            <div class="fw-bold text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${window.NetWizUI.escapeHtml(c.title)}">Chương ${c.order}</div>
            <div class="progress"><div class="progress-bar" style="width:${isDone ? 100 : 0}%"></div></div>
            <div class="mono text-sm fw-bold" style="color:${isDone ? "var(--success)" : "var(--primary)"}">${isDone ? "Xong" : "Học"}</div>
          </a>`;
      }).join("");

      const toolsGrid = document.querySelector(".main-content .grid-2 .grid-2");
      if (toolsGrid && window.NetWizUI.icon) {
        const I = window.NetWizUI.icon;
        const icos = ["activity", "network", "calc", "book"];
        toolsGrid.querySelectorAll("a.card").forEach((card, i) => {
          card.classList.add("card-interactive");
          card.style.background = "var(--surface-subtle)";
          card.style.boxShadow = "none";
          if (!card.querySelector(".icon-tile")) {
            const tile = document.createElement("div");
            tile.className = "icon-tile mb-2";
            tile.innerHTML = I(icos[i] || "box");
            card.prepend(tile);
          }
        });
      }

      recentBody.innerHTML = mySubs.length
        ? mySubs.slice(-5).reverse().map((s) => {
          const maxPts = Number(exMap.get(String(s.exerciseId))?.points) || 10;
          const scoreLabel = s.score !== null && s.score !== undefined ? `${s.score} / ${maxPts}` : "Chờ chấm";
          return `
          <tr>
            <td><strong>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</strong></td>
            <td>${window.NetWizUI.statusBadge(s.status)}</td>
            <td class="mono fw-bold">${scoreLabel}</td>
            <td class="text-sm text-muted">${window.NetWizUI.formatDate(s.createdAt)}</td>
          </tr>`;
        }).join("")
        : `<tr><td colspan="4"><div class="state-box">Bạn chưa nộp bài tập nào.</div></td></tr>`;
    } catch {
      if (recentBody) recentBody.innerHTML = `<tr><td colspan="4"><div class="alert alert-danger">Không tải được dữ liệu bảng điều khiển. Vui lòng tải lại trang.</div></td></tr>`;
    }
  }

  window.NetWizStudentDash = { initStudentDashboard };
})();
