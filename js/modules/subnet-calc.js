(function () {
  function ipToInt(ip) {
    const parts = ip.trim().split(".");
    if (parts.length !== 4) return null;
    let res = 0;
    for (const p of parts) {
      if (!/^\d+$/.test(p)) return null;
      const n = Number(p);
      if (n < 0 || n > 255) return null;
      res = (res << 8) | n;
    }
    return res >>> 0;
  }

  function intToIp(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
  }

  function intToBin32(num) {
    return (num >>> 0).toString(2).padStart(32, "0");
  }

  function calcSubnet(ipStr, cidr) {
    const ipInt = ipToInt(ipStr);
    const prefix = Number(cidr);
    if (ipInt === null || isNaN(prefix) || prefix < 0 || prefix > 32) return null;
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const wildcardInt = (~maskInt) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | wildcardInt) >>> 0;
    const hostBits = 32 - prefix;
    const totalAddrs = Math.pow(2, hostBits);
    const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : totalAddrs - 2;
    return {
      ip: ipStr, prefix, hostBits, usableHosts,
      mask: intToIp(maskInt),
      network: intToIp(netInt),
      broadcast: intToIp(bcastInt),
      firstHost: prefix >= 31 ? intToIp(netInt) : intToIp((netInt + 1) >>> 0),
      lastHost: prefix >= 31 ? intToIp(bcastInt) : intToIp((bcastInt - 1) >>> 0),
      ipBin: intToBin32(ipInt),
      netBin: intToBin32(netInt)
    };
  }

  function renderBitRow(bin32, prefix) {
    let html = `<div class="bit-grid">`;
    for (let o = 0; o < 4; o++) {
      html += `<div class="bit-octet">`;
      for (let b = 0; b < 8; b++) {
        const idx = o * 8 + b;
        html += `<span class="bit-cell ${idx < prefix ? "net-bit" : "host-bit"}">${bin32[idx]}</span>`;
      }
      html += `</div>`;
    }
    return html + `</div>`;
  }

  async function initSubnetPage() {
    const ipInput = document.getElementById("calcIpInput");
    const cidrInput = document.getElementById("calcCidrInput");
    const cidrSlider = document.getElementById("calcCidrSlider");
    const calcBtn = document.getElementById("calcRunBtn");
    const resultEl = document.getElementById("calcResultArea");
    const exSelect = document.getElementById("exerciseSelect");
    const exPromptBox = document.getElementById("exercisePromptBox");
    const submitForm = document.getElementById("exerciseSubmitForm");
    const subHistoryBody = document.getElementById("submissionHistoryBody");

    function runCalc() {
      const res = calcSubnet(ipInput.value, cidrInput.value);
      if (!res) {
        resultEl.innerHTML = `<div class="alert alert-danger">Địa chỉ IPv4 hoặc tiền tố CIDR không hợp lệ (ví dụ: <code>192.168.10.45</code> và <code>/26</code>).</div>`;
        return;
      }
      resultEl.innerHTML = `
        <div class="grid-4 mb-3">
          <div class="stat-card"><span class="stat-label">Network ID</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--primary)">${res.network}/${res.prefix}</span><span class="stat-meta">IP AND Subnet Mask</span></div>
          <div class="stat-card"><span class="stat-label">Broadcast</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--warning)">${res.broadcast}</span><span class="stat-meta">${res.hostBits} bit host = 1</span></div>
          <div class="stat-card"><span class="stat-label">Host khả dụng</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--success)">${res.usableHosts.toLocaleString("vi-VN")}</span><span class="stat-meta">2^${res.hostBits} - 2</span></div>
          <div class="stat-card"><span class="stat-label">Subnet Mask</span><span class="stat-value mono" style="font-size:1.1rem;">${res.mask}</span><span class="stat-meta">${res.firstHost} - ${res.lastHost}</span></div>
        </div>
        <div class="card mb-3">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <strong>Minh họa 32-bit nhị phân (${res.ip}/${res.prefix})</strong>
            <div class="flex gap-2">
              <span class="badge badge-primary">${res.prefix} bit Network</span>
              <span class="badge badge-success">${res.hostBits} bit Host</span>
            </div>
          </div>
          <div class="text-sm text-muted">IP nhị phân:</div>
          ${renderBitRow(res.ipBin, res.prefix)}
          <div class="text-sm text-muted mt-2">Network ID (bit host về 0):</div>
          ${renderBitRow(res.netBin, res.prefix)}
        </div>
        <div class="alert alert-info text-sm">
          <strong>Giải thích:</strong> Tiền tố <code>/${res.prefix}</code> có <strong>${res.prefix} bit 1</strong> (Network) và <strong>${res.hostBits} bit 0</strong> (Host). AND từng bit cho ra Network <code>${res.network}</code>; bật hết bit host thành 1 cho ra Broadcast <code>${res.broadcast}</code>.
        </div>
      `;
    }

    calcBtn.addEventListener("click", runCalc);
    if (cidrSlider) {
      cidrSlider.addEventListener("input", () => { cidrInput.value = cidrSlider.value; runCalc(); });
      cidrInput.addEventListener("input", () => { cidrSlider.value = cidrInput.value; runCalc(); });
    }
    ipInput.addEventListener("change", runCalc);
    document.querySelectorAll("[data-preset-ip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ipInput.value = btn.dataset.presetIp;
        cidrInput.value = btn.dataset.presetCidr;
        if (cidrSlider) cidrSlider.value = btn.dataset.presetCidr;
        runCalc();
      });
    });
    runCalc();

    const exercises = (await window.NetWizAPI.getAll("exercises")).filter((e) => e.status === "active");
    exSelect.innerHTML = exercises.length
      ? exercises.map((e) => `<option value="${e.id}">[${e.difficulty}] ${window.NetWizUI.escapeHtml(e.title)} (${e.points}đ)</option>`).join("")
      : `<option value="">Chưa có bài tập khả dụng</option>`;

    function updateSelectedExercise() {
      const ex = exercises.find((e) => String(e.id) === exSelect.value);
      if (!ex) return;
      exPromptBox.innerHTML = `<div class="alert alert-info"><div class="flex justify-between items-center mb-1"><strong>${window.NetWizUI.escapeHtml(ex.title)}</strong><span class="badge badge-primary">${ex.points} điểm</span></div><div class="text-sm">${window.NetWizUI.escapeHtml(ex.prompt)}</div></div>`;
      if (ex.type === "subnet" && ex.sampleInput.includes("/")) {
        const [ip, cidr] = ex.sampleInput.split("/");
        ipInput.value = ip;
        cidrInput.value = cidr;
        if (cidrSlider) cidrSlider.value = cidr;
        runCalc();
      }
    }
    exSelect.addEventListener("change", updateSelectedExercise);
    updateSelectedExercise();

    let editingSubId = null;
    const subSubmitBtn = document.getElementById("subSubmitBtn");
    const subCancelEditBtn = document.getElementById("subCancelEditBtn");

    function resetSubmissionEdit() {
      editingSubId = null;
      submitForm.reset();
      if (subSubmitBtn) subSubmitBtn.textContent = "Nộp bài tập";
      if (subCancelEditBtn) subCancelEditBtn.style.display = "none";
    }
    subCancelEditBtn?.addEventListener("click", resetSubmissionEdit);

    async function renderSubmissions() {
      subHistoryBody.innerHTML = `<tr><td colspan="7"><div class="state-box"><div class="spinner"></div><div class="text-sm">Đang tải lịch sử bài nộp...</div></div></td></tr>`;
      try {
        const user = window.NetWizUI.getCurrentUser();
        const mine = (await window.NetWizAPI.getAll("submissions")).filter((s) => s.studentId === user.id || user.role !== "student").reverse();
        subHistoryBody.innerHTML = mine.length
          ? mine.map((s) => `
            <tr>
              <td><strong>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</strong></td>
              <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerNetwork)}</td>
              <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerBroadcast)}</td>
              <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerHosts)}</td>
              <td>${window.NetWizUI.statusBadge(s.status)} ${s.score !== null && s.score !== undefined ? `<strong>(${s.score}đ)</strong>` : ""}</td>
              <td class="text-sm text-muted">${window.NetWizUI.escapeHtml(s.feedback || "Đang chờ nhận xét")}</td>
              <td>${s.status === "pending" ? `<button type="button" class="btn btn-secondary btn-sm" data-sub-edit="${s.id}">Sửa</button>` : `<span class="text-sm text-muted">Đã chốt</span>`}</td>
            </tr>`).join("")
          : `<tr><td colspan="7"><div class="state-box">Chưa có bài nộp nào.</div></td></tr>`;

        subHistoryBody.querySelectorAll("[data-sub-edit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sub = mine.find((x) => String(x.id) === btn.dataset.subEdit);
            if (!sub || sub.status !== "pending") return;
            editingSubId = sub.id;
            if (exercises.some((ex) => String(ex.id) === String(sub.exerciseId))) {
              exSelect.value = String(sub.exerciseId);
              updateSelectedExercise();
            }
            document.getElementById("ansNetwork").value = sub.answerNetwork || "";
            document.getElementById("ansBroadcast").value = sub.answerBroadcast || "";
            document.getElementById("ansHosts").value = sub.answerHosts || "";
            document.getElementById("ansNotes").value = sub.notes || "";
            if (subSubmitBtn) subSubmitBtn.textContent = "Cập nhật bài nộp";
            if (subCancelEditBtn) subCancelEditBtn.style.display = "inline-flex";
            submitForm.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        });
      } catch {
        subHistoryBody.innerHTML = `<tr><td colspan="7"><div class="alert alert-danger flex justify-between items-center"><span>Không thể tải lịch sử bài nộp.</span><button type="button" class="btn btn-danger btn-sm" id="retrySubBtn">Thử lại</button></div></td></tr>`;
        document.getElementById("retrySubBtn")?.addEventListener("click", renderSubmissions);
      }
    }

    submitForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ex = exercises.find((x) => String(x.id) === exSelect.value);
      if (!ex) return;
      const netEl = document.getElementById("ansNetwork");
      const bcastEl = document.getElementById("ansBroadcast");
      const hostsEl = document.getElementById("ansHosts");
      const answerNetwork = netEl.value.trim();
      const answerBroadcast = bcastEl.value.trim();
      const answerHosts = hostsEl.value.trim();
      const notes = document.getElementById("ansNotes").value.trim();

      const setErr = (el, msg) => {
        el.classList.toggle("is-invalid", !!msg);
        let err = el.parentElement.querySelector(".form-error-msg");
        if (!err) { err = document.createElement("div"); err.className = "form-error-msg"; el.parentElement.appendChild(err); }
        err.textContent = msg || "";
      };
      setErr(netEl, !answerNetwork ? "Vui lòng nhập đáp án Network / KQ 1." : "");
      setErr(bcastEl, !answerBroadcast ? "Vui lòng nhập đáp án Broadcast / KQ 2." : "");
      setErr(hostsEl, !answerHosts ? "Vui lòng nhập Số Host / KQ 3." : "");
      if (!answerNetwork || !answerBroadcast || !answerHosts) return;
      const user = window.NetWizUI.getCurrentUser();
      const ok = answerNetwork === ex.expectedNetwork && answerBroadcast === ex.expectedBroadcast && answerHosts === ex.expectedHosts;
      const feedback = ok ? "Sơ kiểm: Khớp đáp án chuẩn. Chờ giảng viên xác nhận." : "Đã nộp bài, chờ giảng viên chấm.";

      if (subSubmitBtn) {
        subSubmitBtn.disabled = true;
        subSubmitBtn.textContent = "Đang lưu...";
      }
      try {
        if (editingSubId) {
          await window.NetWizAPI.update("submissions", editingSubId, {
            exerciseId: ex.id, exerciseTitle: ex.title,
            answerNetwork, answerBroadcast, answerHosts, notes, feedback
          });
          resetSubmissionEdit();
          window.NetWizUI.toast(ok ? "Đã cập nhật bài nộp! Đáp án khớp chuẩn." : "Đã cập nhật bài nộp thành công!", "success");
        } else {
          await window.NetWizAPI.create("submissions", {
            exerciseId: ex.id, studentId: user.id, studentName: user.name, exerciseTitle: ex.title,
            answerNetwork, answerBroadcast, answerHosts, notes, score: null, status: "pending", feedback
          });
          submitForm.reset();
          window.NetWizUI.toast(ok ? "Nộp bài thành công! Đáp án khớp chuẩn." : "Đã nộp bài thành công!", "success");
        }
        renderSubmissions();
      } catch {
        window.NetWizUI.toast("Có lỗi khi lưu bài nộp. Vui lòng thử lại!", "danger");
      } finally {
        if (subSubmitBtn) {
          subSubmitBtn.disabled = false;
          subSubmitBtn.textContent = editingSubId ? "Cập nhật bài nộp" : "Nộp bài tập";
        }
      }
    });
    renderSubmissions();
  }

  window.NetWizSubnet = { initSubnetPage, calcSubnet };
})();
