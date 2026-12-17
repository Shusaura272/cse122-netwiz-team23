(function () {
  async function initFlashcardsPage() {
    const protocols = await window.NetWizAPI.getAll("protocols");
    let currentIndex = 0;
    let filtered = [...protocols];

    const cardEl = document.getElementById("flashcardInner");
    const frontEl = document.getElementById("flashcardFront");
    const backEl = document.getElementById("flashcardBack");
    const counterEl = document.getElementById("fcCounter");
    const filterSelect = document.getElementById("fcTransportFilter");
    const tableBody = document.getElementById("protocolRefBody");

    function renderCard() {
      if (!filtered.length) return;
      const p = filtered[currentIndex];
      cardEl.classList.remove("flipped");
      counterEl.textContent = `Thẻ ${currentIndex + 1} / ${filtered.length}`;
      frontEl.innerHTML = `
        <span class="badge badge-primary mb-2">${p.layer}</span>
        <div style="font-size:2.5rem;font-weight:700;letter-spacing:-0.03em;">${p.name}</div>
        <p class="text-muted text-sm mt-2">Bấm vào thẻ để lật xem số cổng và chi tiết</p>
      `;
      backEl.innerHTML = `
        <span class="badge badge-success mb-2">Cổng: ${p.port} · ${p.transport}</span>
        <h3 style="margin:6px 0;">${p.name}</h3>
        <p class="text-sm" style="margin:6px 0 10px;">${p.description}</p>
        <code class="badge badge-neutral">${p.example}</code>
      `;
    }

    function renderTable() {
      tableBody.innerHTML = filtered.map((p) => `
        <tr>
          <td><strong>${p.name}</strong></td>
          <td class="mono fw-bold" style="color:var(--primary)">${p.port}</td>
          <td><span class="badge badge-neutral">${p.transport}</span></td>
          <td class="text-sm">${p.layer}</td>
          <td class="text-sm text-muted">${p.description}</td>
        </tr>
      `).join("");
    }

    document.getElementById("flashcardScene").addEventListener("click", () => cardEl.classList.toggle("flipped"));
    document.getElementById("fcPrevBtn").addEventListener("click", () => { currentIndex = (currentIndex - 1 + filtered.length) % filtered.length; renderCard(); });
    document.getElementById("fcNextBtn").addEventListener("click", () => { currentIndex = (currentIndex + 1) % filtered.length; renderCard(); });
    filterSelect.addEventListener("change", () => {
      const val = filterSelect.value;
      filtered = val === "ALL" ? [...protocols] : protocols.filter((p) => p.transport.includes(val));
      currentIndex = 0;
      renderCard();
      renderTable();
    });
    renderCard();
    renderTable();

    const quizBox = document.getElementById("quizBox");
    let quizScore = 0;
    let quizStep = 0;
    let quizQuestions = [];

    function startQuiz() {
      quizScore = 0;
      quizStep = 0;
      quizQuestions = [...protocols].sort(() => Math.random() - 0.5).slice(0, 5);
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
        <h3 style="margin:6px 0;">Giao thức <span style="color:var(--primary)">${q.name}</span> (${q.transport}) dùng số cổng nào?</h3>
        <p class="text-sm text-muted mb-3">${q.description}</p>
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
  }

  window.NetWizFlashcards = { initFlashcardsPage };
})();
