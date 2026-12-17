(function () {
  const DONE_CHAP_KEY = "netwiz_completed_chapters_v1";
  const DONE_SUB_KEY = "netwiz_completed_sublessons_v1";
  const QUIZ_KEY = "netwiz_quiz_scores_v1";
  const LAB_CHECK_KEY = "netwiz_lab_checks_v1";
  const LAB_DONE_KEY = "netwiz_lab_done_v1";

  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
    catch { return fallback; }
  }
  function writeJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function getChapters() {
    return (window.NETWIZ_CHAPTERS || []).slice().sort((a, b) => a.id - b.id);
  }

  function getCompleted() {
    return readJson(DONE_CHAP_KEY, []);
  }

  function initLessonsPage() {
    const CHAPTERS = getChapters();
    if (!CHAPTERS.length) return;

    const params = new URLSearchParams(location.search);
    let activeChapId = Number(params.get("chapter")) || 1;
    if (!CHAPTERS.some((c) => c.id === activeChapId)) activeChapId = 1;
    let activeTab = ["theory", "lab", "quiz"].includes(params.get("tab")) ? params.get("tab") : "theory";
    let readAllMode = false;

    const firstCh = CHAPTERS.find((c) => c.id === activeChapId);
    let activeSubId = params.get("lesson") || firstCh.lessons[0].id;
    if (!firstCh.lessons.some((l) => l.id === activeSubId)) activeSubId = firstCh.lessons[0].id;

    let quizAnswers = {};
    let quizSubmitted = false;

    const listEl = document.getElementById("lessonChapterList");
    const contentEl = document.getElementById("lessonContentArea");
    const tocEl = document.getElementById("lessonTocArea");
    const pctEl = document.getElementById("lessonProgressPct");
    const barEl = document.getElementById("lessonProgressBar");
    const I = window.NetWizUI.icon;

    function syncUrl() {
      const q = new URLSearchParams();
      q.set("chapter", String(activeChapId));
      if (activeTab === "theory") q.set("lesson", activeSubId);
      else q.set("tab", activeTab);
      history.replaceState(null, "", `?${q.toString()}`);
    }

    function syncChapterCompletion(subDone) {
      const chapDone = new Set(readJson(DONE_CHAP_KEY, []));
      CHAPTERS.forEach((c) => {
        const allDone = c.lessons.every((l) => subDone.includes(l.id));
        if (allDone) chapDone.add(c.id);
      });
      writeJson(DONE_CHAP_KEY, Array.from(chapDone));
    }

    function render() {
      syncUrl();
      const ch = CHAPTERS.find((c) => c.id === activeChapId);
      const subDone = readJson(DONE_SUB_KEY, []);
      const chapDone = readJson(DONE_CHAP_KEY, []);
      const quizScores = readJson(QUIZ_KEY, {});
      const labChecks = readJson(LAB_CHECK_KEY, {});
      const labDoneMap = readJson(LAB_DONE_KEY, {});

      const totalSubs = CHAPTERS.reduce((sum, c) => sum + c.lessons.length, 0);
      const pct = totalSubs ? Math.round((subDone.length / totalSubs) * 100) : 0;
      if (pctEl) pctEl.textContent = `${subDone.length}/${totalSubs} bài (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;

      listEl.innerHTML = CHAPTERS.map((c) => {
        const isCur = c.id === activeChapId;
        const cDoneCount = c.lessons.filter((l) => subDone.includes(l.id)).length;
        const isDone = chapDone.includes(c.id) || cDoneCount === c.lessons.length;
        const qInfo = quizScores[c.id];
        return `
          <div class="chap-acc ${isCur ? "open" : ""}">
            <button type="button" class="chap-acc-head ${isCur ? "active" : ""}" data-chap="${c.id}">
              <div class="flex justify-between items-center gap-2 mb-1">
                <span class="badge ${isCur ? "badge-primary" : isDone ? "badge-success" : "badge-neutral"}">${c.code}</span>
                <span class="text-sm text-muted mono">${cDoneCount}/${c.lessons.length}${qInfo ? ` · ${qInfo.score10}đ` : ""}</span>
              </div>
              <div class="fw-bold text-sm" style="text-align:left;line-height:1.35;">${c.title}</div>
            </button>
            ${isCur ? `
              <div class="chap-acc-body">
                ${c.lessons.map((l) => {
                  const lDone = subDone.includes(l.id);
                  const lActive = activeTab === "theory" && !readAllMode && l.id === activeSubId;
                  return `
                    <button type="button" class="sublesson-item ${lActive ? "active" : ""} ${lDone ? "done" : ""}" data-sub="${l.id}">
                      <span class="sublesson-dot">${lDone ? "✓" : ""}</span>
                      <span class="sublesson-text"><strong>Bài ${l.id}:</strong> ${l.title}</span>
                    </button>`;
                }).join("")}
                <button type="button" class="sublesson-item ${activeTab === "lab" ? "active" : ""} ${labDoneMap[c.id] ? "done" : ""}" data-tabjump="lab">
                  <span class="sublesson-dot">${labDoneMap[c.id] ? "✓" : "L"}</span>
                  <span class="sublesson-text"><strong>Phiếu Lab thực hành</strong></span>
                </button>
                <button type="button" class="sublesson-item ${activeTab === "quiz" ? "active" : ""} ${qInfo && qInfo.score10 >= 5 ? "done" : ""}" data-tabjump="quiz">
                  <span class="sublesson-dot">${qInfo && qInfo.score10 >= 5 ? "✓" : "Q"}</span>
                  <span class="sublesson-text"><strong>Quiz kiểm tra (${c.quiz.length} câu)</strong></span>
                </button>
              </div>` : ""}
          </div>`;
      }).join("");

      const isChapDone = chapDone.includes(ch.id);
      const qSaved = quizScores[ch.id];
      const chChecks = labChecks[ch.id] || [];
      const labCompleted = Boolean(labDoneMap[ch.id]) || chChecks.length === ch.lab.steps.length;

      let tabBody = "";
      if (activeTab === "theory") {
        const subIdx = ch.lessons.findIndex((l) => l.id === activeSubId);
        const sub = ch.lessons[subIdx] || ch.lessons[0];
        const isSubDone = subDone.includes(sub.id);

        if (readAllMode) {
          tabBody = `
            <div class="alert alert-info"><strong>Ẩn dụ trực quan:</strong> ${ch.analogy}</div>
            <h3 id="sec-obj">Mục tiêu bài học</h3>
            <ul style="padding-left:20px;">${ch.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
            ${ch.lessons.map((l) => `
              <section class="sublesson-block" id="sub-${l.id.replace(".", "-")}">
                <div class="flex justify-between items-center flex-wrap gap-2">
                  <span class="badge badge-primary">Bài ${l.id} · ${l.duration}</span>
                  ${subDone.includes(l.id) ? `<span class="badge badge-success">Đã hoàn thành</span>` : ""}
                </div>
                <h3>${l.id}. ${l.title}</h3>
                ${l.html}
              </section>`).join("")}
            <div class="alert alert-success mt-4"><strong>Ghi nhớ trọng tâm ôn thi:</strong> ${ch.summary}</div>
            <div class="flex justify-between items-center flex-wrap gap-2 mt-4" style="padding-top:16px;border-top:1px solid var(--border);">
              <button type="button" class="btn btn-secondary btn-sm" id="toggleReadAllBtn">Chuyển về chế độ từng bài</button>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn ${isChapDone ? "btn-secondary" : "btn-success"} btn-sm" id="toggleDoneChapBtn">${isChapDone ? "Bỏ đánh dấu đã học" : "Đánh dấu hoàn thành chương"}</button>
                <button type="button" class="btn btn-primary btn-sm" data-gotab="lab">Sang Phiếu Lab →</button>
              </div>
            </div>`;
        } else {
          tabBody = `
            <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
              <div class="flex gap-1 flex-wrap">
                ${ch.lessons.map((l) => `<button type="button" class="btn btn-sm ${l.id === sub.id ? "btn-primary" : "btn-secondary"}" data-subpill="${l.id}">Bài ${l.id}${subDone.includes(l.id) ? " ✓" : ""}</button>`).join("")}
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="toggleReadAllBtn">Xem cả chương</button>
            </div>
            ${subIdx === 0 ? `
              <div class="alert alert-info mb-3"><strong>Ẩn dụ trực quan:</strong> ${ch.analogy}</div>
              <div class="callout-objectives mb-3">
                <strong class="text-sm">Mục tiêu ${ch.code}:</strong>
                <ul style="padding-left:18px;margin:6px 0 0;">${ch.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
              </div>` : ""}
            <div class="flex items-center gap-2 mb-1">
              <span class="badge badge-primary">Bài ${sub.id}</span>
              <span class="text-sm text-muted">Thời lượng đọc: ${sub.duration}</span>
              ${isSubDone ? `<span class="badge badge-success">Đã hoàn thành</span>` : ""}
            </div>
            <h3 style="margin-top:8px;">${sub.id}. ${sub.title}</h3>
            <div class="sublesson-html">${sub.html}</div>
            ${subIdx === ch.lessons.length - 1 ? `<div class="alert alert-success mt-4"><strong>Ghi nhớ trọng tâm ôn thi ${ch.code}:</strong> ${ch.summary}</div>` : ""}
            <div class="flex justify-between items-center flex-wrap gap-2 mt-4" style="padding-top:16px;border-top:1px solid var(--border);">
              <button type="button" class="btn btn-secondary btn-sm" id="prevSubBtn" ${subIdx === 0 && ch.id === 1 ? "disabled" : ""}>← Bài trước</button>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn ${isSubDone ? "btn-secondary" : "btn-success"} btn-sm" id="toggleSubDoneBtn">${isSubDone ? "Đã học bài này ✓" : "Đánh dấu hoàn thành bài"}</button>
                ${subIdx < ch.lessons.length - 1
                  ? `<button type="button" class="btn btn-primary btn-sm" id="nextSubBtn">Bài tiếp (${ch.lessons[subIdx + 1].id}) →</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-gotab="lab">Vào Phiếu Lab thực hành →</button>`}
              </div>
            </div>`;
        }
      } else if (activeTab === "lab") {
        tabBody = `
          <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
            <h3 style="margin:0;border:0;padding:0;">${ch.lab.title}</h3>
            <span class="badge ${labCompleted ? "badge-success" : "badge-warning"}">${labCompleted ? "Đã hoàn thành Lab" : `${chChecks.length}/${ch.lab.steps.length} bước`}</span>
          </div>
          <div class="alert alert-info mb-3"><strong>Mục tiêu thực hành:</strong> ${ch.lab.goal}</div>
          ${labDoneMap[ch.id] ? `<div class="alert alert-success mb-3"><strong>Xác nhận hệ thống:</strong> Bạn đã vượt qua chế độ Thực hành có kiểm tra trên phòng Lab tương tác cho ${ch.code}!</div>` : ""}
          <h4 class="mb-2">Danh sách nhiệm vụ từng bước</h4>
          <div class="lab-checklist mb-4">
            ${ch.lab.steps.map((st, idx) => {
              const checked = chChecks.includes(idx);
              return `
                <label class="lab-check-item ${checked ? "done" : ""}">
                  <input type="checkbox" data-labidx="${idx}" ${checked ? "checked" : ""} />
                  <span><strong>Bước ${idx + 1}:</strong> ${st}</span>
                </label>`;
            }).join("")}
          </div>
          <div class="flex justify-between items-center flex-wrap gap-2" style="padding-top:16px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-secondary btn-sm" data-gotab="theory">← Quay lại lý thuyết</button>
            <div class="flex gap-2 flex-wrap">
              <a class="btn btn-primary" href="${ch.practiceHref}">${ch.practiceLabel} →</a>
              <button type="button" class="btn btn-outline btn-sm" data-gotab="quiz">Làm Quiz (${ch.quiz.length} câu)</button>
            </div>
          </div>`;
      } else if (activeTab === "quiz") {
        const answeredCount = Object.keys(quizAnswers).length;
        let correctCount = 0;
        if (quizSubmitted) {
          ch.quiz.forEach((item, qi) => { if (quizAnswers[qi] === item.ans) correctCount++; });
        }
        const score10 = quizSubmitted ? Math.round((correctCount / ch.quiz.length) * 100) / 10 : null;
        tabBody = `
          <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
            <div>
              <h3 style="margin:0;border:0;padding:0;">Kiểm tra kiến thức ${ch.code} (${ch.quiz.length} câu)</h3>
              <p class="text-sm text-muted" style="margin:4px 0 0;">Chọn đáp án cho tất cả câu hỏi rồi bấm <strong>Nộp bài &amp; Chấm điểm</strong> để xem giải thích chi tiết.</p>
            </div>
            ${qSaved ? `<span class="badge ${qSaved.score10 >= 5 ? "badge-success" : "badge-warning"}">Điểm cao nhất: ${qSaved.score10}/10 (${qSaved.best}/${qSaved.total})</span>` : `<span class="badge badge-neutral">Chưa làm</span>`}
          </div>
          ${quizSubmitted ? `
            <div class="alert ${score10 >= 5 ? "alert-success" : "alert-warning"} mb-3">
              <strong>Kết quả bài làm: ${score10}/10 điểm (${correctCount}/${ch.quiz.length} câu đúng).</strong>
              ${score10 >= 7.5 ? "Rất tốt! Bạn đã nắm chắc kiến thức trọng tâm chương này." : score10 >= 5 ? "Đạt yêu cầu! Hãy xem lại lời giải các câu sai để đạt điểm tối đa." : "Chưa đạt. Hãy đọc lại lý thuyết và bấm Làm lại bài kiểm tra."}
            </div>` : ""}
          <div id="checkpointWrap">
            ${ch.quiz.map((item, qi) => {
              const picked = quizAnswers[qi];
              return `
                <div class="checkpoint-card" data-qi="${qi}">
                  <div class="fw-bold text-sm mb-2">Câu ${qi + 1}: ${item.q}</div>
                  ${item.opts.map((opt, oi) => {
                    let cls = "checkpoint-opt";
                    if (quizSubmitted) {
                      if (oi === item.ans) cls += " correct";
                      else if (oi === picked && picked !== item.ans) cls += " wrong";
                    } else if (oi === picked) {
                      cls += " selected";
                    }
                    const letter = String.fromCharCode(65 + oi);
                    return `<button type="button" class="${cls}" data-qi="${qi}" data-oi="${oi}" ${quizSubmitted ? "disabled" : ""}><strong>${letter}.</strong> ${opt}</button>`;
                  }).join("")}
                  ${quizSubmitted ? `
                    <div class="text-sm mt-2" style="color:${picked === item.ans ? "var(--success)" : "var(--danger)"};">
                      <strong>${picked === item.ans ? "Chính xác!" : "Chưa đúng."}</strong> ${item.exp}
                    </div>` : ""}
                </div>`;
            }).join("")}
          </div>
          <div class="flex justify-between items-center flex-wrap gap-2 mt-4" style="padding-top:16px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-secondary btn-sm" data-gotab="lab">← Quay lại Phiếu Lab</button>
            <div class="flex gap-2 flex-wrap">
              ${!quizSubmitted
                ? `<button type="button" class="btn btn-primary" id="submitQuizBtn">Nộp bài &amp; Chấm điểm (${answeredCount}/${ch.quiz.length})</button>`
                : `<button type="button" class="btn btn-outline" id="retryQuizBtn">Làm lại bài kiểm tra</button>`}
              ${ch.id < CHAPTERS.length ? `<button type="button" class="btn btn-success btn-sm" id="nextChapAfterQuiz">Sang ${CHAPTERS[ch.id].code} →</button>` : ""}
            </div>
          </div>`;
      }

      contentEl.innerHTML = `
        <article class="card lesson-article">
          <div class="chapter-hero" style="background:${ch.grad}">
            <div class="flex justify-between items-center flex-wrap gap-2">
              <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">${ch.code} · CSE122 · ${ch.duration}</span>
              <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">${isChapDone ? "Đã hoàn thành" : `${ch.lessons.filter((l) => subDone.includes(l.id)).length}/${ch.lessons.length} bài`}</span>
            </div>
            <h2>${ch.title}</h2>
            <p>${ch.objectives[0]}</p>
          </div>
          <div class="lesson-tabs">
            <button type="button" class="lesson-tab ${activeTab === "theory" ? "active" : ""}" data-tab="theory">${I("book", "svg-ico-sm")} Lý thuyết (${ch.lessons.length} bài)</button>
            <button type="button" class="lesson-tab ${activeTab === "lab" ? "active" : ""}" data-tab="lab">${I("activity", "svg-ico-sm")} Phiếu Lab ${labCompleted ? "✓" : ""}</button>
            <button type="button" class="lesson-tab ${activeTab === "quiz" ? "active" : ""}" data-tab="quiz">${I("layers", "svg-ico-sm")} Quiz (${ch.quiz.length} câu)${qSaved ? ` · ${qSaved.score10}đ` : ""}</button>
          </div>
          ${tabBody}
        </article>`;

      if (tocEl) {
        const passedQuizzes = Object.values(quizScores).filter((q) => q.score10 >= 5).length;
        tocEl.innerHTML = `
          <div class="card toc-box">
            <div class="sidebar-group-title" style="padding-left:0;">Tổng quan ${ch.code}</div>
            ${ch.lessons.map((l) => `
              <a class="toc-link ${activeTab === "theory" && !readAllMode && l.id === activeSubId ? "active" : ""}" href="#" data-tocsub="${l.id}">
                ${subDone.includes(l.id) ? "✓ " : ""}${l.id}. ${l.title}
              </a>`).join("")}
            <a class="toc-link ${activeTab === "lab" ? "active" : ""}" href="#" data-toctab="lab">Phiếu Lab thực hành</a>
            <a class="toc-link ${activeTab === "quiz" ? "active" : ""}" href="#" data-toctab="quiz">Quiz (${ch.quiz.length} câu)</a>
            <div class="mt-3 pt-3" style="border-top:1px solid var(--border);font-size:0.8rem;color:var(--text-muted);">
              <div class="flex justify-between mb-1"><span>Bài đã học:</span><strong class="mono">${subDone.length}/${totalSubs}</strong></div>
              <div class="flex justify-between mb-1"><span>Chương xong:</span><strong class="mono">${chapDone.length}/${CHAPTERS.length}</strong></div>
              <div class="flex justify-between"><span>Quiz đạt:</span><strong class="mono">${passedQuizzes}/${CHAPTERS.length}</strong></div>
            </div>
            <a class="btn btn-primary btn-sm mt-3" href="${ch.practiceHref}" style="width:100%;">${ch.practiceLabel}</a>
          </div>`;
      }

      bindEvents(ch);
    }

    function bindEvents(ch) {
      listEl.querySelectorAll("[data-chap]").forEach((el) => {
        el.addEventListener("click", () => {
          const nextId = Number(el.dataset.chap);
          if (nextId !== activeChapId) {
            activeChapId = nextId;
            const nc = CHAPTERS.find((c) => c.id === activeChapId);
            activeSubId = nc.lessons[0].id;
            activeTab = "theory";
            quizAnswers = {};
            quizSubmitted = false;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      });

      listEl.querySelectorAll("[data-sub]").forEach((el) => {
        el.addEventListener("click", () => {
          activeSubId = el.dataset.sub;
          activeTab = "theory";
          readAllMode = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      listEl.querySelectorAll("[data-tabjump]").forEach((el) => {
        el.addEventListener("click", () => {
          activeTab = el.dataset.tabjump;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      contentEl.querySelectorAll("[data-tab], [data-gotab]").forEach((el) => {
        el.addEventListener("click", () => {
          activeTab = el.dataset.tab || el.dataset.gotab;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      contentEl.querySelectorAll("[data-subpill]").forEach((el) => {
        el.addEventListener("click", () => {
          activeSubId = el.dataset.subpill;
          readAllMode = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      document.getElementById("toggleReadAllBtn")?.addEventListener("click", () => {
        readAllMode = !readAllMode;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("toggleSubDoneBtn")?.addEventListener("click", () => {
        const cur = readJson(DONE_SUB_KEY, []);
        const next = cur.includes(activeSubId) ? cur.filter((x) => x !== activeSubId) : [...cur, activeSubId];
        writeJson(DONE_SUB_KEY, next);
        syncChapterCompletion(next);
        window.NetWizUI.toast(next.includes(activeSubId) ? `Đã hoàn thành Bài ${activeSubId}` : `Đã bỏ đánh dấu Bài ${activeSubId}`, "success");
        render();
      });

      document.getElementById("toggleDoneChapBtn")?.addEventListener("click", () => {
        const curC = readJson(DONE_CHAP_KEY, []);
        const curS = new Set(readJson(DONE_SUB_KEY, []));
        let nextC;
        if (curC.includes(ch.id)) {
          nextC = curC.filter((x) => x !== ch.id);
        } else {
          nextC = [...curC, ch.id];
          ch.lessons.forEach((l) => curS.add(l.id));
        }
        writeJson(DONE_CHAP_KEY, nextC);
        writeJson(DONE_SUB_KEY, Array.from(curS));
        window.NetWizUI.toast(nextC.includes(ch.id) ? `Đã hoàn thành ${ch.code}` : `Đã bỏ đánh dấu ${ch.code}`, "success");
        render();
      });

      document.getElementById("prevSubBtn")?.addEventListener("click", () => {
        const idx = ch.lessons.findIndex((l) => l.id === activeSubId);
        if (idx > 0) {
          activeSubId = ch.lessons[idx - 1].id;
        } else if (ch.id > 1) {
          activeChapId--;
          const pc = CHAPTERS.find((c) => c.id === activeChapId);
          activeSubId = pc.lessons[pc.lessons.length - 1].id;
          quizAnswers = {};
          quizSubmitted = false;
        }
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("nextSubBtn")?.addEventListener("click", () => {
        const idx = ch.lessons.findIndex((l) => l.id === activeSubId);
        if (idx < ch.lessons.length - 1) {
          activeSubId = ch.lessons[idx + 1].id;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      contentEl.querySelectorAll("[data-labidx]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const all = readJson(LAB_CHECK_KEY, {});
          const cur = new Set(all[ch.id] || []);
          const idx = Number(cb.dataset.labidx);
          if (cb.checked) cur.add(idx);
          else cur.delete(idx);
          all[ch.id] = Array.from(cur);
          writeJson(LAB_CHECK_KEY, all);
          render();
        });
      });

      contentEl.querySelectorAll(".checkpoint-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (quizSubmitted) return;
          quizAnswers[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
          render();
        });
      });

      document.getElementById("submitQuizBtn")?.addEventListener("click", () => {
        if (Object.keys(quizAnswers).length < ch.quiz.length) {
          window.NetWizUI.toast(`Bạn mới chọn ${Object.keys(quizAnswers).length}/${ch.quiz.length} câu. Hãy chọn đủ trước khi nộp!`, "warning");
          return;
        }
        quizSubmitted = true;
        let correct = 0;
        ch.quiz.forEach((item, qi) => { if (quizAnswers[qi] === item.ans) correct++; });
        const score10 = Math.round((correct / ch.quiz.length) * 100) / 10;
        const scores = readJson(QUIZ_KEY, {});
        if (!scores[ch.id] || score10 >= scores[ch.id].score10) {
          scores[ch.id] = { best: correct, total: ch.quiz.length, score10, updatedAt: new Date().toISOString() };
          writeJson(QUIZ_KEY, scores);
        }
        window.NetWizUI.toast(`Bạn đạt ${score10}/10 điểm (${correct}/${ch.quiz.length} câu đúng)!`, score10 >= 5 ? "success" : "warning");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("retryQuizBtn")?.addEventListener("click", () => {
        quizAnswers = {};
        quizSubmitted = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("nextChapAfterQuiz")?.addEventListener("click", () => {
        if (ch.id < CHAPTERS.length) {
          activeChapId++;
          const nc = CHAPTERS.find((c) => c.id === activeChapId);
          activeSubId = nc.lessons[0].id;
          activeTab = "theory";
          quizAnswers = {};
          quizSubmitted = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      tocEl?.querySelectorAll("[data-tocsub]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          activeTab = "theory";
          activeSubId = a.dataset.tocsub;
          if (readAllMode) {
            const target = document.getElementById(`sub-${activeSubId.replace(".", "-")}`);
            target?.scrollIntoView({ behavior: "smooth" });
          } else {
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      });

      tocEl?.querySelectorAll("[data-toctab]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          activeTab = a.dataset.toctab;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    render();
  }

  window.NetWizLessons = { initLessonsPage, getCompleted, CHAPTER_COUNT: 5 };
})();
