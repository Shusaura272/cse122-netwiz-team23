/* ==========================================================================
   NetWiz — Visitor Feedback Page (C/R)
   ========================================================================== */
(function () {
  async function initVisitorFeedback() {
    const form = document.getElementById("feedbackForm");
    const listEl = document.getElementById("feedbackList");
    const filterEl = document.getElementById("feedbackFilter");

    async function renderList() {
      const all = (await window.NetWizAPI.getAll("feedbacks")).reverse();
      const cat = filterEl.value;
      const items = cat === "ALL" ? all : all.filter((f) => f.category === cat);
      if (items.length === 0) {
        listEl.innerHTML = `<div class="state-box"><div class="state-ico">💬</div><div>Chưa có góp ý nào trong danh mục này.</div></div>`;
        return;
      }
      listEl.innerHTML = items.map((f) => `
        <div class="card mb-3">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
            <strong>${window.NetWizUI.escapeHtml(f.topic)}</strong>
            <div class="flex gap-2 items-center">
              <span class="badge badge-primary">${window.NetWizUI.escapeHtml(f.category)}</span>
              ${window.NetWizUI.statusBadge(f.status)}
            </div>
          </div>
          <p class="text-sm text-muted" style="margin:0 0 8px;">${window.NetWizUI.escapeHtml(f.detail)}</p>
          <div class="text-sm text-muted">Người gửi: <strong>${window.NetWizUI.escapeHtml(f.authorName)}</strong> · ${window.NetWizUI.formatDate(f.createdAt)}</div>
        </div>
      `).join("");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const authorName = document.getElementById("fbName").value.trim();
      const email = document.getElementById("fbEmail").value.trim();
      const category = document.getElementById("fbCategory").value;
      const topic = document.getElementById("fbTopic").value.trim();
      const detail = document.getElementById("fbDetail").value.trim();
      if (!authorName || !topic || !detail) {
        window.NetWizUI.toast("Vui lòng điền đầy đủ Họ tên, Chủ đề và Nội dung góp ý!", "warning");
        return;
      }
      await window.NetWizAPI.create("feedbacks", { authorName, email, category, topic, detail, status: "pending" });
      form.reset();
      window.NetWizUI.toast("Cảm ơn bạn! Góp ý chủ đề đã được gửi tới đội ngũ giảng viên.", "success");
      renderList();
    });

    filterEl.addEventListener("change", renderList);
    renderList();
  }

  window.NetWizVisitor = { initVisitorFeedback };
})();
