(function () {
  async function initStudentDashboard() {
    const user = window.NetWizUI.getCurrentUser();
    const [exercises, submissions, topologies, chapters] = await Promise.all([
      window.NetWizAPI.getAll("exercises"),
      window.NetWizAPI.getAll("submissions"),
      window.NetWizAPI.getAll("topologies"),
      window.NetWizAPI.getAll("chapters")
    ]);

    const mySubs = submissions.filter((s) => s.studentId === user.id || user.role !== "student");
    const passed = mySubs.filter((s) => s.status === "passed");
    const avgScore = passed.length ? (passed.reduce((a, b) => a + (Number(b.score) || 0), 0) / passed.length).toFixed(1) : "-";
    const myTopos = topologies.filter((t) => !t.isTemplate || t.authorId === user.id);

    document.getElementById("stuWelcome").textContent = `Xin chào, ${user.name}`;
    document.getElementById("kpiSubs").textContent = `${mySubs.length} / ${exercises.filter((e) => e.status === "active").length}`;
    document.getElementById("kpiAvg").textContent = avgScore === "-" ? "-" : `${avgScore} / 10`;
    document.getElementById("kpiTopos").textContent = myTopos.length;
    document.getElementById("kpiProgress").textContent = `${Math.min(100, Math.round((mySubs.length / Math.max(1, exercises.length)) * 100 + 35))}%`;

    let doneChaps = [1];
    try { doneChaps = JSON.parse(localStorage.getItem("netwiz_completed_chapters_v1") || "[1]"); } catch {}
    document.getElementById("chapterProgressList").innerHTML = chapters.filter((c) => c.status === "active").map((c) => {
      const isDone = doneChaps.includes(c.order);
      const pct = isDone ? 100 : 0;
      return `
        <a class="bar-row" href="student-lessons.html?chapter=${c.order}" style="color:inherit;">
          <div class="fw-bold text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${window.NetWizUI.escapeHtml(c.title)}">Chương ${c.order}</div>
          <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>
          <div class="mono text-sm fw-bold" style="color:${isDone ? "var(--success)" : "var(--text-light)"}">${isDone ? "Xong" : "Học"}</div>
        </a>
      `;
    }).join("");

    const recentBody = document.getElementById("recentSubsBody");
    recentBody.innerHTML = mySubs.length
      ? mySubs.slice(-5).reverse().map((s) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</strong></td>
          <td>${window.NetWizUI.statusBadge(s.status)}</td>
          <td class="mono fw-bold">${s.score ?? "Chờ chấm"}</td>
          <td class="text-sm text-muted">${window.NetWizUI.formatDate(s.createdAt)}</td>
        </tr>`).join("")
      : `<tr><td colspan="4"><div class="state-box">Bạn chưa nộp bài tập nào.</div></td></tr>`;
  }

  window.NetWizStudentDash = { initStudentDashboard };
})();
