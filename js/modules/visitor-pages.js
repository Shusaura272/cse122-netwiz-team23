(function () {
  async function initVisitorFeedback() {
    const form = document.getElementById("feedbackForm");
    const listEl = document.getElementById("feedbackList");
    const filterEl = document.getElementById("feedbackFilter");

    async function renderList() {
      window.NetWizUI.renderLoading(listEl, "Đang tải danh sách góp ý...");
      try {
        const all = (await window.NetWizAPI.getAll("feedbacks")).reverse();
        const cat = filterEl.value;
        const items = cat === "ALL" ? all : all.filter((f) => f.category === cat);
        listEl.innerHTML = items.length
          ? items.map((f) => `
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
            </div>`).join("")
          : `<div class="state-box">Chưa có góp ý nào trong danh mục này.</div>`;
      } catch {
        window.NetWizUI.renderError(listEl, renderList, "Không thể tải danh sách góp ý.");
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const authorName = document.getElementById("fbName").value.trim();
      const email = document.getElementById("fbEmail").value.trim();
      const category = document.getElementById("fbCategory").value;
      const topic = document.getElementById("fbTopic").value.trim();
      const detail = document.getElementById("fbDetail").value.trim();
      if (!authorName || !topic || !detail) { window.NetWizUI.toast("Vui lòng điền đầy đủ thông tin!", "warning"); return; }
      try {
        await window.NetWizAPI.create("feedbacks", { authorName, email, category, topic, detail, status: "pending" });
        form.reset();
        window.NetWizUI.toast("Đã gửi góp ý chủ đề thành công!", "success");
        renderList();
      } catch {
        window.NetWizUI.toast("Không thể gửi góp ý. Vui lòng thử lại!", "danger");
      }
    });
    filterEl.addEventListener("change", renderList);
    renderList();
  }

  window.NetWizVisitor = { initVisitorFeedback };
})();
