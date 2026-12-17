(function () {
  const DEVICE_META = {
    PC: { ico: "monitor", color: "#3b82f6", needsIp: true, defaultIp: "192.168.1." },
    Switch: { ico: "network", color: "#f59e0b", needsIp: false, defaultIp: "" },
    Router: { ico: "router", color: "#10b981", needsIp: true, defaultIp: "192.168.1.1" },
    Hub: { ico: "cpu", color: "#ef4444", needsIp: false, defaultIp: "" },
    Server: { ico: "server", color: "#8b5cf6", needsIp: true, defaultIp: "10.0.0.100" }
  };

  function svgIconPath(type) {
    if (type === "PC") return '<rect x="-12" y="-22" width="24" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-2" x2="6" y2="-2" stroke="currentColor" stroke-width="2"/><line x1="0" y1="-6" x2="0" y2="-2" stroke="currentColor" stroke-width="2"/>';
    if (type === "Switch") return '<rect x="-13" y="-17" width="26" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="-7" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="-2" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="3" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="8" cy="-11.5" r="1.5" fill="currentColor"/>';
    if (type === "Router") return '<circle cx="0" cy="-12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M-5 -12h10M0 -17v10" stroke="currentColor" stroke-width="2"/>';
    if (type === "Hub") return '<polygon points="0,-22 11,-12 0,-2 -11,-12" fill="none" stroke="currentColor" stroke-width="2"/>';
    return '<rect x="-10" y="-23" width="20" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-17" x2="6" y2="-17" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-12" x2="6" y2="-12" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-7" x2="6" y2="-7" stroke="currentColor" stroke-width="2"/>';
  }

  function initTopologyEditor(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const isTeacher = !!options.isTeacher;
    const I = window.NetWizUI.icon;
    let topologies = [];
    let currentTopoId = null;
    let nodes = [];
    let links = [];
    let selectedNodeId = null;
    let linkMode = false;
    let linkSourceId = null;
    let dragging = null;

    root.innerHTML = `
      <div class="net-world-shell">
        <div class="toolbar justify-between mb-3">
          <div class="flex flex-wrap items-center gap-2">
            <select id="topoLoadSelect" class="form-select" style="width:auto;min-width:220px;"></select>
            <input id="topoNameInput" class="form-control" style="width:230px;" placeholder="Tên sơ đồ tô pô..." />
            <select id="topoProtoSelect" class="form-select" style="width:auto;">
              <option value="HTTP">Giao thức: HTTP</option>
              <option value="HTTPS">Giao thức: HTTPS</option>
              <option value="DNS">Giao thức: DNS</option>
              <option value="ICMP">Giao thức: ICMP</option>
            </select>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="btn btn-secondary btn-sm" id="topoLinkModeBtn">${I("link", "svg-ico-sm")} Nối dây: TẮT</button>
            <button type="button" class="btn btn-outline btn-sm" id="topoCheckBtn">${I("check", "svg-ico-sm")} Kiểm tra lỗi</button>
            <button type="button" class="btn btn-secondary btn-sm" id="topoDraftBtn">Lưu nháp</button>
            <button type="button" class="btn btn-primary btn-sm" id="topoSaveBtn">${isTeacher ? "Lưu tô pô mẫu" : "Lưu sơ đồ"}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="topoArchiveBtn" title="Lưu trữ sơ đồ">${I("archive", "svg-ico-sm")} Lưu trữ</button>
            <button type="button" class="btn btn-danger btn-sm" id="topoClearBtn" title="Xóa trắng canvas">${I("trash", "svg-ico-sm")}</button>
          </div>
        </div>

        <div id="topoValidationBox" style="display:none;"></div>

        <div class="topo-workspace">
          <div class="card">
            <h3 class="card-title mb-2">${I("cpu", "svg-ico-sm")} Thiết bị mạng</h3>
            <p class="text-sm text-muted mb-3">Bấm thiết bị để thêm vào canvas, sau đó kéo thả sắp xếp.</p>
            ${Object.entries(DEVICE_META).map(([type, m]) => `
              <button type="button" class="palette-item" data-add-type="${type}">
                <span class="icon-tile" style="width:34px;height:34px;color:${m.color};border-color:${m.color};background:transparent;">${I(m.ico, "svg-ico-sm")}</span>
                <div>
                  <div class="fw-bold text-sm">${type}</div>
                  <div class="text-muted" style="font-size:0.72rem;">${m.needsIp ? "Cấu hình IPv4" : "Tầng L1/L2"}</div>
                </div>
              </button>
            `).join("")}
            <div class="text-sm text-muted mt-3" style="border-top:1px solid var(--border);padding-top:10px;">
              Bật <strong>Nối dây</strong> rồi bấm 2 thiết bị để nối cáp. Bấm trực tiếp vào dây để xóa.
            </div>
          </div>

          <div class="topo-canvas-wrap">
            <div class="flex items-center justify-between" style="padding:10px 14px;border-bottom:1px solid rgba(148,163,184,0.16);background:rgba(255,255,255,0.04);">
              <span class="text-sm fw-bold mono" style="color:#e2e8f0;" id="topoCanvasMeta">0 thiết bị · 0 liên kết</span>
              <span class="lab-step-pill" id="topoModeBadge">Chế độ: Di chuyển &amp; Chọn</span>
            </div>
            <svg id="topoSvg" class="topo-svg" viewBox="0 0 800 500" aria-label="Canvas vẽ sơ đồ tô pô mạng"></svg>
          </div>

          <div class="card topo-inspector">
            <h3 class="card-title mb-3">${I("settings", "svg-ico-sm")} Thuộc tính</h3>
            <div id="topoInspectorBody">
              <div class="state-box" style="padding:20px 12px;">
                <div class="text-sm">Chọn một thiết bị trên sơ đồ để chỉnh sửa Tên, IPv4 và MAC.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const svg = document.getElementById("topoSvg");
    const nameInput = document.getElementById("topoNameInput");
    const protoSelect = document.getElementById("topoProtoSelect");
    const loadSelect = document.getElementById("topoLoadSelect");
    const linkBtn = document.getElementById("topoLinkModeBtn");
    const modeBadge = document.getElementById("topoModeBadge");
    const validationBox = document.getElementById("topoValidationBox");

    function renderCanvas() {
      document.getElementById("topoCanvasMeta").textContent = `${nodes.length} thiết bị · ${links.length} liên kết`;

      const linkEls = links.map((lk, idx) => {
        const a = nodes.find((n) => n.id === lk.from);
        const b = nodes.find((n) => n.id === lk.to);
        if (!a || !b) return "";
        return `
          <g class="topo-link" data-link-idx="${idx}" style="cursor:pointer;">
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="transparent" stroke-width="14"/>
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="2.6" stroke-dasharray="6 4"/>
          </g>
        `;
      }).join("");

      const nodeEls = nodes.map((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        const isSel = n.id === selectedNodeId;
        const isLinkSrc = n.id === linkSourceId;
        const stroke = isLinkSrc ? "#ef4444" : isSel ? "#38bdf8" : meta.color;
        const sw = isSel || isLinkSrc ? 2.8 : 1.6;
        const hasIpIssue = meta.needsIp && !n.ip;

        return `
          <g class="topo-node" data-node-id="${n.id}" transform="translate(${n.x}, ${n.y})" style="cursor:${linkMode ? "crosshair" : "grab"};">
            <rect x="-52" y="-34" width="104" height="72" rx="12" fill="#162032" stroke="${stroke}" stroke-width="${sw}"/>
            ${hasIpIssue ? `<circle cx="42" cy="-24" r="7" fill="#ef4444"/><text x="42" y="-20.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">!</text>` : ""}
            <g style="color:${meta.color}">${svgIconPath(n.type)}</g>
            <text x="0" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">${window.NetWizUI.escapeHtml(n.name)}</text>
            <text x="0" y="28" text-anchor="middle" font-size="9" font-family="monospace" fill="#94a3b8">${window.NetWizUI.escapeHtml(n.ip || (meta.needsIp ? "Chưa có IP" : n.type))}</text>
          </g>
        `;
      }).join("");

      svg.innerHTML = linkEls + nodeEls;

      svg.querySelectorAll(".topo-link").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          links.splice(Number(el.dataset.linkIdx), 1);
          renderCanvas();
          window.NetWizUI.toast("Đã xóa đường nối cáp.", "info");
        });
      });

      svg.querySelectorAll(".topo-node").forEach((el) => {
        el.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          const id = el.dataset.nodeId;
          if (linkMode) {
            if (!linkSourceId) { linkSourceId = id; renderCanvas(); }
            else if (linkSourceId === id) { linkSourceId = null; renderCanvas(); }
            else {
              const exists = links.some((l) => (l.from === linkSourceId && l.to === id) || (l.from === id && l.to === linkSourceId));
              if (!exists) {
                links.push({ from: linkSourceId, to: id });
                window.NetWizUI.toast("Đã nối cáp thành công!", "success");
              }
              linkSourceId = null;
              renderCanvas();
            }
            return;
          }
          selectedNodeId = id;
          renderInspector();
          const pt = getSvgPoint(e);
          const node = nodes.find((n) => n.id === id);
          if (node) dragging = { id, dx: node.x - pt.x, dy: node.y - pt.y };
          renderCanvas();
        });
      });
    }

    function getSvgPoint(e) {
      const rect = svg.getBoundingClientRect();
      return { x: ((e.clientX - rect.left) / rect.width) * 800, y: ((e.clientY - rect.top) / rect.height) * 500 };
    }

    svg.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const pt = getSvgPoint(e);
      const node = nodes.find((n) => n.id === dragging.id);
      if (node) {
        node.x = Math.max(58, Math.min(742, Math.round(pt.x + dragging.dx)));
        node.y = Math.max(42, Math.min(452, Math.round(pt.y + dragging.dy)));
        renderCanvas();
      }
    });
    window.addEventListener("pointerup", () => { dragging = null; });

    function renderInspector() {
      const box = document.getElementById("topoInspectorBody");
      const node = nodes.find((n) => n.id === selectedNodeId);
      if (!node) {
        box.innerHTML = `<div class="state-box" style="padding:20px 12px;"><div class="text-sm">Chọn một thiết bị trên sơ đồ để cấu hình.</div></div>`;
        return;
      }
      const meta = DEVICE_META[node.type] || DEVICE_META.PC;
      box.innerHTML = `
        <div class="form-group"><label class="form-label">Loại</label><input class="form-control" value="${node.type}" disabled /></div>
        <div class="form-group"><label class="form-label" for="inspName">Tên thiết bị</label><input id="inspName" class="form-control" value="${window.NetWizUI.escapeHtml(node.name)}" /></div>
        <div class="form-group"><label class="form-label" for="inspIp">IPv4 ${meta.needsIp ? "*" : "(tùy chọn)"}</label><input id="inspIp" class="form-control mono" value="${window.NetWizUI.escapeHtml(node.ip || "")}" /></div>
        <div class="form-group"><label class="form-label" for="inspMac">Địa chỉ MAC</label><input id="inspMac" class="form-control mono" value="${window.NetWizUI.escapeHtml(node.mac || "")}" /></div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-primary btn-sm" id="inspApplyBtn" style="flex:1;">Cập nhật</button>
          <button type="button" class="btn btn-danger btn-sm" id="inspDeleteBtn">Xóa</button>
        </div>
      `;
      document.getElementById("inspApplyBtn").addEventListener("click", () => {
        node.name = document.getElementById("inspName").value.trim() || node.name;
        node.ip = document.getElementById("inspIp").value.trim();
        node.mac = document.getElementById("inspMac").value.trim();
        renderCanvas();
        window.NetWizUI.toast(`Đã cập nhật ${node.name}`, "success");
      });
      document.getElementById("inspDeleteBtn").addEventListener("click", () => {
        nodes = nodes.filter((n) => n.id !== node.id);
        links = links.filter((l) => l.from !== node.id && l.to !== node.id);
        selectedNodeId = null;
        renderInspector();
        renderCanvas();
      });
    }

    function validateTopology() {
      const issues = [];
      if (nodes.length < 2) issues.push("Sơ đồ cần tối thiểu 2 thiết bị để kiểm tra kết nối.");
      const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
      const seenIps = new Set();
      nodes.forEach((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        if (!links.some((l) => l.from === n.id || l.to === n.id)) issues.push(`Thiết bị <strong>${n.name}</strong> chưa được nối cáp.`);
        if (meta.needsIp) {
          if (!n.ip) issues.push(`Thiết bị <strong>${n.name}</strong> chưa cấu hình IPv4.`);
          else if (!ipRegex.test(n.ip)) issues.push(`IP không hợp lệ trên <strong>${n.name}</strong>: <code>${n.ip}</code>.`);
          else if (seenIps.has(n.ip)) issues.push(`Trùng IP <code>${n.ip}</code> trên <strong>${n.name}</strong>.`);
          else seenIps.add(n.ip);
        }
      });
      if (nodes.some((n) => n.type === "Hub")) issues.push("Gợi ý: Nên thay Hub (Tầng 1) bằng Switch (Tầng 2) để giảm miền xung đột.");
      validationBox.style.display = "block";
      validationBox.innerHTML = issues.length === 0
        ? `<div class="alert alert-success"><strong>Sơ đồ hợp lệ:</strong> Tất cả ${nodes.length} thiết bị đều đã kết nối liên thông và cấu hình IP chuẩn.</div>`
        : `<div class="alert alert-warning"><strong>Phát hiện ${issues.length} lưu ý:</strong><ul style="margin:6px 0 0 18px;">${issues.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
    }

    async function loadTopologies(selectId = null) {
      topologies = await window.NetWizAPI.getAll("topologies");
      loadSelect.innerHTML = `<option value="">-- Tạo mới / Chọn sơ đồ mẫu --</option>` +
        topologies.map((t) => `<option value="${t.id}">${t.isTemplate ? "[Mẫu] " : ""}${window.NetWizUI.escapeHtml(t.name)} (${t.status === "draft" ? "Nháp" : "Đã lưu"})</option>`).join("");
      const target = selectId ? topologies.find((t) => String(t.id) === String(selectId)) : topologies[0];
      if (target) { loadSelect.value = target.id; applyTopology(target); }
    }

    function applyTopology(t) {
      currentTopoId = t.id;
      nameInput.value = t.name;
      protoSelect.value = t.protocol || "HTTP";
      nodes = JSON.parse(JSON.stringify(t.nodes || []));
      links = JSON.parse(JSON.stringify(t.links || []));
      selectedNodeId = null;
      validationBox.style.display = "none";
      renderInspector();
      renderCanvas();
    }

    async function saveTopology(status) {
      const name = nameInput.value.trim();
      if (!name) { window.NetWizUI.toast("Vui lòng nhập tên sơ đồ!", "warning"); return; }
      const user = window.NetWizUI.getCurrentUser();
      const payload = { name, chapterId: 5, authorId: user.id, isTemplate: isTeacher, protocol: protoSelect.value, status, description: `${nodes.length} thiết bị · ${links.length} liên kết`, nodes, links };
      if (currentTopoId && topologies.some((t) => t.id === currentTopoId && (isTeacher || !t.isTemplate))) {
        await window.NetWizAPI.update("topologies", currentTopoId, payload);
        window.NetWizUI.toast(`Đã cập nhật "${name}"`, "success");
        await loadTopologies(currentTopoId);
      } else {
        const created = await window.NetWizAPI.create("topologies", payload);
        window.NetWizUI.toast(`Đã tạo mới "${name}"`, "success");
        await loadTopologies(created.id);
      }
    }

    root.querySelectorAll("[data-add-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.addType;
        const meta = DEVICE_META[type];
        const count = nodes.filter((n) => n.type === type).length + 1;
        const id = "n" + Date.now() + Math.floor(Math.random() * 100);
        nodes.push({
          id, type, name: `${type}-${count}`,
          ip: meta.needsIp ? (type === "PC" ? `192.168.1.${10 + count}` : meta.defaultIp) : "",
          mac: `AA:BB:CC:00:00:${String(nodes.length + 1).padStart(2, "0")}`,
          x: 120 + ((nodes.length * 95) % 560),
          y: 120 + ((nodes.length * 75) % 280)
        });
        selectedNodeId = id;
        renderInspector();
        renderCanvas();
      });
    });

    linkBtn.addEventListener("click", () => {
      linkMode = !linkMode;
      linkSourceId = null;
      linkBtn.innerHTML = `${I("link", "svg-ico-sm")} Nối dây: ${linkMode ? "BẬT" : "TẮT"}`;
      linkBtn.className = linkMode ? "btn btn-warning btn-sm" : "btn btn-secondary btn-sm";
      modeBadge.textContent = linkMode ? "Chế độ: Bấm 2 thiết bị để nối" : "Chế độ: Di chuyển & Chọn";
      renderCanvas();
    });
    loadSelect.addEventListener("change", (e) => {
      const t = topologies.find((x) => String(x.id) === e.target.value);
      if (t) applyTopology(t);
    });
    document.getElementById("topoCheckBtn").addEventListener("click", validateTopology);
    document.getElementById("topoDraftBtn").addEventListener("click", () => saveTopology("draft"));
    document.getElementById("topoSaveBtn").addEventListener("click", () => saveTopology("saved"));
    document.getElementById("topoArchiveBtn").addEventListener("click", async () => {
      if (!currentTopoId) { window.NetWizUI.toast("Chưa chọn sơ đồ đã lưu để lưu trữ.", "warning"); return; }
      await window.NetWizAPI.update("topologies", currentTopoId, { status: "archived" });
      window.NetWizUI.toast("Đã chuyển sơ đồ sang trạng thái Lưu trữ.", "info");
      loadTopologies();
    });
    document.getElementById("topoClearBtn").addEventListener("click", () => {
      currentTopoId = null; nodes = []; links = []; selectedNodeId = null; nameInput.value = "Sơ đồ mới";
      validationBox.style.display = "none"; renderInspector(); renderCanvas();
    });
    loadTopologies();
  }

  window.NetWizTopology = { initTopologyEditor };
})();
