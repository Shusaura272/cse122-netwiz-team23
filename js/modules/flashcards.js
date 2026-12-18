(function () {
  async function initFlashcardsPage() {
    let protocols = [];
    let currentIndex = 0;
    let filtered = [];

    const cardEl = document.getElementById("flashcardInner");
    const frontEl = document.getElementById("flashcardFront");
    const backEl = document.getElementById("flashcardBack");
    const counterEl = document.getElementById("fcCounter");
    const filterSelect = document.getElementById("fcTransportFilter");
    const tableBody = document.getElementById("protocolRefBody");
    const quizBox = document.getElementById("quizBox");

    function renderCard() {
      cardEl.classList.remove("flipped");
      if (!filtered.length) {
        counterEl.textContent = "Thẻ 0 / 0";
        frontEl.innerHTML = `<div class="state-box"><div class="fw-bold mb-1">Không có giao thức phù hợp</div><div class="text-sm text-muted">Hãy đổi bộ lọc tầng giao vận hoặc bổ sung giao thức ở trang Quản trị.</div></div>`;
        backEl.innerHTML = `<div class="state-box"><div class="text-sm text-muted">Chưa có dữ liệu mặt sau.</div></div>`;
        return;
      }
      const p = filtered[currentIndex];
      counterEl.textContent = `Thẻ ${currentIndex + 1} / ${filtered.length}`;
      frontEl.innerHTML = `
        <span class="badge badge-primary mb-2">${window.NetWizUI.escapeHtml(p.layer)}</span>
        <div style="font-size:2.5rem;font-weight:700;letter-spacing:-0.03em;">${window.NetWizUI.escapeHtml(p.name)}</div>
        <p class="text-muted text-sm mt-2">Bấm vào thẻ để lật xem số cổng và chi tiết</p>
      `;
      backEl.innerHTML = `
        <span class="badge badge-success mb-2">Cổng: ${window.NetWizUI.escapeHtml(p.port)} · ${window.NetWizUI.escapeHtml(p.transport)}</span>
        <h3 style="margin:6px 0;">${window.NetWizUI.escapeHtml(p.name)}</h3>
        <p class="text-sm" style="margin:6px 0 10px;">${window.NetWizUI.escapeHtml(p.description)}</p>
        <code class="badge badge-neutral">${window.NetWizUI.escapeHtml(p.example)}</code>
      `;
    }

    function renderTable() {
      tableBody.innerHTML = filtered.length
        ? filtered.map((p) => `
          <tr>
            <td><strong>${window.NetWizUI.escapeHtml(p.name)}</strong></td>
            <td class="mono fw-bold" style="color:var(--primary)">${window.NetWizUI.escapeHtml(p.port)}</td>
            <td><span class="badge badge-neutral">${window.NetWizUI.escapeHtml(p.transport)}</span></td>
            <td class="text-sm">${window.NetWizUI.escapeHtml(p.layer)}</td>
            <td class="text-sm text-muted">${window.NetWizUI.escapeHtml(p.description)}</td>
          </tr>
        `).join("")
        : `<tr><td colspan="5"><div class="state-box">Không tìm thấy giao thức nào thuộc bộ lọc đã chọn.</div></td></tr>`;
    }

    function applyFilter() {
      const val = filterSelect.value;
      filtered = val === "ALL" ? [...protocols] : protocols.filter((p) => (p.transport || "").includes(val));
      currentIndex = 0;
      renderCard();
      renderTable();
    }

    async function loadProtocols() {
      window.NetWizUI.renderLoading(frontEl, "Đang tải thẻ giao thức...");
      tableBody.innerHTML = `<tr><td colspan="5"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải bảng tra cứu giao thức...</div></div></td></tr>`;
      try {
        const all = await window.NetWizAPI.getAll("protocols");
        protocols = all.filter((p) => (p.status || "active") === "active");
        applyFilter();
      } catch {
        counterEl.textContent = "Lỗi tải dữ liệu";
        window.NetWizUI.renderError(frontEl, loadProtocols, "Không thể tải danh sách giao thức.");
        tableBody.innerHTML = `<tr><td colspan="5"><div class="alert alert-danger flex justify-between items-center"><span>Lỗi kết nối khi tải bảng giao thức.</span><button type="button" class="btn btn-danger btn-sm" id="retryProtoRefBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retryProtoRefBtn")?.addEventListener("click", loadProtocols);
      }
    }

    document.getElementById("flashcardScene").addEventListener("click", () => {
      if (filtered.length) cardEl.classList.toggle("flipped");
    });
    document.getElementById("fcPrevBtn").addEventListener("click", () => {
      if (!filtered.length) return;
      currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
      renderCard();
    });
    document.getElementById("fcNextBtn").addEventListener("click", () => {
      if (!filtered.length) return;
      currentIndex = (currentIndex + 1) % filtered.length;
      renderCard();
    });
    filterSelect.addEventListener("change", applyFilter);

    let quizScore = 0;
    let quizStep = 0;
    let quizQuestions = [];

    function startQuiz() {
      if (protocols.length < 2) {
        quizBox.innerHTML = `<div class="state-box">Cần tối thiểu 2 giao thức đang hoạt động để bắt đầu minigame đố nhanh.</div>`;
        return;
      }
      quizScore = 0;
      quizStep = 0;
      quizQuestions = [...protocols].sort(() => Math.random() - 0.5).slice(0, Math.min(5, protocols.length));
      renderQuizQuestion();
    }

    function renderQuizQuestion() {
      if (quizStep >= quizQuestions.length) {
        quizBox.innerHTML = `<div class="alert alert-success"><h3>Hoàn thành bài đố nhanh</h3><p>Bạn trả lời đúng <strong>${quizScore} / ${quizQuestions.length}</strong> câu hỏi.</p><button type="button" class="btn btn-primary btn-sm" id="restartQuizBtn">Chơi lại</button></div>`;
        document.getElementById("restartQuizBtn").addEventListener("click", startQuiz);
        return;
      }
      const q = quizQuestions[quizStep];
      const wrong = protocols.filter((x) => x.id !== q.id).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.port);
      const opts = [q.port, ...wrong].sort(() => Math.random() - 0.5);
      quizBox.innerHTML = `
        <div class="flex justify-between items-center mb-2">
          <span class="badge badge-primary">Câu ${quizStep + 1} / ${quizQuestions.length}</span>
          <span class="fw-bold text-sm">Điểm: ${quizScore}</span>
        </div>
        <div class="progress mb-3"><div class="progress-bar" style="width:${(quizStep / quizQuestions.length) * 100}%"></div></div>
        <h3 style="margin:6px 0;">Giao thức <span style="color:var(--primary)">${window.NetWizUI.escapeHtml(q.name)}</span> (${window.NetWizUI.escapeHtml(q.transport)}) dùng số cổng nào?</h3>
        <p class="text-sm text-muted mb-3">${window.NetWizUI.escapeHtml(q.description)}</p>
        <div class="grid-2">${opts.map((o) => `<button type="button" class="btn btn-secondary quiz-opt" data-opt="${window.NetWizUI.escapeHtml(o)}">Cổng ${window.NetWizUI.escapeHtml(o)}</button>`).join("")}</div>
      `;
      quizBox.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.opt === q.port) { quizScore++; window.NetWizUI.toast(`Chính xác: ${q.name} dùng cổng ${q.port}`, "success"); }
          else { window.NetWizUI.toast(`Chưa đúng: ${q.name} dùng cổng ${q.port}`, "danger"); }
          quizStep++;
          renderQuizQuestion();
        });
      });
    }

    document.getElementById("startQuizBtn").addEventListener("click", startQuiz);
    await loadProtocols();
  }

  window.NetWizFlashcards = { initFlashcardsPage };
})();
