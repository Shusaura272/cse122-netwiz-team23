/* ==========================================================================
   NetWiz — Interactive Subnet Calculator (32-bit Binary) + Exercises Submit
   ========================================================================== */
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
    const totalAddrs = Math.pow(2, 32 - prefix);
    const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : totalAddrs - 2;
    const firstHost = prefix >= 31 ? intToIp(netInt) : intToIp((netInt + 1) >>> 0);
    const lastHost = prefix >= 31 ? intToIp(bcastInt) : intToIp((bcastInt - 1) >>> 0);
    const hostBits = 32 - prefix;
    const blockSize = Math.pow(2, hostBits % 8 === 0 && hostBits > 0 ? 8 : hostBits % 8);

    return {
      ip: ipStr,
      prefix,
      mask: intToIp(maskInt),
      wildcard: intToIp(wildcardInt),
      network: intToIp(netInt),
      broadcast: intToIp(bcastInt),
      firstHost,
      lastHost,
      totalAddrs,
      usableHosts,
      hostBits,
      blockSize,
      ipBin: intToBin32(ipInt),
      maskBin: intToBin32(maskInt),
      netBin: intToBin32(netInt)
    };
  }

  function renderBitRow(bin32, prefix) {
    let html = `<div class="bit-grid">`;
    for (let o = 0; o < 4; o++) {
      html += `<div class="bit-octet">`;
      for (let b = 0; b < 8; b++) {
        const idx = o * 8 + b;
        const cls = idx < prefix ? "net-bit" : "host-bit";
        html += `<span class="bit-cell ${cls}" title="Bit ${idx + 1} (${idx < prefix ? "Network" : "Host"})">${bin32[idx]}</span>`;
      }
      html += `</div>`;
    }
    html += `</div>`;
    return html;
  }

  async function initSubnetPage() {
    const ipInput = document.getElementById("calcIpInput");
    const cidrInput = document.getElementById("calcCidrInput");
    const calcBtn = document.getElementById("calcRunBtn");
    const resultEl = document.getElementById("calcResultArea");
    const exSelect = document.getElementById("exerciseSelect");
    const exPromptBox = document.getElementById("exercisePromptBox");
    const submitForm = document.getElementById("exerciseSubmitForm");
    const subHistoryBody = document.getElementById("submissionHistoryBody");

    function runCalc() {
      const res = calcSubnet(ipInput.value, cidrInput.value);
      if (!res) {
        resultEl.innerHTML = `<div class="alert alert-danger">❌ Địa chỉ IPv4 hoặc tiền tố CIDR không hợp lệ (VD: <code>192.168.10.45</code> và <code>/26</code>).</div>`;
        return;
      }
      resultEl.innerHTML = `
        <div class="grid-4 mb-3">
          <div class="stat-card"><span class="stat-label">Địa chỉ Mạng (Network)</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--primary)">${res.network}/${res.prefix}</span><span class="stat-meta">IP AND Subnet Mask</span></div>
          <div class="stat-card"><span class="stat-label">Quảng bá (Broadcast)</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--warning)">${res.broadcast}</span><span class="stat-meta">Đặt toàn bộ ${res.hostBits} bit host = 1</span></div>
          <div class="stat-card"><span class="stat-label">Số Host hợp lệ</span><span class="stat-value mono" style="font-size:1.25rem;color:var(--success)">${res.usableHosts.toLocaleString("vi-VN")}</span><span class="stat-meta">2^${res.hostBits} - 2 = ${res.usableHosts}</span></div>
          <div class="stat-card"><span class="stat-label">Subnet Mask</span><span class="stat-value mono" style="font-size:1.15rem;">${res.mask}</span><span class="stat-meta">Dải host: ${res.firstHost} – ${res.lastHost}</span></div>
        </div>

        <div class="card mb-3" style="background:var(--bg-subtle);">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <strong>🔢 Minh họa 32-bit nhị phân (IP: ${res.ip}/${res.prefix})</strong>
            <div class="flex gap-2 text-sm">
              <span class="badge badge-primary">${res.prefix} bit Network (Phần mạng)</span>
              <span class="badge badge-success">${res.hostBits} bit Host (Phần máy trạm)</span>
            </div>
          </div>
          <div class="text-sm text-muted">Địa chỉ IP (nhị phân):</div>
          ${renderBitRow(res.ipBin, res.prefix)}
          <div class="text-sm text-muted mt-2">Địa chỉ Network = IP AND Mask (các bit host về 0):</div>
          ${renderBitRow(res.netBin, res.prefix)}
        </div>

        <div class="alert alert-info">
          <strong>📖 Giải thích từng bước:</strong><br/>
          1. Tiền tố <code>/${res.prefix}</code> có <strong>${res.prefix} bit 1</strong> (phần mạng) và <strong>${res.hostBits} bit 0</strong> (phần host) → Subnet Mask là <code>${res.mask}</code>.<br/>
          2. Thực hiện phép <strong>AND từng bit</strong> giữa IP và Mask → Địa chỉ Network = <code>${res.network}</code>.<br/>
          3. Bật tất cả ${res.hostBits} bit host thành <code>1</code> → Địa chỉ Broadcast = <code>${res.broadcast}</code>.<br/>
          4. Dải IP gán cho máy trạm nằm từ <code>${res.firstHost}</code> đến <code>${res.lastHost}</code> (tổng cộng <strong>${res.usableHosts}</strong> host khả dụng, đã trừ 2 địa chỉ Network và Broadcast).
        </div>
      `;
    }

    calcBtn.addEventListener("click", runCalc);
    runCalc();

    // Load active exercises
    const exercises = (await window.NetWizAPI.getAll("exercises")).filter((e) => e.status === "active");
    if (exercises.length === 0) {
      exSelect.innerHTML = `<option value="">Chưa có bài tập khả dụng</option>`;
    } else {
      exSelect.innerHTML = exercises.map((e) => `<option value="${e.id}">[${e.difficulty}] ${window.NetWizUI.escapeHtml(e.title)} (${e.points}đ)</option>`).join("");
    }

    function updateSelectedExercise() {
      const ex = exercises.find((e) => String(e.id) === exSelect.value);
      if (!ex) return;
      exPromptBox.innerHTML = `
        <div class="alert alert-info">
          <div class="flex justify-between items-center mb-1">
            <strong>${window.NetWizUI.escapeHtml(ex.title)}</strong>
            <span class="badge badge-primary">${ex.points} điểm · ${ex.difficulty}</span>
          </div>
          <div>${window.NetWizUI.escapeHtml(ex.prompt)}</div>
        </div>`;
      if (ex.type === "subnet" && ex.sampleInput.includes("/")) {
        const [ip, cidr] = ex.sampleInput.split("/");
        ipInput.value = ip;
        cidrInput.value = cidr;
        runCalc();
      }
    }

    exSelect.addEventListener("change", updateSelectedExercise);
    updateSelectedExercise();

    async function renderSubmissions() {
      const user = window.NetWizUI.getCurrentUser();
      const all = await window.NetWizAPI.getAll("submissions");
      const mine = all.filter((s) => s.studentId === user.id || user.role !== "student").reverse();
      if (mine.length === 0) {
        subHistoryBody.innerHTML = `<tr><td colspan="6"><div class="state-box">Chưa có bài nộp nào. Hãy hoàn thành bài tập ở trên!</div></td></tr>`;
        return;
      }
      subHistoryBody.innerHTML = mine.map((s) => `
        <tr>
          <td><strong>${window.NetWizUI.escapeHtml(s.exerciseTitle)}</strong></td>
          <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerNetwork)}</td>
          <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerBroadcast)}</td>
          <td class="mono text-sm">${window.NetWizUI.escapeHtml(s.answerHosts)}</td>
          <td>${window.NetWizUI.statusBadge(s.status)} ${s.score !== null && s.score !== undefined ? `<strong>(${s.score}đ)</strong>` : ""}</td>
          <td class="text-sm text-muted">${window.NetWizUI.escapeHtml(s.feedback || "Đang chờ giảng viên nhận xét")}</td>
        </tr>
      `).join("");
    }

    submitForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ex = exercises.find((x) => String(x.id) === exSelect.value);
      if (!ex) return;
      const ansNet = document.getElementById("ansNetwork").value.trim();
      const ansBcast = document.getElementById("ansBroadcast").value.trim();
      const ansHosts = document.getElementById("ansHosts").value.trim();
      const notes = document.getElementById("ansNotes").value.trim();

      if (!ansNet || !ansBcast || !ansHosts) {
        window.NetWizUI.toast("Vui lòng điền đầy đủ Network, Broadcast và Số host!", "warning");
        return;
      }

      const user = window.NetWizUI.getCurrentUser();
      const autoCheck = ansNet === ex.expectedNetwork && ansBcast === ex.expectedBroadcast && ansHosts === ex.expectedHosts;

      await window.NetWizAPI.create("submissions", {
        exerciseId: ex.id,
        studentId: user.id,
        studentName: user.name,
        exerciseTitle: ex.title,
        answerNetwork: ansNet,
        answerBroadcast: ansBcast,
        answerHosts: ansHosts,
        notes,
        score: null,
        status: "pending",
        feedback: autoCheck ? "Hệ thống sơ kiểm: Khớp đáp án chuẩn! Chờ GV xác nhận điểm." : "Đã nộp bài, chờ giảng viên chấm chi tiết."
      });

      submitForm.reset();
      window.NetWizUI.toast(autoCheck ? "🎉 Nộp bài thành công! Đáp án khớp với đáp án chuẩn." : "✅ Đã nộp bài thành công! Chờ giảng viên chấm điểm.", "success");
      renderSubmissions();
    });

    renderSubmissions();
  }

  window.NetWizSubnet = { initSubnetPage, calcSubnet };
})();
